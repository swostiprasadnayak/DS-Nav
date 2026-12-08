'use client'

import React from 'react'
import {
  ChartBar,
  ChartColor,
  ChartLegend,
  ChartLegendShape,
  ChartLine,
  ChartLineDot,
  ChartReferenceLabelPosition,
  type ChartTooltipEntry,
} from '@navanta-ai/design-system/charts'
import { usageCode, withCode, type UsageOptions } from '@/lib/usage-code'

/**
 * Portal chart kinds the Recharts pages did not show yet. Each element is both the live
 * demo and the source of its usage code.
 */

const CHARTS = '@navanta-ai/design-system/charts'
const GREEN = '#24a148'
const components = { ChartBar, ChartLegend, ChartLine }
const refs = {
  'ChartColor.Iris': ChartColor.Iris,
  'ChartColor.Blue': ChartColor.Blue,
  'ChartColor.Orange': ChartColor.Orange,
  'ChartColor.Reference': ChartColor.Reference,
  'ChartColor.AxisLine': ChartColor.AxisLine,
  'ChartColor.Cursor': ChartColor.Cursor,
  'ChartLineDot.None': ChartLineDot.None,
  'ChartLegendShape.Line': ChartLegendShape.Line,
  'ChartReferenceLabelPosition.InsideTopRight': ChartReferenceLabelPosition.InsideTopRight,
}
const options = (names: string[]): UsageOptions => ({ imports: { [CHARTS]: names }, refs, components })
const percent = withCode((value: number) => `${value}%`, '(value) => `${value}%`')

/* Vs last period: this week solid, last week dashed grey (LPS pricing · Overview). */
const marginDays = [
  { day: 'Mon', thisWeek: 31.1, lastWeek: 32.4 },
  { day: 'Tue', thisWeek: 30.6, lastWeek: 31.5 },
  { day: 'Wed', thisWeek: 30.8, lastWeek: 32.1 },
  { day: 'Thu', thisWeek: 30.6, lastWeek: 32.4 },
  { day: 'Fri', thisWeek: 31.1, lastWeek: 31.9 },
]
type MarginDay = (typeof marginDays)[number]
const vsLastPeriod = (
  <>
    <ChartLegend
      items={[
        { key: 'thisWeek', label: 'This week', fill: ChartColor.Iris, shape: ChartLegendShape.Line },
        { key: 'lastWeek', label: 'Last week', fill: ChartColor.Reference, shape: ChartLegendShape.Line },
      ]}
    />
    <ChartLine
      title="Margin this week against last week"
      data={marginDays}
      categoryKey="day"
      height={240}
      series={[
        { dataKey: 'thisWeek', name: 'This week', color: ChartColor.Iris },
        { dataKey: 'lastWeek', name: 'Last week', color: ChartColor.Reference, dashPattern: '6 4', dot: ChartLineDot.None },
      ]}
      valueAxis={{ domain: [30, 33], ticks: [30, 31, 32, 33], tickFormatter: percent, width: 44 }}
      tooltip={{ formatEntry: withCode((entry: ChartTooltipEntry<MarginDay>) => `${entry.name} ${entry.value}%`, '(entry) => `${entry.name} ${entry.value}%`') }}
    />
  </>
)

/* Actual → scenario: actual as an area, then baseline and scenario in a grey future zone, with "Buy by" (Allison · Scenario Analysis). */
const priceQuarters = [
  { quarter: 'Jan 25', actual: 0 },
  { quarter: 'Apr 25', actual: 0.6 },
  { quarter: 'Jul 25', actual: 1.3 },
  { quarter: 'Oct 25', actual: 1.9 },
  { quarter: 'Jan 26', actual: 2.4 },
  { quarter: 'Apr 26', actual: 2.8 },
  { quarter: 'Jul 26', actual: 3.3, baseline: 3.3, scenario: 3.3 },
  { quarter: 'Oct 26', baseline: 3.5, scenario: 3.8 },
  { quarter: 'Jan 27', baseline: 3.7, scenario: 4.3 },
  { quarter: 'Apr 27', baseline: 3.9, scenario: 4.7 },
]
type PriceQuarter = (typeof priceQuarters)[number]
const actualToScenario = (
  <>
    <ChartLegend
      items={[
        { key: 'actual', label: 'Actual', fill: ChartColor.Blue, shape: ChartLegendShape.Line },
        { key: 'baseline', label: 'Baseline', fill: ChartColor.Reference, shape: ChartLegendShape.Line },
        { key: 'scenario', label: 'Scenario', fill: ChartColor.Orange, shape: ChartLegendShape.Line },
      ]}
    />
    <ChartLine
      title="Price forecast, scenario against baseline"
      data={priceQuarters}
      categoryKey="quarter"
      height={260}
      series={[
        { dataKey: 'actual', name: 'Actual', color: ChartColor.Blue, area: true, dot: ChartLineDot.None },
        { dataKey: 'baseline', name: 'Baseline', color: ChartColor.Reference, dashPattern: '6 4', dot: ChartLineDot.None },
        { dataKey: 'scenario', name: 'Scenario', color: ChartColor.Orange, dot: ChartLineDot.None },
      ]}
      valueAxis={{
        domain: [0, 4.8],
        ticks: [0, 1.2, 2.4, 3.6, 4.8],
        tickFormatter: withCode((value: number) => `+${value.toFixed(1)}%`, '(value) => `+${value.toFixed(1)}%`'),
        width: 48,
      }}
      referenceAreas={[{ fromCategory: 'Jul 26', toCategory: 'Apr 27', fill: ChartColor.Cursor }]}
      referenceLines={[
        {
          category: 'Oct 26',
          color: GREEN,
          dashPattern: '3 3',
          label: { text: 'Buy by Oct 26', position: ChartReferenceLabelPosition.InsideTopRight, color: GREEN },
        },
      ]}
      tooltip={{
        formatEntry: withCode((entry: ChartTooltipEntry<PriceQuarter>) => `${entry.name} +${entry.value}%`, '(entry) => `${entry.name} +${entry.value}%`'),
        isEntryShown: withCode((entry: ChartTooltipEntry<PriceQuarter>) => entry.value != null, '(entry) => entry.value != null'),
      }}
    />
  </>
)

/* Below zero: bars hang down from zero, value at each bar's end (LPS pricing · Overview). */
const marginChange = [
  { day: 'Mon', change: -1.8 },
  { day: 'Tue', change: -1.5 },
  { day: 'Wed', change: -2.1 },
  { day: 'Thu', change: -2.8 },
  { day: 'Fri', change: -1.1 },
]
type MarginChange = (typeof marginChange)[number]
const belowZero = (
  <ChartBar
    title="Margin change by day"
    data={marginChange}
    categoryKey="day"
    height={240}
    series={[{ dataKey: 'change', name: 'Margin change', fill: ChartColor.Iris, valueLabel: { format: percent } }]}
    valueAxis={{ domain: [-3, 0], ticks: [-3, -2, -1, 0], tickFormatter: percent, width: 44 }}
    referenceLines={[{ value: 0, color: ChartColor.AxisLine }]}
    tooltip={{ formatEntry: withCode((entry: ChartTooltipEntry<MarginChange>) => `${entry.name} ${entry.value}%`, '(entry) => `${entry.name} ${entry.value}%`') }}
  />
)

/* Waterfall: each step floats from where the last ended; Net runs from zero (W&B · Floor Plan › Cash flow). */
const cashSteps = [
  { step: 'AR in', range: [0, 292], change: 292, color: GREEN },
  { step: 'Vendor', range: [-344, 292], change: -636, color: '#ffa4a9' },
  { step: 'BMO', range: [-626, -344], change: -282, color: '#fa4d56' },
  { step: 'Curtail', range: [-630, -626], change: -4, color: '#fa4d56' },
  { step: 'Net', range: [-630, 0], change: -630, color: '#da1e28' },
]
type CashStep = (typeof cashSteps)[number]
const money = withCode(
  (value: number) => (value === 0 ? '$0' : `${value < 0 ? '−' : '+'}$${Math.abs(value)}K`),
  "(value) => (value === 0 ? '$0' : `${value < 0 ? '−' : '+'}$${Math.abs(value)}K`)"
)
const waterfall = (
  <ChartBar
    title="Cash flow from AR in to net"
    data={cashSteps}
    categoryKey="step"
    height={260}
    margin={{ top: 20 }}
    series={[
      {
        dataKey: 'range',
        name: 'Cash flow',
        fill: '#fa4d56',
        pointFill: withCode((row: CashStep) => row.color, '(row) => row.color'),
        maxBarSize: 72,
        valueLabel: { dataKey: 'change', format: money },
      },
    ]}
    valueAxis={{ domain: [-900, 300], ticks: [-900, -600, -300, 0, 300], tickFormatter: money, width: 56 }}
    referenceLines={[{ value: 0, color: ChartColor.AxisLine }]}
    tooltip={{
      formatEntry: withCode(
        (entry: ChartTooltipEntry<CashStep>) => `${entry.row.step} ${entry.row.change}K`,
        '(entry) => `${entry.row.step} ${entry.row.change}K`'
      ),
    }}
  />
)

export const VsLastPeriodChart = () => vsLastPeriod
export const ActualToScenarioChart = () => actualToScenario
export const BelowZeroChart = () => belowZero
export const WaterfallChart = () => waterfall

export const CHART_KIND_USAGE = {
  vsLastPeriod: usageCode(
    vsLastPeriod,
    { data: marginDays },
    options(['ChartColor', 'ChartLegend', 'ChartLegendShape', 'ChartLine', 'ChartLineDot'])
  ),
  actualToScenario: usageCode(
    actualToScenario,
    { data: priceQuarters },
    options(['ChartColor', 'ChartLegend', 'ChartLegendShape', 'ChartLine', 'ChartLineDot', 'ChartReferenceLabelPosition'])
  ),
  belowZero: usageCode(belowZero, { data: marginChange }, options(['ChartBar', 'ChartColor'])),
  waterfall: usageCode(waterfall, { data: cashSteps }, options(['ChartBar', 'ChartColor'])),
}
