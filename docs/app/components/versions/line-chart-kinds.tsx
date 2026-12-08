'use client'

import React from 'react'
import { LineChart } from '@navanta-ai/design-system'
import { usageCode, withCode } from '@/lib/usage-code'

/**
 * The line chart kinds found in the portals, built from the real LineChart.
 * Each element is both the live demo and the source of its usage code.
 */

const PURPLE = '#6d3fc0'
const ORANGE = '#e8743b'
const GREY = '#8d8d8d'
const percent = withCode((v: number) => `${v}%`, '(v) => `${v}%`')

/* Forecast window: actual + forecast demand bars, projected inventory, level lines, "Now". */
const forecastData = [
  { label: '17 Jun', actual: 2 },
  { label: '24 Jun', actual: 1 },
  { label: '1 Jul', actual: 3 },
  { label: '8 Jul', actual: 2 },
  { label: '15 Jul', actual: 1 },
  { label: '22 Jul', actual: 2 },
  { label: '29 Jul', actual: 3 },
  { label: '5 Aug', actual: 2, inventory: 4 },
  { label: '12 Aug', forecast: 2, inventory: 4 },
  { label: '19 Aug', forecast: 2, inventory: 11 },
  { label: '26 Aug', forecast: 2, inventory: 11 },
  { label: '2 Sep', forecast: 2, inventory: 10 },
  { label: '9 Sep', forecast: 2, inventory: 10 },
  { label: '16 Sep', forecast: 2, inventory: 9 },
]
const forecastWindow = (
  <LineChart
    data={forecastData}
    height={280}
    smooth={false}
    yTicks={[0, 5, 10, 15]}
    series={[
      { dataKey: 'actual', name: 'Actual demand', kind: 'bar', color: PURPLE },
      { dataKey: 'forecast', name: 'Forecast demand', kind: 'bar', color: '#c9b6f2' },
      { dataKey: 'inventory', name: 'Projected inventory', color: ORANGE },
    ]}
    referenceLines={[
      { value: 12, label: 'Order-up-to', color: '#8a5cf6', showValueInAxisGutter: true, labelInLegend: true },
      { value: 6, label: 'ROP', color: '#da1e28', showValueInAxisGutter: true, labelInLegend: true },
      { value: 3, label: 'Safety stock', color: '#f59e0b', showValueInAxisGutter: true, labelInLegend: true },
    ]}
    forecast={{ from: '12 Aug', label: 'Now · 12 Aug' }}
    showLegend
  />
)

/* Target + baseline: one line against two named level lines. */
const accuracyData = [
  { label: 'P1', value: 42.1 },
  { label: 'P2', value: 42.4 },
  { label: 'P3', value: 42.8 },
  { label: 'P4', value: 43.1 },
  { label: 'P5', value: 43.5 },
  { label: 'P6', value: 43.9 },
  { label: 'P7', value: 44.2 },
  { label: 'P8', value: 44.6 },
  { label: 'P9', value: 55.2 },
]
const targetBaseline = (
  <LineChart
    data={accuracyData}
    height={240}
    lineColor={PURPLE}
    showArea={false}
    yTicks={[30, 40, 50, 60, 70]}
    referenceLines={[
      { value: 60, label: 'Target', color: '#8a5cf6' },
      { value: 47, label: 'Baseline', color: GREY },
    ]}
    formatValue={percent}
  />
)

/* Vs last period: this period solid, the one before dashed grey. */
const marginData = [
  { label: 'Mon', sublabel: 'Jul 20', thisWeek: 31.1, lastWeek: 32.4 },
  { label: 'Tue', sublabel: 'Jul 21', thisWeek: 30.6, lastWeek: 31.5 },
  { label: 'Wed', sublabel: 'Jul 22', thisWeek: 30.8, lastWeek: 32.1 },
  { label: 'Thu', sublabel: 'Jul 23', thisWeek: 30.6, lastWeek: 32.4 },
  { label: 'Fri', sublabel: 'Jul 24', thisWeek: 31.1, lastWeek: 31.9 },
]
const vsLastPeriod = (
  <LineChart
    data={marginData}
    height={240}
    smooth={false}
    yTicks={[30, 31, 32, 33]}
    series={[
      { dataKey: 'thisWeek', name: 'This week', color: PURPLE, dot: 'filled' },
      { dataKey: 'lastWeek', name: 'Last week', color: GREY, dashed: true, dot: 'none' },
    ]}
    formatValue={percent}
    showLegend
  />
)

/* Actual → scenario: actual as an area, then baseline and scenario in a grey future zone. */
const priceData = [
  { label: 'Jan 25', actual: 0 },
  { label: 'Apr 25', actual: 0.6 },
  { label: 'Jul 25', actual: 1.3 },
  { label: 'Oct 25', actual: 1.9 },
  { label: 'Jan 26', actual: 2.4 },
  { label: 'Apr 26', actual: 2.8 },
  { label: 'Jul 26', actual: 3.3, baseline: 3.3, scenario: 3.3 },
  { label: 'Oct 26', baseline: 3.5, scenario: 3.8 },
  { label: 'Jan 27', baseline: 3.7, scenario: 4.3 },
  { label: 'Apr 27', baseline: 3.9, scenario: 4.7 },
]
const actualToScenario = (
  <LineChart
    data={priceData}
    height={260}
    smooth={false}
    yTicks={[0, 1.2, 2.4, 3.6, 4.8]}
    series={[
      { dataKey: 'actual', name: 'Actual', color: '#2f5bea', area: true, dot: 'none' },
      { dataKey: 'baseline', name: 'Baseline', color: GREY, dashed: true, dot: 'none' },
      { dataKey: 'scenario', name: 'Scenario', color: ORANGE, dot: 'none' },
    ]}
    forecast={{ from: 'Jul 26', label: null, color: GREY }}
    markers={[{ at: 'Oct 26', label: 'Buy by Oct 26', color: '#24a148' }]}
    formatValue={withCode((v: number) => `+${v.toFixed(1)}%`, '(v) => `+${v.toFixed(1)}%`')}
    showLegend
  />
)

export const ForecastWindowLine = () => forecastWindow
export const TargetLine = () => targetBaseline
export const VsLastPeriodLine = () => vsLastPeriod
export const ScenarioLine = () => actualToScenario

export const LINE_CHART_USAGE = {
  forecastWindow: usageCode(forecastWindow, { data: forecastData }),
  targetBaseline: usageCode(targetBaseline, { data: accuracyData }),
  vsLastPeriod: usageCode(vsLastPeriod, { data: marginData }),
  actualToScenario: usageCode(actualToScenario, { data: priceData }),
}
