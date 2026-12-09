'use client'

import React from 'react'
import { Button, DialogBody, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@navanta-ai/design-system'
import { X } from '@phosphor-icons/react'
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
  ],
  preview: <div className="origin-center scale-[0.5]"><Panel title="Approve 3 POs?" cancel="Cancel" ok="Approve" /></div>,
}
