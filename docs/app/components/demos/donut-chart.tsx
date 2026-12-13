'use client'

import React from 'react'
import { ChartColor, ChartDonut, ChartDonutLegendPosition, type ChartDonutSlice } from '@navanta-ai/design-system/charts'
import type { ComponentDemos } from './types'

const CASES: ChartDonutSlice[] = [
  { key: 'done', label: 'Done', value: 18, fill: ChartColor.Blue },
  { key: 'waiting', label: 'Waiting', value: 12, fill: ChartColor.Sky },
  { key: 'returned', label: 'Returned', value: 10, fill: ChartColor.Orange },
]
const MANY_THIN: ChartDonutSlice[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'].map((letter, index) => ({
  key: letter,
  label: `Group ${letter}`,
  value: 12 - index,
}))
const W = ({ children, w = 280 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>

export const donutChartDemos: ComponentDemos = {
  guide: [{
    do: <W><ChartDonut title="Cases by state" centerLabel="cases" slices={CASES} size={120} thickness={14} legendPosition={ChartDonutLegendPosition.Right} /></W>,
    dont: <W><ChartDonut title="Cases by group" slices={MANY_THIN} size={120} thickness={14} showLegend={false} /></W>,
  }],
  a11y: [{
    do: <W><ChartDonut title="Cases by state" centerLabel="cases" slices={CASES} size={120} thickness={14} legendPosition={ChartDonutLegendPosition.Right} /></W>,
    dont: <W><ChartDonut title="Cases by state" centerLabel="cases" slices={CASES} size={120} thickness={14} showLegend={false} /></W>,
  }],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] .ds-chart-donut__ring', side: 'left' },
        { target: '[data-anatomy] .ds-chart-donut__center > span:first-child', side: 'top' },
        { target: '[data-anatomy] .ds-chart-donut__center > span:last-child', side: 'bottom' },
        { target: '[data-anatomy] .ds-chart-donut__legend li:first-child > span:nth-child(2)', side: 'top' },
        { target: '[data-anatomy] .ds-chart-donut__legend li:last-child > span:last-child', side: 'right' },
      ],
      view: (
        <div data-anatomy style={{ width: 380 }}>
          <ChartDonut title="Cases by state" centerLabel="cases" slices={CASES} legendPosition={ChartDonutLegendPosition.Right} />
        </div>
      ),
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><ChartDonut title="Cases by state" centerLabel="cases" slices={CASES} size={120} thickness={14} showLegend={false} /></div>,
}
