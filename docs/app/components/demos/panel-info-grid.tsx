'use client'

import React from 'react'
import { PanelInfoGrid } from '@navanta-ai/design-system'
import { Buildings, CalendarBlank, Hash } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const W = ({ children, w = 280 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const ROWS = [
  { label: 'Supplier', value: 'Globex', icon: Buildings },
  { label: 'Due', value: '12 Mar', icon: CalendarBlank },
  { label: 'PO', value: '4502', icon: Hash, link: true, href: '#' },
]

export const panelInfoGridDemos: ComponentDemos = {
  guide: [{
    do: <W><PanelInfoGrid title="Order" rows={ROWS.map(({ icon, ...r }) => r)} /></W>,
    dont: <W><PanelInfoGrid title="Order" rows={[{ label: 'The supplier on this order', value: 'Globex' }, { label: 'When it should arrive', value: '12 Mar' }]} /></W>,
  }],
  a11y: [{
    do: <W><PanelInfoGrid title="Order" rows={[{ label: 'Supplier', value: 'Globex' }, { label: 'Due', value: '12 Mar' }]} /></W>,
    dont: <W><PanelInfoGrid title="Order" rows={[{ label: '', value: 'Globex' }, { label: '', value: '12 Mar' }]} /></W>,
  }],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] > div > div > span', side: 'left' },
        { target: '[data-anatomy] .rounded-xl > div:first-child [class*="text-[13px]"]', side: 'left' },
        { target: '[data-anatomy] .rounded-xl > div:nth-child(2) > :last-child', side: 'right' },
        { target: '[data-anatomy] a', side: 'right' },
      ],
      view: <div data-anatomy><W w={320}><PanelInfoGrid title="Order" rows={ROWS} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><PanelInfoGrid title="Order" rows={ROWS.slice(0, 2)} /></W></div>,
}
