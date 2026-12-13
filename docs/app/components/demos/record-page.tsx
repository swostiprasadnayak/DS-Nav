'use client'

import React from 'react'
import { OrderRecordPage } from '../../(docs)/components/[slug]/demos/record-page-demo'
import type { ComponentDemos } from './types'

/** A sketch of the page: the record column and the side column, either way round. */
const Sketch = ({ factsFirst }: { factsFirst?: boolean }) => {
  const record = (
    <div key="record" className="flex flex-[2] flex-col gap-1.5">
      <div className="flex flex-col gap-1 rounded-lg border border-border p-2">
        <span className="h-2 w-10 rounded bg-muted" />
        <span className="h-3 w-24 rounded bg-foreground/70" />
      </div>
      <span className="h-14 rounded-lg border border-border" />
    </div>
  )
  const facts = (
    <div key="facts" className="flex flex-1 flex-col gap-1.5 rounded-lg border border-border p-2">
      {[0, 1, 2].map((row) => <span key={row} className="h-2 rounded bg-muted" />)}
    </div>
  )
  return (
    <div className="flex w-[300px] flex-col gap-2">
      <div className="flex justify-between"><span className="h-2 w-12 rounded bg-muted" /><span className="h-2 w-10 rounded bg-muted" /></div>
      <div className="flex gap-2">{factsFirst ? [facts, record] : [record, facts]}</div>
    </div>
  )
}

const BackLabel = ({ named }: { named?: boolean }) => (
  <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[13px] font-medium">‹{named && ' Orders'}</span>
)

export const recordPageDemos: ComponentDemos = {
  guide: [{ do: <Sketch />, dont: <Sketch factsFirst /> }],
  a11y: [{ do: <BackLabel named />, dont: <BackLabel /> }],
  anatomy: [
    {
      height: 560,
      markers: [
        { target: '[data-anatomy] a, [data-anatomy] button', side: 'top' },
        { target: '[data-anatomy] [aria-live]', side: 'top' },
        { target: '[data-anatomy] [data-slot=card]', side: 'left' },
        { target: '[data-anatomy] [data-slot=card] ~ [data-slot=card]', side: 'left' },
        { target: '[data-anatomy] aside', side: 'right' },
      ],
      view: <div data-anatomy className="w-[760px] origin-top scale-[0.8] text-left"><OrderRecordPage /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.55]"><Sketch /></div>,
}
