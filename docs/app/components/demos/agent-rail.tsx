'use client'

import React from 'react'
import { AgentRail } from '@navanta-ai/design-system'
import { ChatsCircle } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const noop = () => {}
const Rail = ({ h = 280 }: { h?: number }) => (
  <div className="flex justify-end overflow-hidden rounded-lg border border-border" style={{ height: h, width: 140 }}>
    <AgentRail agentName="Iris" logoSrc="/brand/agents/iris.png" onOpen={noop} />
  </div>
)

export const agentRailDemos: ComponentDemos = {
  guide: [{
    do: <Rail />,
    dont: <div className="flex h-[280px] w-[140px] justify-end overflow-hidden rounded-lg border border-border"><div className="flex w-12 flex-col items-center gap-3 border-l border-border bg-[var(--surface-chrome)] py-3">{[0, 1, 2, 3].map((i) => <span key={i} className="size-6 rounded-md bg-muted" />)}<ChatsCircle size={20} weight="bold" /></div></div>,
  }],
  a11y: [{
    do: <Rail />,
    dont: <div className="flex h-[280px] w-[140px] justify-end overflow-hidden rounded-lg border border-border"><div className="flex w-12 flex-col items-center justify-end border-l border-border bg-[var(--surface-chrome)] py-3"><span className="grid size-9 place-items-center"><ChatsCircle size={20} weight="bold" /></span></div></div>,
  }],
  anatomy: [
    {
      height: 360,
      markers: [
        { target: '[data-anatomy] img', side: 'left' },
        { target: '[data-anatomy] [style*="vertical-rl"]', side: 'left' },
        { target: '[data-anatomy] [aria-label="Open Iris"]', side: 'left' },
      ],
      view: <div data-anatomy><Rail h={320} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.5]"><Rail /></div>,
}
