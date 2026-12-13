'use client'

import React from 'react'
import { Button, DialogBody, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Pill } from '@navanta-ai/design-system'
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

/** A still picture of an open Dialog, built from its own parts (an open Dialog would lock the page). */
function Panel({ title, text, cancel, ok, w = 340 }: { title: string; text?: string; cancel: string; ok: string; w?: number }) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[16px] border border-border bg-background text-left shadow-lg" style={{ width: w }}>
      <Button variant="ghost" size="icon" className="absolute right-3 top-3 h-7 w-7" aria-label="Close" tabIndex={-1}><X className="size-4" weight="bold" /></Button>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {text && <DialogDescription>{text}</DialogDescription>}
      </DialogHeader>
      <DialogBody className="text-sm">PO 4502, 4503 and 4507 · 1,240 units</DialogBody>
      <DialogFooter>
        <Button variant="outline" size="sm" tabIndex={-1}>{cancel}</Button>
        <Button size="sm" tabIndex={-1}>{ok}</Button>
      </DialogFooter>
    </div>
  )
}

/** A still picture of an open record window: pills, meta, pager, a pinned band and a footer note. */
function RecordStill() {
  return (
    <div className="relative flex w-[440px] flex-col overflow-hidden rounded-[16px] border border-border bg-background text-left shadow-lg">
      <DialogHeader className="bg-transparent px-6 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <div data-part="pills" className="flex flex-wrap items-center gap-2">
              <DialogTitle className="text-[18px]">PO 4502</DialogTitle>
              <Pill variant="danger" size="sm">Short</Pill>
            </div>
            <div data-part="meta" className="flex flex-wrap gap-2 text-[13px] leading-[18px] tabular-nums text-muted-foreground">
              <span>Globex</span><span>1,240 units</span><span>Due 12 Mar</span>
            </div>
          </div>
          <div data-part="pager" className="flex shrink-0 items-center gap-0.5">
            <Button variant="ghost" size="icon-sm" aria-label="Previous" tabIndex={-1}><CaretLeft size={14} weight="bold" /></Button>
            <span className="px-0.5 text-[12px] tabular-nums text-muted-foreground">3 of 7</span>
            <Button variant="ghost" size="icon-sm" aria-label="Next" tabIndex={-1}><CaretRight size={14} weight="bold" /></Button>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
            <Button variant="ghost" size="icon-sm" aria-label="Close" tabIndex={-1}><X size={14} weight="bold" /></Button>
          </div>
        </div>
      </DialogHeader>
      <div data-part="pinned" className="flex gap-4 border-b border-border px-6 text-[13px]">
        <span className="border-b-2 border-foreground py-2 font-medium">Lines</span>
        <span className="py-2 text-muted-foreground">History</span>
      </div>
      <DialogBody className="h-[72px] text-sm">Ships from Dalton, GA.</DialogBody>
      <DialogFooter className="justify-between sm:justify-between">
        <span data-part="note" className="text-[13px] text-muted-foreground">Received today</span>
        <span className="flex gap-2">
          <Button variant="outline" size="sm" tabIndex={-1}>Hold</Button>
          <Button size="sm" tabIndex={-1}>Approve</Button>
        </span>
      </DialogFooter>
    </div>
  )
}

export const dialogDemos: ComponentDemos = {
  guide: [{ do: <Panel w={300} title="Approve 3 POs?" cancel="Cancel" ok="Approve" />, dont: <Panel w={300} title="Are you sure?" cancel="Cancel" ok="OK" /> }],
  a11y: [{ do: <Panel w={300} title="Approve 3 POs?" cancel="Cancel" ok="Approve" />, dont: <Panel w={300} title="Approve 3 POs?" cancel="No" ok="OK" /> }],
  anatomy: [
    {
      height: 380,
      markers: [
        { target: '[data-anatomy] h2, [data-anatomy] h3', side: 'left' },
        { target: '[data-anatomy] p', side: 'left' },
        { target: '[data-anatomy] button[aria-label=Close]', side: 'right' },
        { target: '[data-anatomy] > div > div:nth-of-type(2)', side: 'right' },
        { target: '[data-anatomy] > div > div:last-child', side: 'left' },
      ],
      view: <div data-anatomy><Panel title="Approve 3 POs?" text="They leave Rincon today." cancel="Cancel" ok="Approve" w={400} /></div>,
    },
    {
      height: 380,
      markers: [
        { target: '[data-anatomy] [data-part=pills] > span', side: 'top' },
        { target: '[data-anatomy] [data-part=meta]', side: 'left' },
        { target: '[data-anatomy] [data-part=pager]', side: 'top' },
        { target: '[data-anatomy] [data-part=pinned]', side: 'right' },
        { target: '[data-anatomy] [data-part=note]', side: 'left' },
      ],
      view: <div data-anatomy><RecordStill /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.5]"><Panel title="Approve 3 POs?" cancel="Cancel" ok="Approve" /></div>,
}
