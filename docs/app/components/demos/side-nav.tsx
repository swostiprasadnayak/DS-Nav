'use client'

import React from 'react'
import { SideNav } from '@navanta-ai/design-system'
import { SECTIONS } from '../../(docs)/components/[slug]/demos/side-nav-demo'
import type { ComponentDemos } from './types'

const Rail = ({ h = 300 }: { h?: number }) => (
  <div className="relative flex overflow-hidden rounded-lg border border-border [transform:translateZ(0)]" style={{ height: h, width: 120 }}>
    <SideNav sections={SECTIONS} activeKey="orders" overlayIn="container" />
  </div>
)

export const sideNavDemos: ComponentDemos = {
  guide: [{
    do: <Rail />,
    dont: <div className="flex h-[300px] w-[200px] flex-col gap-1 rounded-lg border border-border p-2 text-xs">{['Dashboard overview page', 'Order tracking and history', 'Price and inventory levels', 'Service tickets and cases', 'Finance and invoices', 'Reports', 'Settings'].map((l) => <span key={l} className="truncate rounded px-2 py-1.5">{l}</span>)}</div>,
  }],
  a11y: [{
    do: <Rail />,
    dont: <div className="flex h-[300px] w-[48px] flex-col items-center gap-3 rounded-lg border border-border py-3">{[0, 1, 2, 3].map((i) => <span key={i} className="size-5 rounded bg-muted" />)}</div>,
  }],
  anatomy: [
    {
      height: 360,
      markers: [
        { target: '[data-anatomy] nav', side: 'left' },
        { target: '[data-anatomy] nav button[aria-label]:nth-of-type(1)', side: 'right' },
        { target: '[data-anatomy] nav [aria-label="Order Tracking"]', side: 'right' },
      ],
      view: <div data-anatomy><Rail h={320} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.5]"><Rail /></div>,
}
