'use client'

import React from 'react'
import { StorePicker } from '../../(docs)/components/[slug]/demos/pick-popover-demo'
import type { ComponentDemos } from './types'

const Box = ({ lines }: { lines: string[] }) => (
  <div className="flex h-12 w-[320px] items-center gap-2.5 rounded-[10px] border border-border px-3">
    <span className="inline-grid size-7 shrink-0 place-items-center rounded-full bg-muted text-[11px] font-semibold text-muted-foreground">RM</span>
    <span className="flex min-w-0 flex-col">{lines.map((l, i) => <span key={l} className={i ? 'truncate text-[11px] text-muted-foreground' : 'truncate text-[13px] font-semibold'}>{l}</span>)}</span>
  </div>
)

export const pickPopoverDemos: ComponentDemos = {
  guide: [{ do: <StorePicker />, dont: <Box lines={['Riverside Mall · 7485', 'Woodstock, GA · Tier AA', 'Opened 2014 · 42,000 sq ft · Region SE']} /> }],
  a11y: [{ do: <StorePicker />, dont: <Box lines={['Riverside Mall · 7485 · Woodstock, GA · Tier AA · Region SE']} /> }],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] button > span:first-child', side: 'left' },
        { target: '[data-anatomy] button > span:nth-child(2) > span:first-child', side: 'top' },
        { target: '[data-anatomy] button > span:nth-child(2) > span:last-child', side: 'bottom' },
        { target: '[data-anatomy] .ds-pick-popover__chevron', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[1.4]"><StorePicker /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.55]"><StorePicker /></div>,
}
