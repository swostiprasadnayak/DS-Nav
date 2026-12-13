'use client'

import React from 'react'
import { Pill } from '@navanta-ai/design-system'
import { Clock, WarningCircle } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Dot = ({ color }: { color: string }) => <span className="inline-block size-2.5 rounded-full" style={{ background: color }} />
const Cell = ({ children }: { children: React.ReactNode }) => (
  <div className="flex w-[190px] items-center justify-between rounded-md border border-[#e4e4e7] bg-white px-3 py-2 text-[13px] text-[#161616] dark:border-border dark:bg-background dark:text-foreground">
    <span>PO-10482</span>
    <span className="flex flex-col items-end gap-1">{children}</span>
  </div>
)

export const pillDemos: ComponentDemos = {
  guide: [
    {
      do: <Cell><Pill variant="danger">Late</Pill></Cell>,
      dont: <Cell><Dot color="#dc2626" /></Cell>,
    },
    {
      do: <Pill variant="warning">In review</Pill>,
      dont: <Pill variant="warning">Waiting for the manager to review and approve</Pill>,
    },
    {
      do: <Cell><Pill variant="danger">Late</Pill></Cell>,
      dont: <Cell><Pill variant="danger">Late</Pill><Pill variant="warning">Flagged</Pill><Pill variant="info">High</Pill></Cell>,
    },
  ],
  a11y: [
    {
      do: <Pill variant="danger" icon={<WarningCircle weight="duotone" />}>Late</Pill>,
      dont: <Pill variant="danger" icon={<WarningCircle weight="duotone" />} />,
    },
    {
      do: <div className="flex gap-2 grayscale"><Pill variant="danger">Late</Pill><Pill variant="success">On time</Pill></div>,
      dont: <div className="flex gap-3 grayscale"><Dot color="#dc2626" /><Dot color="#16a34a" /></div>,
    },
  ],
  anatomy: [
    {
      markers: [
        { target: '[data-anatomy] > span', side: 'left' },
        { target: '[data-anatomy] > span > svg', side: 'top' },
        { target: '[data-part="label"]', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="scale-[3]">
          <Pill variant="warning" icon={<Clock weight="duotone" />}><span data-part="label">In review</span></Pill>
        </div>
      ),
    },
    {
      height: 290,
      markers: [1, 2, 3, 4, 5, 6].map((n) => ({ target: `[data-anatomy] > span:nth-child(${n})`, side: 'left' as const })),
      view: (
        <div data-anatomy className="flex scale-[1.4] flex-col items-start gap-2.5">
          <Pill variant="neutral">Draft</Pill>
          <Pill variant="info">Ready</Pill>
          <Pill variant="warning">In review</Pill>
          <Pill variant="danger">Late</Pill>
          <Pill variant="success">Paid</Pill>
          <Pill variant="ai">Drafted</Pill>
        </div>
      ),
    },
  ],
  preview: <div className="flex gap-2"><Pill variant="danger">Late</Pill><Pill variant="neutral">Draft</Pill></div>,
}
