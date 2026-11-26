import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChartColor,
  ChartCursor,
  ChartLegend,
  ChartLegendShape,
  ChartLine,
  ChartLineCurve,
  ChartLineDot,
  ChartReferenceLabelPosition,
  ChartTooltipVariant,
} from '@navanta-ai/design-system/charts'

/* ─── On-shelf availability against its target ─── */

type AvailabilityWeek = { weekLabel: string; onShelfAvailability: number }

const TARGET_AVAILABILITY = 97

const AVAILABILITY_WEEKS: AvailabilityWeek[] = [
  { weekLabel: 'W1', onShelfAvailability: 91.2 },
  { weekLabel: 'W2', onShelfAvailability: 92.8 },
  { weekLabel: 'W3', onShelfAvailability: 94.1 },
  { weekLabel: 'W4', onShelfAvailability: 95.6 },
  { weekLabel: 'W5', onShelfAvailability: 96.4 },
  { weekLabel: 'W6', onShelfAvailability: 97.5 },
]

const formatPercent = (value: number) => `${value}%`

const meta = {
  title: 'Components/Charts/ChartLine',
  component: ChartLine,
  args: {
    title: `On-shelf availability against the ${TARGET_AVAILABILITY}% target`,
    data: AVAILABILITY_WEEKS,
    categoryKey: 'weekLabel',
    height: 240,
    showGrid: true,
    isAnimated: false,
    margin: { top: 12, right: 12, left: 0, bottom: 0 },
    series: [
      { dataKey: 'onShelfAvailability', name: 'On-shelf availability', color: ChartColor.Blue, curve: ChartLineCurve.Monotone },
    ],
    valueAxis: { domain: [85, 100], ticks: [85, 90, 95, 100], tickFormatter: formatPercent, width: 44 },
    tooltip: { formatEntry: (entry) => `${entry.name} ${entry.value}%` },
    referenceLines: [
      { value: TARGET_AVAILABILITY, label: { text: `Target OSA ${TARGET_AVAILABILITY}%`, position: ChartReferenceLabelPosition.InsideTopLeft } },
    ],
  },
  argTypes: {
    height: { control: { type: 'number' } },
    data: { control: false },
    series: { control: false },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 720, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof ChartLine<AvailabilityWeek>>

export default meta
type Story = StoryObj<typeof meta>

/** One line against a dashed target line. */
export const Default: Story = {}

export const WithLegend: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { key: 'availability', label: 'On-shelf availability', fill: ChartColor.Blue, shape: ChartLegendShape.Line },
          { key: 'target', label: `Target OSA ${TARGET_AVAILABILITY}%`, fill: ChartColor.Reference, shape: ChartLegendShape.Square },
        ]}
      />
      <ChartLine<AvailabilityWeek> {...args} />
    </div>
  ),
}

export const LinearWithHollowDots: Story = {
  args: {
    series: [
      {
        dataKey: 'onShelfAvailability',
        name: 'On-shelf availability',
        color: ChartColor.Iris,
        curve: ChartLineCurve.Linear,
        dot: ChartLineDot.Hollow,
        dotRadius: 3,
        activeDotRadius: 5,
      },
    ],
  },
}

export const DarkTooltipDashedCursor: Story = {
  args: {
    tooltip: {
      variant: ChartTooltipVariant.Dark,
      cursor: ChartCursor.DashedLine,
      formatEntry: (entry) => `${entry.name}: ${entry.value}%`,
    },
  },
}

/* ─── Two lines with a gap ─── */

type FillRateWeek = { weekLabel: string; southFillRate: number | null; northwestFillRate: number | null }

const FILL_RATE_WEEKS: FillRateWeek[] = [
  { weekLabel: 'Wk 36', southFillRate: 92.1, northwestFillRate: 88.4 },
  { weekLabel: 'Wk 37', southFillRate: 93.4, northwestFillRate: 89.9 },
  { weekLabel: 'Wk 38', southFillRate: 94.0, northwestFillRate: null },
  { weekLabel: 'Wk 39', southFillRate: 93.2, northwestFillRate: 91.7 },
  { weekLabel: 'Wk 40', southFillRate: 95.6, northwestFillRate: 92.3 },
  { weekLabel: 'Wk 41', southFillRate: 96.3, northwestFillRate: 94.8 },
  { weekLabel: 'Wk 42', southFillRate: 96.9, northwestFillRate: 95.2 },
]

/** Two regions; a missing week leaves a gap in the Northwest line. */
export const MultipleSeries: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { key: 'south', label: 'South', fill: ChartColor.Blue, shape: ChartLegendShape.Line },
          { key: 'northwest', label: 'Northwest (no report Wk 38)', fill: ChartColor.Orange, shape: ChartLegendShape.Line },
        ]}
      />
      <ChartLine<FillRateWeek>
        title="Order fill rate by region"
        data={FILL_RATE_WEEKS}
        categoryKey="weekLabel"
        height={240}
        series={[
          { dataKey: 'southFillRate', name: 'South', color: ChartColor.Blue, curve: ChartLineCurve.Monotone, dot: ChartLineDot.Filled },
          { dataKey: 'northwestFillRate', name: 'Northwest', color: ChartColor.Orange, curve: ChartLineCurve.Monotone, dot: ChartLineDot.Filled },
        ]}
        valueAxis={{ domain: [85, 100], tickFormatter: formatPercent, width: 44 }}
        tooltip={{ variant: ChartTooltipVariant.Dark }}
      />
    </div>
  ),
}
