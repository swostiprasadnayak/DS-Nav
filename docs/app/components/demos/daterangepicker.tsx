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

export const daterangepickerDemos: ComponentDemos = {
  guide: [{ do: <Named name="Promo window" />, dont: <Named /> }],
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
