'use client'

import React from 'react'
import { SeatPanel } from '../../(docs)/components/[slug]/demos/agent-chat-demo'
import { seatFor } from '../../(docs)/components/[slug]/demos/agent-seats'
import type { ComponentDemos } from './types'

const Chip = ({ children, long }: { children: React.ReactNode; long?: boolean }) => (
  <span className={`rounded-full border border-border bg-background px-3 py-1 text-xs ${long ? 'max-w-[240px]' : ''}`}>{children}</span>
)

export const agentChatPanelDemos: ComponentDemos = {
  guide: [{
    do: <div className="flex w-[260px] flex-wrap gap-1.5">{['Cover the gap', 'Weeks of supply', 'Transfer options'].map((l) => <Chip key={l}>{l}</Chip>)}</div>,
    dont: <div className="flex w-[260px] flex-col items-start gap-1.5">{['How can I cover the gap for the SKUs that are short this week?', 'What are the weeks of supply for each store?'].map((l) => <Chip key={l} long>{l}</Chip>)}</div>,
  }],
  a11y: [{
    do: <div className="flex w-[260px] flex-wrap gap-1.5">{['Cover the gap', 'Weeks of supply'].map((l) => <Chip key={l}>{l}</Chip>)}</div>,
    dont: <div className="flex w-[260px] flex-col items-start gap-1.5">{['Could you please explain to me how I can cover the gap?'].map((l) => <Chip key={l} long>{l}</Chip>)}</div>,
  }],
  anatomy: [
    {
      height: 600,
      markers: [
        { target: '[data-anatomy] [aria-label="Collapse chat"]', side: 'right' },
        { target: '[data-anatomy] .flex.w-full.flex-col.gap-2 > button:first-child', side: 'left' },
        { target: '[data-anatomy] textarea', side: 'left' },
        { target: '[data-anatomy] button[disabled]', side: 'right' },
      ],
      view: <div data-anatomy className="w-[420px] [&>div]:h-[560px]"><SeatPanel seat={seatFor('iris')} /></div>,
    },
  ],
  preview: <div className="flex w-[160px] flex-wrap gap-1">{['Cover the gap', 'Weeks of supply'].map((l) => <Chip key={l}>{l}</Chip>)}</div>,
}
