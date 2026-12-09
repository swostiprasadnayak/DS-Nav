'use client'

import React from 'react'
import { BarChart } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const STORES = [{ label: 'RIN', value: 1240 }, { label: 'DAL', value: 980 }, { label: 'ATL', value: 760 }, { label: 'HOU', value: 540 }]
const W = ({ children, w = 280 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const Summary = () => <p className="mb-1 text-sm">Rincon sells most.</p>

export const barChartDemos: ComponentDemos = {
  guide: [{
    do: <W><BarChart data={STORES} height={160} /></W>,
    dont: <W><BarChart data={['Rincon store', 'Dallas store', 'Atlanta store', 'Houston store', 'Miami store', 'Denver store', 'Austin store', 'Tampa store', 'Reno store', 'Boise store', 'Provo store', 'Tulsa store', 'Omaha store', 'Fargo store'].map((l, i) => ({ label: l, value: 300 + ((i * 137) % 900) }))} height={160} /></W>,
  }],
  a11y: [{
    do: <W><Summary /><BarChart data={STORES} height={140} /></W>,
    dont: <W><BarChart data={STORES} height={160} /></W>,
  }],
  anatomy: [
    {
      height: 320,
      markers: [
        { target: '[data-anatomy] svg > g:last-of-type > path', side: 'right' },
        { target: '[data-anatomy] svg > g:last-of-type > text:first-of-type', side: 'top' },
        { target: '[data-anatomy] svg > g:nth-of-type(6) > text:last-of-type', side: 'bottom' },
        { target: '[data-anatomy] svg > g:first-of-type > line', side: 'left' },
      ],
      view: <div data-anatomy style={{ width: 400 }}><BarChart data={STORES} height={260} showValueLabels /></div>,
    },
  ],
  preview: <W w={160}><BarChart data={STORES} height={90} showYAxisLabels={false} /></W>,
}
