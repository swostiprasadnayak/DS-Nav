import type { Meta, StoryObj } from '@storybook/react-vite'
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
  type ChartReferenceArea,
  type ChartReferenceLine,
} from '@navanta-ai/design-system/charts'

/* ─── Demand bars with projected stock over them ─── */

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
const FIRST_WEEK = WEEK_LABELS[0]
const ACTUAL_END = WEEK_LABELS[ACTUAL_DEMAND.length - 1]
const FORECAST_START = WEEK_LABELS[ACTUAL_DEMAND.length]
const LAST_WEEK = WEEK_LABELS[WEEK_LABELS.length - 1]

const SERIES: ChartComposedSeries<TrajectoryWeek>[] = [
  { kind: ChartSeriesKind.Bar, dataKey: 'actual', name: 'Actual demand', fill: ChartColor.IrisDark, stackId: 'demand', barSize: 12 },
  { kind: ChartSeriesKind.Bar, dataKey: 'forecast', name: 'Forecast demand', fill: ChartColor.IrisLight, stackId: 'demand', barSize: 12 },
  { kind: ChartSeriesKind.Line, dataKey: 'projected', name: 'Projected inventory', color: ChartColor.Orange, dot: ChartLineDot.Hollow, activeDotRadius: 4 },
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

const REFERENCE_AREAS: ChartReferenceArea[] = [
  {
    fromCategory: FORECAST_START,
    toCategory: LAST_WEEK,
    fill: ChartColor.IrisWash,
    fillOpacity: 0.6,
    extendsDomain: true,
    renderLabel: (viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Forecast (8 wk)" align={ChartReferenceCaptionAlign.Middle} />,
  },
  {
    fromCategory: FIRST_WEEK,
    toCategory: ACTUAL_END,
    renderLabel: (viewBox) => <ChartReferenceCaption viewBox={viewBox} text="Actuals (12 wk)" />,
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

const meta = {
  title: 'Components/Charts/ChartComposed',
  component: ChartComposed,
  args: {
    title: 'Demand, forecast and projected inventory',
    description:
      'Projected inventory falls to zero by 21 Nov, recovers to the order-up-to level when the order lands, and runs out again by mid-December.',
    data: TRAJECTORY_WEEKS,
    categoryKey: 'weekLabel',
    height: 320,
    showGrid: true,
    isAnimated: false,
    margin: { top: 44, right: 4, bottom: 4, left: 4 },
    series: SERIES,
    categoryAxis: { interval: 1, tickFontSize: 12, tickMargin: 8 },
    valueAxis: { domain: [0, 700], ticks: VALUE_TICKS, width: 36, tickFontSize: 12 },
    referenceAreas: REFERENCE_AREAS,
    referenceLines: REFERENCE_LINES,
    tooltip: {
      variant: ChartTooltipVariant.Dark,
      formatTitle: ({ category }) => `Wk of ${category}`,
      formatEntry: (entry) => `${entry.name}: ${entry.value}`,
      isEntryShown: (entry) => entry.value != null && entry.value !== 0,
    },
  },
  argTypes: {
    height: { control: { type: 'number' } },
    data: { control: false },
    series: { control: false },
    referenceAreas: { control: false },
    referenceLines: { control: false },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 900, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof ChartComposed<TrajectoryWeek>>

export default meta
type Story = StoryObj<typeof meta>

/** Stacked demand bars, projected stock as a line, thresholds in the axis gutter, captioned regions and a "now" pill. */
export const Trajectory: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <ChartLegend items={LEGEND_ITEMS} swatchSize={12} itemGap={16} justify="flex-end" />
      <ChartComposed<TrajectoryWeek> {...args} />
    </div>
  ),
}

/** Bars and the line only: no thresholds or regions, the light tooltip. */
export const Plain: Story = {
  args: {
    margin: { top: 8, right: 8, bottom: 0, left: 0 },
    valueAxis: { width: 36 },
    referenceAreas: [],
    referenceLines: [],
    tooltip: { isEntryShown: (entry) => entry.value != null },
  },
}

export const NoTooltip: Story = { args: { tooltip: false } }
