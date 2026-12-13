'use client'

import React from 'react'
import { Money } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const moneyDemos: ComponentDemos = {
  guide: [{
    do: <Money amount={122700} currency="USD" />,
    dont: <span className="text-[14px] tabular-nums">USD122,700</span>,
  }],
  a11y: [{
    do: <Money amount={-1860} currency="EUR" />,
    dont: <span style={{ color: 'var(--pill-danger-fg)' }}><Money amount={1860} currency="EUR" /></span>,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-money__figure', side: 'left' },
        { target: '[data-anatomy] .ds-money__currency', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[2.5]"><Money amount={122700} currency="USD" /></div>,
    },
  ],
  preview: <div className="origin-center scale-[1.4]"><Money amount={122700} currency="USD" /></div>,
}
