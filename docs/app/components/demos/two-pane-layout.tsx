'use client'

import React from 'react'
import { PlannerLayout } from '../../(docs)/components/[slug]/demos/two-pane-layout-demo'
import type { ComponentDemos } from './types'

const Tag = ({ children }: { children: React.ReactNode }) => <span className="mb-1 self-start rounded bg-[#ede9fe] px-1.5 py-0.5 text-[10px] font-medium text-[#3b0764]">{children}</span>
const Sketch = ({ flip, named }: { flip?: boolean; named?: boolean }) => (
  <div className={`flex h-[140px] w-[300px] gap-2 ${flip ? 'flex-row-reverse' : ''}`}>
    <div className="flex w-[90px] flex-col gap-1.5 rounded-lg border border-border p-2">{named && <Tag>“SKUs”</Tag>}{[0, 1, 2, 3].map((i) => <span key={i} className={`h-3 rounded ${i === 0 ? 'bg-foreground/70' : 'bg-muted'}`} />)}</div>
    <div className="flex flex-1 flex-col gap-2 rounded-lg border border-border p-2">{named && <Tag>“FS5300”</Tag>}<span className="h-3 w-1/2 rounded bg-foreground/70" /><span className="h-16 rounded bg-muted" /></div>
  </div>
)

export const twoPaneLayoutDemos: ComponentDemos = {
  guide: [{ do: <Sketch />, dont: <Sketch flip /> }],
  a11y: [{ do: <Sketch named />, dont: <Sketch /> }],
  anatomy: [
    {
      height: 480,
      markers: [
        { target: '[data-anatomy] nav', side: 'left' },
        { target: '[data-anatomy] section', side: 'right' },
      ],
      view: <div data-anatomy className="w-[640px] origin-top scale-[0.85]"><PlannerLayout /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.55]"><Sketch /></div>,
}
