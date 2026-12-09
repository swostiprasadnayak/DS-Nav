'use client'

import React from 'react'
import type { ComponentDemos } from './types'

/** A sketch of a page with the V2 dock chat: page content, a table footer, the panel and the ask bar. */
const Sketch = ({ panelOver, barOver }: { panelOver?: boolean; barOver?: boolean }) => (
  <div className="relative h-[170px] w-[300px] overflow-hidden rounded-lg border border-border bg-muted p-2">
    <div className={`flex flex-col rounded-md bg-background p-2 ${barOver ? 'h-full' : 'h-[118px]'}`}>
      <span className="block h-3 w-1/3 rounded bg-foreground/60" />
      <span className="mt-2 block flex-1 rounded bg-muted" />
      <span className="mt-2 flex h-5 items-center justify-end gap-1 rounded bg-muted px-1">{[0, 1, 2].map((i) => <span key={i} className="size-3 rounded-sm bg-foreground/40" />)}</span>
    </div>
    <div className={`absolute top-3 w-[110px] rounded-lg border border-border bg-background p-2 shadow-md ${panelOver ? 'left-[40px] h-[100px]' : 'right-3 h-[90px]'}`}><span className="block h-2.5 w-1/2 rounded bg-[#c4b5fd]" /><span className="mt-2 block h-10 rounded bg-muted" /></div>
    <div className={`absolute left-1/2 h-5 w-[150px] -translate-x-1/2 rounded-full border border-border bg-background shadow-sm ${barOver ? 'bottom-3' : 'bottom-2'}`} />
  </div>
)

export const floatingAtlasDemos: ComponentDemos = {
  guide: [{ do: <Sketch />, dont: <Sketch barOver /> }],
  a11y: [{ do: <Sketch />, dont: <Sketch panelOver /> }],
  preview: <div className="origin-center scale-[0.55]"><Sketch /></div>,
}
