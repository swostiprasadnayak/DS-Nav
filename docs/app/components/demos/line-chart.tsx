'use client'

import React from 'react'
import { LineChart } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map((label, i) => ({ label, value: [820, 860, 910, 880, 960, 1010][i] }))
const W = ({ children, w = 280 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>

export const lineChartDemos: ComponentDemos = {
  guide: [{
    do: <W><LineChart data={WEEKS} height={160} /></W>,
    dont: <W><LineChart data={[{ label: 'RIN', value: 1240 }, { label: 'DAL', value: 980 }, { label: 'ATL', value: 760 }, { label: 'HOU', value: 1100 }]} height={160} /></W>,
  }],
  a11y: [{
    do: <W><p className="mb-1 text-sm">Up 23% in six weeks.</p><LineChart data={WEEKS} height={140} lineColor="var(--chart-2)" areaColor="var(--chart-2)" /></W>,
    dont: <W><LineChart data={WEEKS} height={160} lineColor="#bae6fd" areaColor="#bae6fd" /></W>,
  }],
  anatomy: [
    {
      height: 320,
      markers: [
        { target: '[data-anatomy] svg path[stroke-width="2"]', side: 'top' },
        { target: '[data-anatomy] svg circle:last-of-type', side: 'right' },
        { target: '[data-anatomy] svg path[fill^="url"]', side: 'bottom' },
        { target: '[data-anatomy] svg text[text-anchor=middle]', side: 'bottom' },
      ],
      view: <div data-anatomy style={{ width: 400 }}><LineChart data={WEEKS} height={260} /></div>,
    },
  ],
  preview: <W w={160}><LineChart data={WEEKS} height={90} showYAxisLabels={false} showXAxisLabels={false} /></W>,
}
