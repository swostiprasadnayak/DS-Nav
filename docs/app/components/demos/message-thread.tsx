'use client'

import React from 'react'
import { MessageThread, type MessageThreadEntry } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children, w = 340 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const noop = () => {}
const SUPPLIER = 'Jordan Park'

/* Oldest first, as written. Made-up people and records. */
export const THREAD: MessageThreadEntry[] = [
  { id: 't1', kind: 'email', outbound: true, from: 'Alex Kim', to: SUPPLIER, when: 'Mon 09:10', subject: 'PO-1001 ship week', body: 'Please confirm the ship week.' },
  { id: 't2', kind: 'email', outbound: false, from: SUPPLIER, to: 'Alex Kim', when: 'Mon 14:32', subject: 'Re: PO-1001 ship week', body: 'Week 32. Lead time is up ten days.' },
  { id: 't3', kind: 'email', outbound: true, from: 'Alex Kim', to: SUPPLIER, when: 'Tue 10:02', subject: 'Price hold', body: 'Can you hold the price for thirty days?' },
  { id: 't4', kind: 'note', from: 'Sam Rivera', when: 'Wed 08:45', subject: 'PO-1001 ship week', body: 'Customer is fine with week 32.' },
]

export const messageThreadDemos: ComponentDemos = {
  guide: [
    {
      do: <W><MessageThread entries={THREAD} groupBySubject /></W>,
      dont: <W><MessageThread entries={THREAD} newestFirst={false} /></W>,
    },
    {
      do: <W><MessageThread entries={THREAD.slice(0, 2)} /></W>,
      dont: <W><MessageThread entries={THREAD.slice(0, 2)} tone="agent" /></W>,
    },
  ],
  a11y: [
    {
      do: <W><MessageThread entries={[]} compose={{ mode: 'reply', replyTo: SUPPLIER, draft: 'Week 32 works.', onSend: noop }} /></W>,
      dont: (
        <W>
          <div className="flex flex-col gap-3 rounded-[12px] bg-muted p-3">
            <textarea className="min-h-[96px] rounded-md border border-input bg-background px-3 py-2 text-sm" defaultValue="Week 32 works." />
          </div>
        </W>
      ),
    },
  ],
  anatomy: [
    {
      height: 520,
      markers: [
        { target: '[data-anatomy] button', side: 'top' },
        { target: '[data-anatomy] [role="group"] [role="group"]:first-child > span', side: 'right' },
        { target: '[data-anatomy] [role="group"] [role="group"]:first-child ol li:nth-child(2)', side: 'left' },
        { target: '[data-anatomy] [role="group"] [role="group"]:first-child ol li:first-child', side: 'right' },
      ],
      view: <div data-anatomy><W><MessageThread entries={THREAD} groupBySubject compose={{ replyTo: SUPPLIER, onSend: noop, onAddNote: noop }} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><MessageThread entries={THREAD.slice(0, 2)} /></W></div>,
}
