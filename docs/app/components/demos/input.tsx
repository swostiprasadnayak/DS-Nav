'use client'

import React from 'react'
import { Button, Input } from '@navanta-ai/design-system'
import { Info } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const W = ({ children, w = 220 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const noop = () => {}

export const inputDemos: ComponentDemos = {
  guide: [
    {
      do: <W><Input label="PO number" placeholder="e.g. PO-4502" /></W>,
      dont: <W><Input label="PO number" placeholder="Please type the PO number here" /></W>,
    },
    {
      do: <W w={160}><Input label="Lead time" value="14" suffix="days" onChange={noop} /></W>,
      dont: <W w={160}><Input label="Lead time" value="14 days" onChange={noop} /></W>,
    },
    {
      do: <div className="flex items-center gap-2"><W w={150}><Input size="sm" placeholder="Search SKU" /></W><Button size="sm">Add</Button></div>,
      dont: <div className="flex items-center gap-2"><W w={150}><Input size="lg" placeholder="Search SKU" /></W><Button size="sm">Add</Button></div>,
    },
  ],
  a11y: [
    {
      do: <W><Input label="PO number" placeholder="e.g. PO-4502" /></W>,
      dont: <W><Input placeholder="PO number" /></W>,
    },
    {
      do: <W><Input label="Units to ship" value="1,500" error="Enter 1,240 or fewer." onChange={noop} /></W>,
      dont: <W><Input label="Units to ship" value="1,500" error onChange={noop} /></W>,
    },
    {
      do: <W><Input label="Freight minimum" placeholder="$0" helperText="Orders under this ship next week." /></W>,
      dont: (
        <W>
          <div className="mb-1 flex items-center gap-1 px-0.5 text-xs text-muted-foreground">Freight minimum <Info size={12} /></div>
          <Input placeholder="$0" aria-label="Freight minimum" />
        </W>
      ),
    },
  ],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] label', side: 'left' },
        { target: '[data-anatomy] > div > div', side: 'right' },
        { target: '[data-anatomy] > div > div > span:first-child', side: 'left' },
        { target: '[data-anatomy] input', side: 'bottom' },
        { target: '[data-anatomy] > div > div > span:last-child', side: 'top' },
        { target: '[data-anatomy] p', side: 'left' },
      ],
      view: (
        <div data-anatomy className="w-[220px] scale-[1.5]">
          <Input label="List price" prefix="$" suffix="USD" defaultValue="1,240" helperText="Before tax" tabIndex={-1} />
        </div>
      ),
    },
    {
      height: 300,
      markers: [1, 2, 3, 4, 5].map((n) => ({ target: `[data-anatomy] > div:nth-child(${n}) input`, side: 'left' as const })),
      view: (
        <div data-anatomy className="flex w-[220px] flex-col gap-3">
          <Input placeholder="Default" tabIndex={-1} />
          <Input placeholder="Hover" className="border-[var(--border-control,#9f9fa9)]" tabIndex={-1} />
          <Input defaultValue="Focus" className="!border-black ring-[3px] ring-ring/50 dark:!border-white" tabIndex={-1} />
          <Input defaultValue="1,500" error tabIndex={-1} />
          <Input placeholder="Disabled" disabled />
        </div>
      ),
    },
  ],
  preview: <div className="w-[160px]"><Input size="sm" placeholder="e.g. PO-4502" tabIndex={-1} /></div>,
}
