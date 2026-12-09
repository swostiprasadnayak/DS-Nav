'use client'

import React from 'react'
import { DatePicker, Input } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const D = new Date(2026, 2, 12)
const noop = () => {}

export const datepickerDemos: ComponentDemos = {
  guide: [
    {
      do: <div className="flex w-[340px] items-end gap-2"><div className="flex-1"><Input label="PO" placeholder="PO-4502" /></div><div className="flex-1"><DatePicker label="Ship date" size="sm" value={D} onChange={noop} /></div></div>,
      dont: <div className="flex w-[340px] items-end gap-2"><div className="flex-1"><Input label="PO" placeholder="PO-4502" /></div><div className="flex-1"><DatePicker label="Ship date" value={D} onChange={noop} /></div></div>,
    },
  ],
  a11y: [
    {
      do: <div className="w-[200px]"><DatePicker label="Ship date" size="sm" value={null} onChange={noop} /></div>,
      dont: <div className="w-[200px]"><DatePicker size="sm" value={null} onChange={noop} /></div>,
    },
  ],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] label', side: 'left' },
        { target: '[data-anatomy] button', side: 'right' },
        { target: '[data-anatomy] span[id]', side: 'left' },
      ],
      view: (
        <div data-anatomy className="w-[200px] scale-[1.5]">
          <DatePicker label="Ship date" size="sm" value={D} onChange={noop} helperText="Leaves Rincon" />
        </div>
      ),
    },
  ],
  preview: <div className="w-[160px]"><DatePicker size="sm" value={D} onChange={noop} /></div>,
}
