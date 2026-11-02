'use client'

import {
  ChartColor,
  ChartComposed,
  ChartLegend,
  ChartLegendShape,
  ChartLineDot,
  ChartReferenceCaption,
  ChartReferenceCaptionAlign,
  ChartReferencePill,
  ChartSeriesKind,
  ChartTooltipVariant,
  type ChartComposedSeries,
  type ChartReferenceLine,
} from '@navanta-ai/design-system/charts'
import { ChartExample } from './chart-example'

/* ─── Demand bars with projected stock over them (portal: TrajectoryChart) ─── */

type TrajectoryWeek = { weekLabel: string; actual: number | null; forecast: number | null; projected: number | null }

const ACTUAL_DEMAND = [168, 181, 159, 174, 190, 166, 172, 185, 161, 177, 183, 170]
const FORECAST_DEMAND = [175, 179, 172, 181, 176, 174, 180, 178]
const PROJECTED_STOCK = [512, 337, 158, 0, 640, 466, 286, 106, 0]
const WEEK_LABELS = [
  '8 Aug', '15 Aug', '22 Aug', '29 Aug', '5 Sep', '12 Sep', '19 Sep', '26 Sep', '3 Oct', '10 Oct',
  '17 Oct', '24 Oct', '31 Oct', '7 Nov', '14 Nov', '21 Nov', '28 Nov', '5 Dec', '12 Dec', '19 Dec',
]

const TRAJECTORY_WEEKS: TrajectoryWeek[] = WEEK_LABELS.map((weekLabel, index) => {
  const forecastIndex = index - ACTUAL_DEMAND.length
  const projectedIndex = index - (ACTUAL_DEMAND.length - 1)
  return {
    weekLabel,
    actual: forecastIndex < 0 ? ACTUAL_DEMAND[index] : null,
    forecast: forecastIndex >= 0 ? FORECAST_DEMAND[forecastIndex] : null,
    projected: projectedIndex >= 0 ? PROJECTED_STOCK[projectedIndex] : null,
  }
})

const ORDER_UP_TO = 640
const REORDER_POINT = 525
const SAFETY_STOCK = 163
const NOW_LABEL = '31 Oct'

const SERIES: ChartComposedSeries<TrajectoryWeek>[] = [
  { kind: ChartSeriesKind.Bar, dataKey: 'actual', name: 'Actual demand', fill: ChartColor.IrisDark, stackId: 'demand', barSize: 12 },
  { kind: ChartSeriesKind.Bar, dataKey: 'forecast', name: 'Forecast demand', fill: ChartColor.IrisLight, stackId: 'demand', barSize: 12 },
  {
    kind: ChartSeriesKind.Line,
    dataKey: 'projected',
    name: 'Projected inventory',
    color: ChartColor.Orange,
    dot: ChartLineDot.Hollow,
    activeDotRadius: 4,
  },
]

const REFERENCE_LINES: ChartReferenceLine[] = [
  { value: ORDER_UP_TO, color: ChartColor.IrisMedium, showValueInAxisGutter: true },
  { value: REORDER_POINT, color: ChartColor.Red, showValueInAxisGutter: true },
  { value: SAFETY_STOCK, color: ChartColor.Amber, showValueInAxisGutter: true },
  {
    category: NOW_LABEL,
    color: ChartColor.AxisLine,
    renderLabel: (viewBox) => <ChartReferencePill viewBox={viewBox} text={`Now · ${NOW_LABEL}`} />,
  },
]

const LEGEND_ITEMS = [
  { key: 'actual', label: 'Actual demand', fill: ChartColor.IrisDark },
  { key: 'forecast', label: 'Forecast demand', fill: ChartColor.IrisLight },
  { key: 'projected', label: 'Projected inventory', fill: ChartColor.Orange, shape: ChartLegendShape.Line },
  { key: 'orderUpTo', label: 'Order-Up-To', fill: ChartColor.IrisMedium, shape: ChartLegendShape.Line },
  { key: 'reorderPoint', label: 'ROP', fill: ChartColor.Red, shape: ChartLegendShape.Line },
  { key: 'safetyStock', label: 'Safety Stock', fill: ChartColor.Amber, shape: ChartLegendShape.Line },
]

/* Standard ticks every 50, minus those a gutter value would print on top of. */
const VALUE_TICKS = [0, 50, 100, 200, 250, 300, 350, 400, 450, 600, 700]

const TRAJECTORY_CODE = `import {
  ChartColor, ChartComposed, ChartLegend, ChartLegendShape, ChartLineDot, ChartReferenceCaption,
  ChartReferenceCaptionAlign, ChartReferencePill, ChartSeriesKind, ChartTooltipVariant,
} from '@navanta-ai/design-system/charts'

<ChartComposed
  title="Demand, forecast and projected inventory"
  data={weeks}                       // { weekLabel, actual, forecast, projected } — nulls leave gaps
  categoryKey="weekLabel"
  height={320}
  margin={{ top: 44, right: 4, bottom: 4, left: 4 }}
  series={[
    { kind: ChartSeriesKind.Bar, dataKey: 'actual', name: 'Actual demand',
      fill: ChartColor.IrisDark, stackId: 'demand', barSize: 12 },
    { kind: ChartSeriesKind.Bar, dataKey: 'forecast', name: 'Forecast demand',
      fill: ChartColor.IrisLight, stackId: 'demand', barSize: 12 },
    { kind: ChartSeriesKind.Line, dataKey: 'projected', name: 'Projected inventory',
      color: ChartColor.Orange, dot: ChartLineDot.Hollow, activeDotRadius: 4 },
  ]}
  categoryAxis={{ interval: 1, tickFontSize: 12, tickMargin: 8 }}
  valueAxis={{ domain: [0, maxY], ticks: valueTicks, width: 36, tickFontSize: 12 }}
  referenceAreas={[
    { fromCategory: forecastStart, toCategory: lastWeek, fill: ChartColor.IrisWash, fillOpacity: 0.6,
      extendsDomain: true,
      renderLabel: (viewBox) => (
        <ChartReferenceCaption viewBox={viewBox} text="Forecast (8 wk)" align={ChartReferenceCaptionAlign.Middle} />
      ) },
    { fromCategory: firstWeek, toCategory: actualEnd,
      renderLabel: (viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Actuals (12 wk)" /> },
  ]}
  referenceLines={[
    { value: orderUpTo, color: ChartColor.IrisMedium, showValueInAxisGutter: true },
    { value: reorderPoint, color: ChartColor.Red, showValueInAxisGutter: true },
    { value: safetyStock, color: ChartColor.Amber, showValueInAxisGutter: true },
    { category: nowLabel, color: ChartColor.AxisLine,
      renderLabel: (viewBox) => <ChartReferencePill viewBox={viewBox} text={\`Now · \${nowLabel}\`} /> },
  ]}
  tooltip={{
    variant: ChartTooltipVariant.Dark,
    formatTitle: ({ category }) => \`Wk of \${category}\`,
    formatEntry: (entry) => \`\${entry.name}: \${entry.value}\`,
    isEntryShown: (entry) => entry.value != null && entry.value !== 0,
  }}
/>`

export function ChartComposedDemo() {
  const firstWeek = TRAJECTORY_WEEKS[0].weekLabel
  const actualEnd = TRAJECTORY_WEEKS[ACTUAL_DEMAND.length - 1].weekLabel
  const forecastStart = TRAJECTORY_WEEKS[ACTUAL_DEMAND.length].weekLabel
  const lastWeek = TRAJECTORY_WEEKS[TRAJECTORY_WEEKS.length - 1].weekLabel
  return (
    <div className="flex w-full flex-col gap-10">
      <ChartExample
        heading="Bars and a line · thresholds · regions · now marker"
        note={
          <>
            Stacked demand bars (one stack, so each week sits at the band centre), projected stock as a line,
            thresholds whose values print colour-matched in the axis gutter, captioned regions, a &ldquo;now&rdquo;
            pill, and the dark tooltip that hides empty series.
          </>
        }
        code={TRAJECTORY_CODE}
      >
        <ChartLegend items={LEGEND_ITEMS} swatchSize={12} itemGap={16} justify="flex-end" />
        <ChartComposed
          title="Demand, forecast and projected inventory"
          description="Projected inventory falls to zero by 21 Nov, recovers to the order-up-to level when the order lands, and runs out again by mid-December."
          data={TRAJECTORY_WEEKS}
          categoryKey="weekLabel"
          height={320}
          margin={{ top: 44, right: 4, bottom: 4, left: 4 }}
          series={SERIES}
          categoryAxis={{ interval: 1, tickFontSize: 12, tickMargin: 8 }}
          valueAxis={{ domain: [0, 700], ticks: VALUE_TICKS, width: 36, tickFontSize: 12 }}
          referenceAreas={[
            {
              fromCategory: forecastStart,
              toCategory: lastWeek,
              fill: ChartColor.IrisWash,
              fillOpacity: 0.6,
              extendsDomain: true,
              renderLabel: (viewBox) => (
                <ChartReferenceCaption viewBox={viewBox} text="Forecast (8 wk)" align={ChartReferenceCaptionAlign.Middle} />
              ),
            },
            {
              fromCategory: firstWeek,
              toCategory: actualEnd,
              renderLabel: (viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Actuals (12 wk)" />,
            },
          ]}
          referenceLines={REFERENCE_LINES}
          tooltip={{
            variant: ChartTooltipVariant.Dark,
            formatTitle: ({ category }) => `Wk of ${category}`,
            formatEntry: (entry) => `${entry.name}: ${entry.value}`,
            isEntryShown: (entry) => entry.value != null && entry.value !== 0,
          }}
        />
      </ChartExample>
    </div>
  )
}
