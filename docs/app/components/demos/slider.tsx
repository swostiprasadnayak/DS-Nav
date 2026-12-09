'use client'

import React from 'react'
import { Slider } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="w-[220px]">{children}</div>

export const sliderDemos: ComponentDemos = {
  guide: [
    {
      do: <W><Slider label="Safety stock (%)" showValue defaultValue={[40]} step={5} /></W>,
      dont: <W><Slider defaultValue={[40]} /></W>,
    },
  ],
  a11y: [
    {
      do: <W><Slider label="Safety stock (%)" showValue defaultValue={[40]} step={5} /></W>,
      dont: <W><Slider defaultValue={[40]} /></W>,
    },
  ],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] label', side: 'top' },
        { target: '[data-anatomy] span.font-mono', side: 'top' },
        { target: '[data-anatomy] [role=presentation]', side: 'right' },
        { target: '[data-anatomy] [role=presentation] > div', side: 'bottom' },
        { target: '[data-anatomy] [role=slider]', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="w-[200px] scale-[1.6]">
          <Slider label="Safety stock" showValue defaultValue={[40]} />
        </div>
      ),
    },
  ],
  preview: <div className="w-[150px]"><Slider defaultValue={[40]} label="Safety stock" /></div>,
}
