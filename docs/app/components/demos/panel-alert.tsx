'use client'

import React from 'react'
import { PanelAlert } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="flex w-[280px] flex-col gap-2">{children}</div>

export const panelAlertDemos: ComponentDemos = {
  guide: [{
    do: <W><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York or push the date." /></W>,
    dont: (
      <W>
        <PanelAlert type="warning" title="Short 120 units" description="Check stock." />
        <PanelAlert type="info" title="Promo next week" description="Demand may rise." />
        <PanelAlert type="success" title="Supplier confirmed" description="On 12 Mar." />
      </W>
    ),
  }],
  a11y: [{
    do: <W><PanelAlert type="danger" title="Blocked: no carrier" description="Book a carrier to ship." /></W>,
    dont: <W><PanelAlert type="danger" title="Heads up" description="See below." /></W>,
  }],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] svg', side: 'left' },
        { target: '[data-anatomy] .font-semibold', side: 'top' },
        { target: '[data-anatomy] p', side: 'bottom' },
      ],
      view: <div data-anatomy className="w-[260px] scale-[1.4]"><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York." /></div>,
    },
  ],
  preview: <div className="w-[200px] origin-center scale-[0.8]"><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York." /></div>,
}
