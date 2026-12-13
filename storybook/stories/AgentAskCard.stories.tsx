import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, AgentAskCard, type AgentAskCardProps } from '@navanta-ai/design-system'

/* Made-up record and answers. */
const SUGGESTIONS = ['Why is this order late?', 'What changed since last week?', 'Who should I contact?']
const ANSWER = 'The supplier moved the ship date by 6 days. Two lines on this order wait on that shipment.'
const SOURCES = [
  { ref: 'C1', table: 'orders.order_line', summary: 'Promised date and open quantity' },
  { ref: 'C2', table: 'orders.supplier_update', summary: 'New ship date from the supplier' },
]

type Turn = Pick<AgentAskCardProps, 'question' | 'answer' | 'verification' | 'error'>
const turnOf = (p: AgentAskCardProps): Turn => ({ question: p.question, answer: p.answer, verification: p.verification, error: p.error })

/** The card is controlled; this keeps one question and answers it after a moment, so the story can be clicked through. */
function LiveAskCard(props: AgentAskCardProps) {
  const [turn, setTurn] = useState<Turn>(() => turnOf(props))
  const [thinking, setThinking] = useState(false)
  useEffect(() => setTurn(turnOf(props)), [props.question, props.answer, props.verification, props.error])
  useEffect(() => {
    if (!thinking) return
    const t = setTimeout(() => {
      setThinking(false)
      setTurn((x) => ({ ...x, answer: ANSWER, verification: { isVerified: true, sources: SOURCES } }))
    }, 1200)
    return () => clearTimeout(t)
  }, [thinking])
  return (
    <AgentAskCard
      {...props}
      {...turn}
      isThinking={props.isThinking || thinking}
      onAsk={(q) => {
        props.onAsk(q)
        setTurn({ question: q })
        setThinking(true)
      }}
      onReset={() => {
        props.onReset?.()
        setTurn({})
        setThinking(false)
      }}
    />
  )
}

const meta = {
  title: 'Components/AI chat/AgentAskCard',
  component: AgentAskCard,
  args: {
    agentName: 'Iris',
    agent: 'iris',
    contextLine: 'About order 1042.',
    suggestions: SUGGESTIONS,
    onAsk: fn(),
    onReset: fn(),
    isDisabled: false,
  },
  render: (args) => <LiveAskCard {...args} />,
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
} satisfies Meta<typeof AgentAskCard>

export default meta
type Story = StoryObj<typeof meta>

/** Prompts and the question box. Pick a prompt to see an answer. */
export const Default: Story = {}

/** The agent is answering. */
export const Loading: Story = { args: { question: SUGGESTIONS[0], isThinking: true } }

/** The answer, its verification line and an action. */
export const Answered: Story = {
  args: {
    question: SUGGESTIONS[0],
    answer: ANSWER,
    verification: { isVerified: true, sources: SOURCES },
    actions: <Button size="sm" variant="outline">Open the order</Button>,
  },
}

/** An answer the agent could not check against the record. */
export const Unverified: Story = {
  args: { question: 'Will it arrive by Friday?', answer: 'Probably not. The last two shipments from this supplier were 2 days late.', verification: { isVerified: false } },
}

/** No prompts: just the question box. */
export const Empty: Story = { args: { suggestions: [], contextLine: undefined } }

/** The answer failed. */
export const Error: Story = { args: { question: SUGGESTIONS[0], error: 'Couldn’t get an answer.', onRetry: fn() } }

export const Disabled: Story = { args: { isDisabled: true } }

/** Long prompts cut off; a long answer wraps. */
export const LongText: Story = {
  args: {
    suggestions: ['Why did the supplier move the ship date on the second shipment of this order?', ...SUGGESTIONS],
    question: undefined,
  },
}

export const LongAnswer: Story = {
  args: {
    question: 'What should I do about this order?',
    answer:
      'The supplier moved the ship date by 6 days. Two lines wait on that shipment and one of them is promised to a customer on Monday. You can split the order and send the line that is in stock now, ask the supplier to ship the late line by air, or tell the customer the new date. Splitting costs one extra delivery and keeps the Monday promise for most of the order.',
    verification: { isVerified: true, label: 'Checked against 2 sources', sources: SOURCES },
  },
}
