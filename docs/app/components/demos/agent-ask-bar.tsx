'use client'

import React from 'react'
import { AgentAskBar } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const noop = () => {}
const Bar = ({ w = 470, title = null as string | null }) => <AgentAskBar agentName="Atlas" mascot="atlas" onSend={noop} onExpand={noop} width={w} threadTitle={title} />
const Fit = ({ children, s = 0.62, h = 150, w = 500 }: { children: React.ReactNode; s?: number; h?: number; w?: number }) => (
  <div className="relative overflow-hidden" style={{ width: w * s, height: h * s }}>
    <div className="absolute bottom-0 left-0 origin-bottom-left" style={{ width: w, transform: `scale(${s})` }}>{children}</div>
  </div>
)
const Page = ({ inCard }: { inCard?: boolean }) => (
  <div className="flex h-[150px] w-[500px] flex-col justify-end gap-3 rounded-lg bg-muted p-3">
    {inCard ? <div className="rounded-lg border border-border bg-background p-3"><span className="text-sm font-semibold">Open orders</span><Bar w={440} /></div> : <><div className="h-12 rounded-lg bg-background" /><Bar w={440} /></>}
  </div>
)

export const agentAskBarDemos: ComponentDemos = {
  guide: [{ do: <Fit h={150}><Page /></Fit>, dont: <Fit h={150}><Page inCard /></Fit> }],
  a11y: [{
    do: <Fit h={150}><Page /></Fit>,
    dont: <Fit h={150} w={620} s={0.5}><div className="relative h-[150px] w-[620px] rounded-lg bg-muted p-3"><div className="h-12 rounded-lg bg-background" /><span className="absolute bottom-4 left-[430px] rounded-md bg-foreground px-5 py-2.5 text-sm text-background">Save changes</span><div className="absolute bottom-3 left-[40px]"><Bar w={440} /></div></div></Fit>,
  }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] [role=region] img', side: 'left' },
        { target: '[data-anatomy] textarea', side: 'top' },
        { target: '[data-anatomy] [aria-label="Send to Atlas"]', side: 'top' },
        { target: '[data-anatomy] [aria-label="Open your chat"]', side: 'bottom' },
        { target: '[data-anatomy] [aria-label^="Move Atlas"]', side: 'right' },
      ],
      view: <div data-anatomy className="pt-16"><Bar title="Cover for FS5300" /></div>,
    },
  ],
  preview: <Fit s={0.34}><Bar /></Fit>,
}
