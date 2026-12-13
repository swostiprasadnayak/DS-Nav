'use client'

import React from 'react'
import { DateRangePicker } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const noop = () => {}
const Named = ({ name }: { name?: string }) => (
  <div className="flex w-[300px] flex-col gap-1">
    {name && <span className="px-0.5 text-xs text-muted-foreground">{name}</span>}
    <DateRangePicker startDate="2026-03-02" endDate="2026-03-29" onChange={noop} />
  </div>
)

const Weeks = ({ unit }: { unit: 'day' | 'week' }) => (
  <div className="flex w-[300px] flex-col gap-1">
    <span className="px-0.5 text-xs text-muted-foreground">Weeks to compare</span>
    <DateRangePicker
      startDate={unit === 'week' ? '2026-03-02' : '2026-03-04'}
      endDate={unit === 'week' ? '2026-03-29' : '2026-03-26'}
      onChange={noop}
      unit={unit}
    />
  </div>
)

export const daterangepickerDemos: ComponentDemos = {
  guide: [
    { do: <Named name="Promo window" />, dont: <Named /> },
    { do: <Weeks unit="week" />, dont: <Weeks unit="day" /> },
  ],
  a11y: [{ do: <Named name="Promo window" />, dont: <Named /> }],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] button[aria-haspopup]:first-of-type', side: 'top' },
        { target: '[data-anatomy] svg[aria-hidden]', side: 'bottom' },
        { target: '[data-anatomy] button[aria-haspopup]:last-of-type', side: 'top' },
      ],
      view: (
        <div data-anatomy className="w-[300px] scale-[1.5]">
          <DateRangePicker startDate="2026-03-02" endDate="2026-03-29" onChange={noop} />
        </div>
      ),
    },
  ],
  preview: <div className="w-[190px] origin-left scale-[0.8]"><DateRangePicker startDate="2026-03-02" endDate="2026-03-29" onChange={noop} /></div>,
}
