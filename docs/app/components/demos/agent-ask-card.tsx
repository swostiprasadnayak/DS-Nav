'use client'

import React from 'react'
import { AgentAskCard, Button, type AgentAskCardProps } from '@navanta-ai/design-system'
import { SealCheck } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

/* Made-up record and answers. */
export const ASK_PROMPTS = ['Why is this order late?', 'What changed since last week?', 'Who should I contact?']
export const ASK_ANSWER = 'The supplier moved the ship date by 6 days. Two lines on this order wait on that shipment.'
export const ASK_SOURCES = [
  { ref: 'C1', table: 'orders.order_line', summary: 'Promised date and open quantity' },
  { ref: 'C2', table: 'orders.supplier_update', summary: 'New ship date from the supplier' },
]

const noop = () => {}
const Ask = (props: Partial<AgentAskCardProps>) => (
  <div className="w-[340px]">
    <AgentAskCard agentName="Iris" agent="iris" onAsk={noop} {...props} />
  </div>
)
const Asking = () => <Ask contextLine="About order 1042." suggestions={ASK_PROMPTS} />
const Answered = ({ verified = true }: { verified?: boolean }) => (
  <Ask
    question={ASK_PROMPTS[0]}
    answer={ASK_ANSWER}
    verification={verified ? { isVerified: true, sources: ASK_SOURCES } : undefined}
    actions={verified ? <Button size="sm" variant="outline">Open the order</Button> : undefined}
    onReset={noop}
  />
)

export const agentAskCardDemos: ComponentDemos = {
  guide: [
    { do: <Asking />, dont: <Ask suggestions={['What can you do?', 'Show me everything', 'Help']} /> },
    { do: <Answered />, dont: <Answered verified={false} /> },
  ],
  a11y: [{
    do: <Ask question={ASK_PROMPTS[0]} answer={ASK_ANSWER} verification={{ isVerified: true }} />,
    dont: (
      <div className="w-[340px] text-sm">
        <p className="m-0">{ASK_ANSWER}</p>
        <span className="mt-2 inline-flex items-center gap-1"><SealCheck size={14} weight="fill" style={{ color: 'var(--success)' }} aria-hidden="true" /></span>
      </div>
    ),
  }],
  anatomy: [
    {
      height: 440,
      markers: [
        { target: '[data-anatomy] [data-slot=card-header]', side: 'left' },
        { target: '[data-anatomy] [data-slot=card-content] p', side: 'right' },
        { target: '[data-anatomy] [role=group]', side: 'left' },
        { target: '[data-anatomy] .chat-composer', side: 'right' },
      ],
      view: <div data-anatomy><Asking /></div>,
    },
    {
      height: 460,
      markers: [
        { target: '[data-anatomy] [data-slot=card-action] button', side: 'right' },
        { target: '[data-anatomy] [aria-live] > :nth-child(1)', side: 'right' },
        { target: '[data-anatomy] [aria-live] > :nth-child(2)', side: 'left' },
        { target: '[data-anatomy] [aria-live] > :nth-child(3)', side: 'left' },
      ],
      view: <div data-anatomy><Answered /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><Asking /></div>,
}
