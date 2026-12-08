'use client'

import React from 'react'
import {
  ChartBar,
  ChartColor,
  ChartComposed,
  ChartLegend,
  ChartLegendShape,
  ChartLine,
  ChartLineCurve,
  ChartLineDot,
  ChartPattern,
  ChartReferenceCaption,
  ChartReferenceCaptionAlign,
  ChartReferenceLabelPosition,
  ChartReferencePill,
  ChartSeriesKind,
  ChartTooltipCard,
  ChartTooltipVariant,
  ChartTwoLineTick,
  type ChartTickProps,
  type ChartTooltipContext,
  type ChartTooltipEntry,
  type ChartViewBox,
} from '@navanta-ai/design-system/charts'
import { StackedBarChart } from '@navanta-ai/design-system'
import { usageCode, withCode, type UsageOptions } from '@/lib/usage-code'

/**
 * Chart kinds from the portals, shown as Versions. Each element is both the live demo and
 * the source of its usage code.
 */

const CHARTS = '@navanta-ai/design-system/charts'
const GREEN = '#24a148'
const components = { ChartBar, ChartComposed, ChartLegend, ChartLine, StackedBarChart }
const refs = {
  'ChartColor.Iris': ChartColor.Iris,
  'ChartColor.IrisDark': ChartColor.IrisDark,
  'ChartColor.IrisMedium': ChartColor.IrisMedium,
  'ChartColor.IrisLight': ChartColor.IrisLight,
  'ChartColor.IrisWash': ChartColor.IrisWash,
  'ChartColor.Red': ChartColor.Red,
  'ChartColor.Amber': ChartColor.Amber,
  'ChartColor.Blue': ChartColor.Blue,
  'ChartColor.BlueLight': ChartColor.BlueLight,
  'ChartColor.Orange': ChartColor.Orange,
  'ChartColor.Reference': ChartColor.Reference,
  'ChartColor.AxisLine': ChartColor.AxisLine,
  'ChartColor.Cursor': ChartColor.Cursor,
  'ChartLineDot.None': ChartLineDot.None,
  'ChartLineDot.Hollow': ChartLineDot.Hollow,
  'ChartLineCurve.Monotone': ChartLineCurve.Monotone,
  'ChartLegendShape.Line': ChartLegendShape.Line,
  'ChartLegendShape.Square': ChartLegendShape.Square,
  'ChartReferenceLabelPosition.InsideTopLeft': ChartReferenceLabelPosition.InsideTopLeft,
  'ChartReferenceLabelPosition.InsideTopRight': ChartReferenceLabelPosition.InsideTopRight,
  'ChartReferenceLabelPosition.InsideBottomRight': ChartReferenceLabelPosition.InsideBottomRight,
  'ChartPattern.DiagonalHatch': ChartPattern.DiagonalHatch,
  'ChartTooltipVariant.Dark': ChartTooltipVariant.Dark,
}
/* 'line' is both a series kind and a legend shape, so series kinds print only under `kind`. */
const keyRefs = { kind: { 'ChartSeriesKind.Bar': ChartSeriesKind.Bar, 'ChartSeriesKind.Line': ChartSeriesKind.Line } }
const options = (names: string[]): UsageOptions => ({ imports: { [CHARTS]: names }, refs, keyRefs, components })
const percent = withCode((value: number) => `${value}%`, '(value) => `${value}%`')

/* Target line: one line against a dashed target (store planner · pilot executive dashboard). */
const availabilityWeeks = [
  { weekLabel: 'W1', onShelfAvailability: 91.2 },
  { weekLabel: 'W2', onShelfAvailability: 92.8 },
  { weekLabel: 'W3', onShelfAvailability: 94.1 },
  { weekLabel: 'W4', onShelfAvailability: 95.6 },
  { weekLabel: 'W5', onShelfAvailability: 96.4 },
  { weekLabel: 'W6', onShelfAvailability: 97.5 },
]
type AvailabilityWeek = (typeof availabilityWeeks)[number]
const targetLine = (
  <>
    <ChartLegend
      items={[
        { key: 'availability', label: 'On-shelf availability', fill: ChartColor.Blue },
        { key: 'target', label: 'Target OSA 97%', fill: ChartColor.Reference, shape: ChartLegendShape.Square },
      ]}
    />
    <ChartLine
      title="On-shelf availability against the 97% target"
      data={availabilityWeeks}
      categoryKey="weekLabel"
      height={240}
      margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
      series={[
        { dataKey: 'onShelfAvailability', name: 'On-shelf availability', color: ChartColor.Blue, curve: ChartLineCurve.Monotone },
      ]}
      valueAxis={{ domain: [85, 100], ticks: [85, 90, 95, 100], tickFormatter: percent, width: 44 }}
      tooltip={{ formatEntry: withCode((entry: ChartTooltipEntry<AvailabilityWeek>) => `${entry.name} ${entry.value}%`, '(entry) => `${entry.name} ${entry.value}%`') }}
      referenceLines={[{ value: 97, label: { text: 'Target OSA 97%', position: ChartReferenceLabelPosition.InsideTopLeft } }]}
    />
  </>
)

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

/* Bars and a line: demand bars, projected stock as a line, thresholds, regions and a "now" pill (store planner · inventory trajectory). */
const ACTUAL_DEMAND = [168, 181, 159, 174, 190, 166, 172, 185, 161, 177, 183, 170]
const FORECAST_DEMAND = [175, 179, 172, 181, 176, 174, 180, 178]
const PROJECTED_STOCK = [512, 337, 158, 0, 640, 466, 286, 106, 0]
const trajectoryWeeks = [
  '8 Aug', '15 Aug', '22 Aug', '29 Aug', '5 Sep', '12 Sep', '19 Sep', '26 Sep', '3 Oct', '10 Oct',
  '17 Oct', '24 Oct', '31 Oct', '7 Nov', '14 Nov', '21 Nov', '28 Nov', '5 Dec', '12 Dec', '19 Dec',
].map((weekLabel, index) => {
  const forecastIndex = index - ACTUAL_DEMAND.length
  const projectedIndex = index - (ACTUAL_DEMAND.length - 1)
  return {
    weekLabel,
    actual: forecastIndex < 0 ? ACTUAL_DEMAND[index] : null,
    forecast: forecastIndex >= 0 ? FORECAST_DEMAND[forecastIndex] : null,
    projected: projectedIndex >= 0 ? PROJECTED_STOCK[projectedIndex] : null,
  }
})
type TrajectoryWeek = (typeof trajectoryWeeks)[number]
const barsAndLine = (
  <>
    <ChartLegend
      items={[
        { key: 'actual', label: 'Actual demand', fill: ChartColor.IrisDark },
        { key: 'forecast', label: 'Forecast demand', fill: ChartColor.IrisLight },
        { key: 'projected', label: 'Projected inventory', fill: ChartColor.Orange, shape: ChartLegendShape.Line },
        { key: 'orderUpTo', label: 'Order-Up-To', fill: ChartColor.IrisMedium, shape: ChartLegendShape.Line },
        { key: 'reorderPoint', label: 'ROP', fill: ChartColor.Red, shape: ChartLegendShape.Line },
        { key: 'safetyStock', label: 'Safety Stock', fill: ChartColor.Amber, shape: ChartLegendShape.Line },
      ]}
      swatchSize={12}
      itemGap={16}
      justify="flex-end"
    />
    <ChartComposed
      title="Demand, forecast and projected inventory"
      description="Projected inventory falls to zero by 14 Nov, recovers to the order-up-to level when the order lands, and runs out again by 19 Dec."
      data={trajectoryWeeks}
      categoryKey="weekLabel"
      height={320}
      margin={{ top: 44, right: 4, bottom: 4, left: 4 }}
      series={[
        { kind: ChartSeriesKind.Bar, dataKey: 'actual', name: 'Actual demand', fill: ChartColor.IrisDark, stackId: 'demand', barSize: 12 },
        { kind: ChartSeriesKind.Bar, dataKey: 'forecast', name: 'Forecast demand', fill: ChartColor.IrisLight, stackId: 'demand', barSize: 12 },
        { kind: ChartSeriesKind.Line, dataKey: 'projected', name: 'Projected inventory', color: ChartColor.Orange, dot: ChartLineDot.Hollow, activeDotRadius: 4 },
      ]}
      categoryAxis={{ interval: 1, tickFontSize: 12, tickMargin: 8 }}
      valueAxis={{ domain: [0, 700], ticks: [0, 50, 100, 200, 250, 300, 350, 400, 450, 600, 700], width: 36, tickFontSize: 12 }}
      referenceAreas={[
        {
          fromCategory: '31 Oct',
          toCategory: '19 Dec',
          fill: ChartColor.IrisWash,
          fillOpacity: 0.6,
          extendsDomain: true,
          renderLabel: withCode(
            (viewBox: ChartViewBox) => <ChartReferenceCaption viewBox={viewBox} text="Forecast (8 wk)" align={ChartReferenceCaptionAlign.Middle} />,
            '(viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Forecast (8 wk)" align={ChartReferenceCaptionAlign.Middle} />'
          ),
        },
        {
          fromCategory: '8 Aug',
          toCategory: '24 Oct',
          renderLabel: withCode(
            (viewBox: ChartViewBox) => <ChartReferenceCaption viewBox={viewBox} text="Actuals (12 wk)" />,
            '(viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Actuals (12 wk)" />'
          ),
        },
      ]}
      referenceLines={[
        { value: 640, color: ChartColor.IrisMedium, showValueInAxisGutter: true },
        { value: 525, color: ChartColor.Red, showValueInAxisGutter: true },
        { value: 163, color: ChartColor.Amber, showValueInAxisGutter: true },
        {
          category: '31 Oct',
          color: ChartColor.AxisLine,
          renderLabel: withCode(
            (viewBox: ChartViewBox) => <ChartReferencePill viewBox={viewBox} text="Now · 31 Oct" />,
            '(viewBox) => <ChartReferencePill viewBox={viewBox} text="Now · 31 Oct" />'
          ),
        },
      ]}
      tooltip={{
        variant: ChartTooltipVariant.Dark,
        formatTitle: withCode(({ category }: ChartTooltipContext<TrajectoryWeek>) => `Wk of ${category}`, '({ category }) => `Wk of ${category}`'),
        formatEntry: withCode((entry: ChartTooltipEntry<TrajectoryWeek>) => `${entry.name}: ${entry.value}`, '(entry) => `${entry.name}: ${entry.value}`'),
        isEntryShown: withCode(
          (entry: ChartTooltipEntry<TrajectoryWeek>) => entry.value != null && entry.value !== 0,
          '(entry) => entry.value != null && entry.value !== 0'
        ),
      }}
    />
  </>
)

/* Picked-out weeks: the last four weeks in full colour, the rest light (store planner · lost sales). */
const unmetWeeks = [
  [31, 12.4], [32, 9.8], [33, 14.1], [34, 11.0], [35, 8.6], [36, 10.3], [37, 13.7],
  [38, 9.1], [39, 7.4], [40, 15.2], [41, 18.9], [42, 16.4], [43, 21.3],
].map(([week, unmetUnits], index, weeks) => ({
  weekLabel: `Wk ${week}`,
  unmetUnits,
  isLastFourWeeks: index >= weeks.length - 4,
  tooltipText: `${unmetUnits.toFixed(1)} units unmet`,
}))
type UnmetWeek = (typeof unmetWeeks)[number]
const oneDecimal = withCode((value: number) => value.toFixed(1), '(value) => value.toFixed(1)')
const pickedWeeks = (
  <>
    <ChartBar
      title="Unmet demand by week, in units"
      data={unmetWeeks}
      categoryKey="weekLabel"
      height={220}
      series={[
        {
          dataKey: 'unmetUnits',
          name: 'Unmet units',
          fill: ChartColor.BlueLight,
          pointFill: withCode(
            (week: UnmetWeek) => (week.isLastFourWeeks ? ChartColor.Blue : undefined),
            '(week) => (week.isLastFourWeeks ? ChartColor.Blue : undefined)'
          ),
        },
      ]}
      categoryAxis={{ interval: 0 }}
      valueAxis={{ width: 36, tickFormatter: oneDecimal }}
      tooltip={{ formatEntry: withCode((entry: ChartTooltipEntry<UnmetWeek>) => entry.row.tooltipText, '(entry) => entry.row.tooltipText') }}
    />
    <ChartLegend
      itemGap={18}
      items={[
        { key: 'recent', label: 'Last 4 weeks · Wk 40–Wk 43', fill: ChartColor.Blue },
        { key: 'earlier', label: 'Earlier weeks · Wk 31–Wk 39', fill: ChartColor.BlueLight },
      ]}
    />
  </>
)

/* Value labels: the figure above each bar, no tooltip (store planner · store system policy). */
const rankFactors = [
  { rank: 'A', depthFactor: 1.6 },
  { rank: 'B', depthFactor: 1.3 },
  { rank: 'C', depthFactor: 1.0 },
  { rank: 'D', depthFactor: 0.8 },
  { rank: 'E', depthFactor: 0.6 },
]
const valueLabels = (
  <ChartBar
    title="Rank factors today (women's)"
    data={rankFactors}
    categoryKey="rank"
    height={170}
    margin={{ top: 16, right: 8, bottom: 0, left: -18 }}
    series={[
      { dataKey: 'depthFactor', name: 'Depth factor', fill: ChartColor.Blue, radius: 4, maxBarSize: null, valueLabel: { format: oneDecimal } },
    ]}
    categoryAxis={{ tickFontSize: 12, showAxisLine: false }}
    valueAxis={{ tickFontSize: 12 }}
    tooltip={false}
  />
)

/* Paired + hatched: two series per class, the second hatched, over a two-line tick (store planner · pilot ABC mix). */
const classShares = [
  { abcClass: 'A', inventoryShare: 71.4, turnoverShare: 79.6, positions: 412 },
  { abcClass: 'B', inventoryShare: 19.2, turnoverShare: 15.1, positions: 655 },
  { abcClass: 'C', inventoryShare: 9.4, turnoverShare: 5.3, positions: 1290 },
]
const classBand = { A: 'Top 80%', B: 'Next 15%', C: 'Tail 5%' }
type ClassShare = (typeof classShares)[number]
const hatched = { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight }
const pairedHatched = (
  <>
    <ChartLegend
      items={[
        { key: 'inventory', label: 'Share of inventory $', fill: ChartColor.Iris },
        { key: 'turnover', label: 'Share of turnover', fill: hatched },
      ]}
    />
    <ChartBar
      title="Inventory against turnover, by class"
      description="Class A holds 71.4% of inventory against 79.6% of turnover; class C holds 9.4% against 5.3%."
      data={classShares}
      categoryKey="abcClass"
      height={232}
      margin={{ top: 18, right: 8, left: -18, bottom: 0 }}
      barGap={4}
      isAnimated
      series={[
        { dataKey: 'inventoryShare', name: 'Inventory $', fill: ChartColor.Iris, radius: 3, maxBarSize: 44, valueLabel: { format: percent } },
        { dataKey: 'turnoverShare', name: 'Turnover', fill: hatched, radius: 3, maxBarSize: 44, valueLabel: { format: percent } },
      ]}
      categoryAxis={{
        interval: 0,
        height: 40,
        renderTick: withCode(
          (tick: ChartTickProps) => (
            <ChartTwoLineTick {...tick} primaryLabel={tick.value} secondaryLabel={classBand[tick.value as keyof typeof classBand]} />
          ),
          '(tick) => (\n  <ChartTwoLineTick {...tick} primaryLabel={tick.value} secondaryLabel={classBand[tick.value as keyof typeof classBand]} />\n)'
        ),
      }}
      valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: percent }}
      tooltip={{
        renderContent: withCode(
          ({ row }: ChartTooltipContext<ClassShare>) => (
            <ChartTooltipCard>
              <span style={{ fontWeight: 600, color: ChartColor.TextStrong }}>{`Class ${row.abcClass}`}</span>
              <span style={{ color: ChartColor.AxisText }}>{`${row.positions} positions`}</span>
              <span style={{ color: ChartColor.TextStrong }}>
                {`Inventory ${row.inventoryShare.toFixed(1)}% · turnover ${row.turnoverShare.toFixed(1)}%`}
              </span>
            </ChartTooltipCard>
          ),
          `({ row }) => (
  <ChartTooltipCard>
    <span style={{ fontWeight: 600, color: ChartColor.TextStrong }}>{\`Class \${row.abcClass}\`}</span>
    <span style={{ color: ChartColor.AxisText }}>{\`\${row.positions} positions\`}</span>
    <span style={{ color: ChartColor.TextStrong }}>
      {\`Inventory \${row.inventoryShare.toFixed(1)}% · turnover \${row.turnoverShare.toFixed(1)}%\`}
    </span>
  </ChartTooltipCard>
)`
        ),
      }}
    />
  </>
)

/* Goal line: one series against a labelled target (store planner · pilot planner effort). */
const overrideWeeks = [
  { weekLabel: 'W1', overrideRate: 46 },
  { weekLabel: 'W2', overrideRate: 38 },
  { weekLabel: 'W3', overrideRate: 31 },
  { weekLabel: 'W4', overrideRate: 27 },
  { weekLabel: 'W5', overrideRate: 22 },
  { weekLabel: 'W6', overrideRate: 19 },
]
type OverrideWeek = (typeof overrideWeeks)[number]
const goalLine = (
  <ChartBar
    title="Order override rate by week"
    data={overrideWeeks}
    categoryKey="weekLabel"
    height={190}
    margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
    series={[{ dataKey: 'overrideRate', name: 'Override rate', fill: ChartColor.Blue, maxBarSize: 48 }]}
    valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: percent, width: 44 }}
    tooltip={{ formatEntry: withCode((entry: ChartTooltipEntry<OverrideWeek>) => `${entry.name} ${entry.value}%`, '(entry) => `${entry.name} ${entry.value}%`') }}
    referenceLines={[{ value: 25, label: { text: 'Goal under 25%', position: ChartReferenceLabelPosition.InsideBottomRight } }]}
  />
)

/* Stacked: parts of each bar, with totals (the SVG StackedBarChart from the main entry). */
const claims = [
  {
    label: 'Claims Requested',
    segments: [
      { label: 'Damage', value: 3, color: 'var(--chart-1)' },
      { label: 'Warranty', value: 4, color: 'var(--chart-2)' },
      { label: 'Missing Items', value: 6, color: 'var(--chart-3)' },
    ],
  },
  {
    label: 'Claims Approved',
    segments: [
      { label: 'Damage', value: 2, color: 'var(--chart-1)' },
      { label: 'Warranty', value: 3, color: 'var(--chart-2)' },
      { label: 'Missing Items', value: 4, color: 'var(--chart-3)' },
    ],
  },
  {
    label: 'Claims Closed',
    segments: [
      { label: 'Damage', value: 1, color: 'var(--chart-1)' },
      { label: 'Warranty', value: 2, color: 'var(--chart-2)' },
      { label: 'Missing Items', value: 3, color: 'var(--chart-3)' },
    ],
  },
]
const stacked = <StackedBarChart data={claims} showLegend showTotals />

export const PickedWeeksChart = () => pickedWeeks
export const ValueLabelsChart = () => valueLabels
export const PairedHatchedChart = () => pairedHatched
export const GoalLineChart = () => goalLine
export const StackedChart = () => <div className="w-full max-w-3xl">{stacked}</div>
export const TargetLineChart = () => targetLine
export const BarsAndLineChart = () => barsAndLine
export const VsLastPeriodChart = () => vsLastPeriod
export const ActualToScenarioChart = () => actualToScenario
export const BelowZeroChart = () => belowZero
export const WaterfallChart = () => waterfall

export const CHART_KIND_USAGE = {
  pickedWeeks: usageCode(pickedWeeks, { data: unmetWeeks }, options(['ChartBar', 'ChartColor', 'ChartLegend'])),
  valueLabels: usageCode(valueLabels, { data: rankFactors }, options(['ChartBar', 'ChartColor'])),
  pairedHatched: usageCode(
    pairedHatched,
    { data: classShares, classBand, hatched },
    options(['ChartBar', 'ChartColor', 'ChartLegend', 'ChartPattern', 'ChartTooltipCard', 'ChartTwoLineTick'])
  ),
  goalLine: usageCode(goalLine, { data: overrideWeeks }, options(['ChartBar', 'ChartColor', 'ChartReferenceLabelPosition'])),
  stacked: usageCode(stacked, { data: claims }, { components }),
  targetLine: usageCode(
    targetLine,
    { data: availabilityWeeks },
    options(['ChartColor', 'ChartLegend', 'ChartLegendShape', 'ChartLine', 'ChartLineCurve', 'ChartReferenceLabelPosition'])
  ),
  barsAndLine: usageCode(
    barsAndLine,
    { data: trajectoryWeeks },
    options([
      'ChartColor', 'ChartComposed', 'ChartLegend', 'ChartLegendShape', 'ChartLineDot', 'ChartReferenceCaption',
      'ChartReferenceCaptionAlign', 'ChartReferencePill', 'ChartSeriesKind', 'ChartTooltipVariant',
    ])
  ),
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
