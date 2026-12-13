import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MessageThread, type MessageThreadEntry, type MessageThreadProps } from '@navanta-ai/design-system'

/* Made-up people and records only. Oldest first, as written; the thread shows newest first. */
const SUPPLIER = 'Jordan Park · Northwind Supply'

const entries: MessageThreadEntry[] = [
  { id: 'e1', kind: 'email', outbound: true, from: 'buying@example.com', to: SUPPLIER, when: 'Mon 09:10', subject: 'PO-1001 ship week', body: 'Please confirm the ship week for PO-1001.' },
  { id: 'e2', kind: 'email', outbound: false, from: SUPPLIER, to: 'buying@example.com', when: 'Mon 14:32', subject: 'Re: PO-1001 ship week', body: 'Week 32. Lead time is up ten days for now.' },
  { id: 'e3', kind: 'email', outbound: true, from: 'buying@example.com', to: SUPPLIER, when: 'Tue 10:02', subject: 'Price hold', body: 'Can you hold the current price for thirty days?' },
  {
    id: 'e4',
    kind: 'call',
    outbound: true,
    from: 'Alex Kim',
    to: SUPPLIER,
    when: 'Tue 15:20',
    subject: 'Re: PO-1001 ship week',
    body: 'Week 32 is firm. No earlier slot without more volume.',
    outcome: 'Answered',
    durationMin: 4,
    turns: [
      { speaker: 'Alex', text: 'Is week 32 firm?' },
      { speaker: 'Jordan', text: 'Yes. Earlier only with more volume.' },
    ],
  },
  { id: 'e5', kind: 'note', from: 'Sam Rivera', when: 'Wed 08:45', subject: 'PO-1001 ship week', body: 'Customer is fine with week 32.' },
]

/** Keeps entries and the compose box live, so a note or reply lands in the thread. */
function LiveThread(props: MessageThreadProps) {
  const [list, setList] = useState(props.entries)
  useEffect(() => setList(props.entries), [props.entries])
  const add = (kind: 'email' | 'note', body: string) =>
    setList((prev) => [
      ...prev,
      kind === 'note'
        ? { id: `n${prev.length}`, kind, from: 'You', when: 'Just now', body }
        : { id: `r${prev.length}`, kind, outbound: true, from: 'You', to: SUPPLIER, when: 'Just now', subject: 'Re: PO-1001 ship week', body },
    ])
  return (
    <MessageThread
      {...props}
      entries={list}
      compose={
        props.compose && {
          ...props.compose,
          onSend: props.compose.onSend && ((text) => { props.compose?.onSend?.(text); add('email', text) }),
          onAddNote: props.compose.onAddNote && ((text) => { props.compose?.onAddNote?.(text); add('note', text) }),
        }
      }
    />
  )
}

const meta = {
  title: 'Components/MessageThread',
  component: MessageThread,
  args: {
    entries,
    newestFirst: true,
    groupBySubject: false,
    tone: 'neutral',
    isLoading: false,
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'agent'] },
    compose: { control: false },
  },
  render: (args) => <LiveThread {...args} />,
  decorators: [(Story) => <div style={{ maxWidth: 440 }}><Story /></div>],
} satisfies Meta<typeof MessageThread>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** One group per subject; "Re:" is ignored, the newest group comes first. */
export const GroupedBySubject: Story = { args: { groupBySubject: true } }

/** Reply and note boxes at the top. Type, then Send or Save note: the entry lands in the thread. */
export const WithCompose: Story = {
  args: { compose: { replyTo: 'Jordan Park', draft: 'Thanks, week 32 works for us.', onSend: fn(), onAddNote: fn() } },
}

/** Notes only: no reply box without `onSend`. */
export const NotesOnly: Story = { args: { compose: { onAddNote: fn() } } }

/** The reply box open while it sends. */
export const Sending: Story = {
  args: { compose: { mode: 'reply', replyTo: 'Jordan Park', draft: 'Thanks, week 32 works for us.', isSending: true, onSend: fn() } },
}

export const SendError: Story = {
  args: { compose: { mode: 'reply', replyTo: 'Jordan Park', draft: 'Thanks, week 32 works for us.', error: 'Couldn’t send. Try again.', onSend: fn() } },
}

export const ComposeDisabled: Story = { args: { compose: { replyTo: 'Jordan Park', isDisabled: true, onSend: fn(), onAddNote: fn() } } }

export const Loading: Story = { args: { isLoading: true } }

export const Empty: Story = { args: { entries: [], emptyText: 'No messages yet.', compose: { onAddNote: fn() } } }

/** `tone="agent"`: the agent's own mail and calls in the AI tint (this is AgentEmailThread). */
export const AgentTone: Story = {
  args: {
    tone: 'agent',
    entries: entries.map((e) =>
      e.kind === 'call'
        ? { ...e, from: 'Atlas (automated)', automated: true, citedAs: 'Week 32 confirmed' }
        : e.id === 'e2'
          ? { ...e, citedAs: 'Lead time · +10 days' }
          : e,
    ),
  },
}

export const LongText: Story = {
  args: {
    groupBySubject: true,
    entries: [
      {
        id: 'l1',
        kind: 'email',
        outbound: false,
        from: 'Accounts receivable team, Northwind Supply regional office',
        to: 'buying@example.com',
        when: '11 Aug 02:14',
        subject: 'Re: Re: Fwd: PO-1001, PO-1002 and PO-1003 invoices do not match the delivered quantities for the last quarter',
        body: 'We have checked the three invoices against the delivery notes and found that two of them bill for the full ordered quantity, while the third bills for the delivered quantity. We will send corrected invoices for the first two by the end of the week.',
      },
    ],
  },
}
