'use client'

import { useState } from 'react'
import { MessageThread, type MessageThreadEntry } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { THREAD } from '@/app/components/demos/message-thread'

function LiveThread() {
  const [entries, setEntries] = useState<MessageThreadEntry[]>(THREAD)
  const add = (entry: MessageThreadEntry) => setEntries((prev) => [...prev, entry])
  return (
    <MessageThread
      entries={entries}
      groupBySubject
      compose={{
        replyTo: 'Jordan Park',
        draft: 'Thanks, week 32 works for us.',
        onSend: (body) =>
          add({ id: `r${entries.length}`, kind: 'email', outbound: true, from: 'You', to: 'Jordan Park', when: 'Just now', subject: 'Re: PO-1001 ship week', body }),
        onAddNote: (body) => add({ id: `n${entries.length}`, kind: 'note', from: 'You', when: 'Just now', subject: 'PO-1001 ship week', body }),
      }}
    />
  )
}

export function MessageThreadDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      codeTemplate={() => `import { MessageThread } from '@navanta-ai/design-system'

// Oldest first, as written; shown newest first.
const entries = [
  { id: 't1', kind: 'email', outbound: true, from: 'Alex Kim', to: 'Jordan Park', when: 'Mon 09:10', subject: 'PO-1001 ship week', body: 'Please confirm the ship week.' },
  { id: 't2', kind: 'email', outbound: false, from: 'Jordan Park', to: 'Alex Kim', when: 'Mon 14:32', subject: 'Re: PO-1001 ship week', body: 'Week 32. Lead time is up ten days.' },
  { id: 't3', kind: 'email', outbound: true, from: 'Alex Kim', to: 'Jordan Park', when: 'Tue 10:02', subject: 'Price hold', body: 'Can you hold the price for thirty days?' },
  { id: 't4', kind: 'note', from: 'Sam Rivera', when: 'Wed 08:45', subject: 'PO-1001 ship week', body: 'Customer is fine with week 32.' },
]

export default function Example() {
  return (
    <MessageThread
      entries={entries}
      groupBySubject
      compose={{
        replyTo: 'Jordan Park',
        draft: 'Thanks, week 32 works for us.',
        onSend: (text) => sendReply(text),   // add the sent reply to entries
        onAddNote: (text) => saveNote(text), // add the note to entries
      }}
    />
  )
}`}
      renderPreview={() => (
        <div className="w-full max-w-[440px]">
          <LiveThread />
        </div>
      )}
    />
  )
}
