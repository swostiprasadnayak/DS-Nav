'use client'

import React from 'react'
import { BarChart } from '@navanta-ai/design-system'
import { usageCode, withCode } from '@/lib/usage-code'

/**
 * The bar chart kinds found in the portals, built from the real BarChart.
 * Each element is both the live demo and the source of its usage code.
 */

const PURPLE = '#6d3fc0'
const percent = withCode((v: number) => `${v}%`, '(v) => `${v}%`')

/* Paired: solid share of inventory next to striped share of sales, per A/B/C class. */
const abcData = [
  { label: 'A', sublabel: 'Top 80%', inventory: 71.9, sales: 82.4 },
  { label: 'B', sublabel: 'Next 15%', inventory: 16.9, sales: 11.3 },
  { label: 'C', sublabel: 'Tail 5%', inventory: 11.2, sales: 6.3 },
]
const paired = (
  <BarChart
    data={abcData}
    height={260}
    series={[
      { dataKey: 'inventory', name: 'Share of inventory $', color: PURPLE },
      { dataKey: 'sales', name: 'Share of sales', color: '#8a5cf6', pattern: 'diagonal-hatch' },
    ]}
    yTicks={[0, 25, 50, 75, 100]}
    maxBarSize={40}
    barRadius={2}
    showValueLabels
    formatValue={percent}
    showLegend
  />
)

/* Below zero: bars hang down from a dashed zero line. */
const changeData = [
  { label: 'Mon', sublabel: 'Jul 20', value: -1.8 },
  { label: 'Tue', sublabel: 'Jul 21', value: -1.5 },
  { label: 'Wed', sublabel: 'Jul 22', value: -2.1 },
  { label: 'Thu', sublabel: 'Jul 23', value: -2.8 },
  { label: 'Fri', sublabel: 'Jul 24', value: -1.1 },
]
const belowZero = (
  <BarChart
    data={changeData}
    height={240}
    color={PURPLE}
    yTicks={[-3, -2, -1, 0]}
    maxBarSize={40}
    barRadius={2}
    showValueLabels
    formatValue={percent}
  />
)

/* Past vs recent: the prior 12 months grey, the last 12 in colour. */
const spendData = [
  { label: 'Aug', value: 1.72, color: '#d4d4d8' },
  { label: 'Sep', value: 1.52, color: '#d4d4d8' },
  { label: 'Oct', value: 1.55, color: '#d4d4d8' },
  { label: 'Nov', value: 1.1, color: '#d4d4d8' },
  { label: 'Dec', value: 1.25, color: '#d4d4d8' },
  { label: 'Jan', value: 1.28, color: '#d4d4d8' },
  { label: 'Feb', value: 1.55, color: '#d4d4d8' },
  { label: 'Mar', value: 1.45, color: '#d4d4d8' },
  { label: 'Apr', value: 1.42, color: '#d4d4d8' },
  { label: 'May', value: 1.47, color: '#d4d4d8' },
  { label: 'Jun', value: 1.65, color: '#d4d4d8' },
  { label: 'Jul', value: 1.83, color: '#d4d4d8' },
  { label: 'Aug', value: 1.85 },
  { label: 'Sep', value: 1.55 },
  { label: 'Oct', value: 1.38 },
  { label: 'Nov', value: 0.95 },
  { label: 'Dec', value: 0.98 },
  { label: 'Jan', value: 1.05 },
  { label: 'Feb', value: 0.93 },
  { label: 'Mar', value: 1.02 },
  { label: 'Apr', value: 0.92 },
  { label: 'May', value: 1.03 },
  { label: 'Jun', value: 1.15 },
  { label: 'Jul', value: 1.04 },
]
const pastVsRecent = (
  <BarChart
    data={spendData}
    height={240}
    color={PURPLE}
    yTicks={[0, 0.5, 1, 1.5, 2]}
    barRadius={2}
    formatValue={withCode((v: number) => `$${v}M`, '(v) => `$${v}M`')}
    showLegend
    legend={[
      { name: 'Prior 12 months', color: '#d4d4d8' },
      { name: 'Last 12 months', color: PURPLE },
    ]}
  />
)

/* Waterfall: each step starts where the last ended; the total runs from zero. */
const cashData = [
  { label: 'AR in', value: 292, color: '#24a148' },
  { label: 'Vendor', value: -636, color: '#ffa4a9' },
  { label: 'BMO', value: -282, color: '#fa4d56' },
  { label: 'Curtail', value: -4, color: '#fa4d56' },
  { label: 'Net', total: true, color: '#da1e28' },
]
const waterfall = (
  <BarChart
    data={cashData}
    height={260}
    waterfall
    yTicks={[-900, -600, -300, 0, 300]}
    maxBarSize={72}
    barRadius={2}
    showValueLabels
    formatValue={withCode(
      (v: number) => (v === 0 ? '$0' : v < 0 ? `−$${-v}K` : `+$${v}K`),
      "(v) => (v === 0 ? '$0' : v < 0 ? `−$${-v}K` : `+$${v}K`)"
    )}
  />
)

export const PairedBars = () => paired
export const NegativeBars = () => belowZero
export const PastVsRecentBars = () => pastVsRecent
export const WaterfallBars = () => waterfall

export const BAR_CHART_USAGE = {
  paired: usageCode(paired, { data: abcData }),
  belowZero: usageCode(belowZero, { data: changeData }),
  pastVsRecent: usageCode(pastVsRecent, { data: spendData }),
  waterfall: usageCode(waterfall, { data: cashData }),
}
