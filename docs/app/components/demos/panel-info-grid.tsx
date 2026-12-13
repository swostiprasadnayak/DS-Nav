'use client'

import React from 'react'
import { PanelInfoGrid, type InfoRow } from '@navanta-ai/design-system'
import { Buildings, CalendarBlank, Hash, MapPin } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const W = ({ children, w = 280 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const ROWS = [
  { label: 'Supplier', value: 'Globex', icon: Buildings },
  { label: 'Due', value: '12 Mar', icon: CalendarBlank },
  { label: 'PO', value: '4502', icon: Hash, link: true, href: '#' },
]
const noop = () => {}
const RECORD_ROWS: InfoRow[] = [
  { label: 'Order number', value: 'ORD-1847', icon: Hash, copyValue: 'ORD-1847' },
  { label: 'Supplier', value: 'Globex', icon: Buildings, onSelect: noop },
  { label: 'Ship to', value: '1200 Harbor Way, Dock 4, Riverside', icon: MapPin, source: 'From the order' },
  { label: 'Due', value: '12 Mar', icon: CalendarBlank, tone: 'danger' },
]
const LONG_ROWS: InfoRow[] = [
  { label: 'Ship to', value: '1200 Harbor Way, Dock 4, Riverside' },
  { label: 'Contact', value: 'receiving.desk@example.com' },
]

export const panelInfoGridDemos: ComponentDemos = {
  guide: [
    {
      do: <W><PanelInfoGrid title="Order" rows={ROWS.map(({ icon, ...r }) => r)} /></W>,
      dont: <W><PanelInfoGrid title="Order" rows={[{ label: 'The supplier on this order', value: 'Globex' }, { label: 'When it should arrive', value: '12 Mar' }]} /></W>,
    },
    {
      do: <W w={320}><PanelInfoGrid layout="stacked" title="Delivery" rows={LONG_ROWS} /></W>,
      dont: <W w={320}><PanelInfoGrid title="Delivery" rows={LONG_ROWS} /></W>,
    },
  ],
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
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] .ds-info-grid__item:first-child .ds-info-grid__label', side: 'top' },
        { target: '[data-anatomy] .ds-info-grid__item:first-child .ds-info-grid__value', side: 'left' },
        { target: '[data-anatomy] .ds-info-grid__item:first-child .ds-copy-button', side: 'right' },
        { target: '[data-anatomy] .ds-info-grid__source', side: 'bottom' },
      ],
      view: <div data-anatomy><W w={440}><PanelInfoGrid layout="stacked" title="Order" rows={RECORD_ROWS} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><PanelInfoGrid title="Order" rows={ROWS.slice(0, 2)} /></W></div>,
}
