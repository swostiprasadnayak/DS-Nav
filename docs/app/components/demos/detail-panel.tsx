'use client'

import React from 'react'
import { Button, Pill } from '@navanta-ai/design-system'
import { X } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

/** A still picture of an open Detail Panel with its own classes (the real one portals over the page). */
function Still({ good = true, h = 300 }: { good?: boolean; h?: number }) {
  return (
    <div className="flex w-[260px] flex-col overflow-hidden rounded-2xl border-l border-[var(--brand-primary)] bg-[var(--surface-base)] text-left shadow-[var(--shadow-sm)]" style={{ height: h }}>
      <div data-part="header" className="flex shrink-0 items-start justify-between px-4 py-3">
        <div className="flex flex-col">
          <span className="text-[16px] font-semibold leading-[1.5]">PO 4502</span>
          <span className="text-[14px] text-[var(--text-secondary)]">Globex · due 12 Mar</span>
        </div>
        <span className="rounded-xl p-1"><X size={14} weight="bold" className="text-[var(--text-secondary)]" /></span>
      </div>
      <div className="shrink-0 px-4 pb-2"><Pill variant="warning" size="sm">Late</Pill></div>
      <div className="min-h-0 flex-1 px-2 pb-2">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-default)]">
        <div data-part="body" className="flex flex-1 flex-col gap-2 px-3 py-4 text-sm">
          <span>1,240 units · Rincon</span>
          {!good && <Button size="sm" className="self-start" tabIndex={-1}>Approve</Button>}
          <span className="text-muted-foreground">Ships from Dalton, GA.</span>
          {!good && <Button size="sm" variant="outline" className="self-start" tabIndex={-1}>Hold</Button>}
        </div>
        {good && <div data-part="footer" className="flex shrink-0 justify-end gap-2 border-t border-[var(--border-default)] px-4 py-3"><Button size="sm" variant="outline" tabIndex={-1}>Hold</Button><Button size="sm" tabIndex={-1}>Approve</Button></div>}
        </div>
      </div>
    </div>
  )
}

export const detailPanelDemos: ComponentDemos = {
  guide: [{ do: <Still />, dont: <Still good={false} /> }],
  a11y: [{ do: <Still />, dont: <Still good={false} /> }],
  anatomy: [
    {
      height: 380,
      markers: [
        { target: '[data-anatomy] [data-part=header]', side: 'left' },
        { target: '[data-anatomy] [data-part=body]', side: 'right' },
        { target: '[data-anatomy] [data-part=footer]', side: 'left' },
      ],
      view: <div data-anatomy><Still h={340} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.45]"><Still /></div>,
}
