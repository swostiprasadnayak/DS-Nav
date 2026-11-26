import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChartBar,
  ChartColor,
  ChartCursor,
  ChartLegend,
  ChartPattern,
  ChartReferenceLabelPosition,
  ChartTooltipCard,
  ChartTooltipVariant,
  ChartTwoLineTick,
} from '@navanta-ai/design-system/charts'

/* ─── Weekly unmet demand, the last four weeks picked out ─── */

type UnmetWeek = { weekLabel: string; unmetUnits: number; isLastFourWeeks: boolean; tooltipText: string }

const UNMET_WEEKS: UnmetWeek[] = [
  [31, 12.4], [32, 9.8], [33, 14.1], [34, 11.0], [35, 8.6], [36, 10.3], [37, 13.7],
  [38, 9.1], [39, 7.4], [40, 15.2], [41, 18.9], [42, 16.4], [43, 21.3],
].map(([week, unmetUnits], index, weeks) => ({
  weekLabel: `Wk ${week}`,
  unmetUnits,
  isLastFourWeeks: index >= weeks.length - 4,
  tooltipText: `${unmetUnits.toFixed(1)} units unmet`,
}))

const meta = {
  title: 'Components/Charts/ChartBar',
  component: ChartBar,
  args: {
    title: 'Unmet demand by week, in units',
    data: UNMET_WEEKS,
    categoryKey: 'weekLabel',
    height: 220,
    showGrid: true,
    isAnimated: false,
    series: [
      {
        dataKey: 'unmetUnits',
        name: 'Unmet units',
        fill: ChartColor.BlueLight,
        pointFill: (week) => (week.isLastFourWeeks ? ChartColor.Blue : undefined),
      },
    ],
    categoryAxis: { interval: 0 },
    valueAxis: { width: 36, tickFormatter: (value) => value.toFixed(1) },
    tooltip: { formatEntry: (entry) => entry.row.tooltipText },
  },
  argTypes: {
    height: { control: { type: 'number' } },
    data: { control: false },
    series: { control: false },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 720, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof ChartBar<UnmetWeek>>

export default meta
type Story = StoryObj<typeof meta>

/** One series; `pointFill` colours the last four weeks from the row. */
export const Default: Story = {}

export const WithLegend: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <ChartBar<UnmetWeek> {...args} />
      <ChartLegend
        itemGap={18}
        items={[
          { key: 'recent', label: 'Last 4 weeks · Wk 40–Wk 43', fill: ChartColor.Blue },
          { key: 'earlier', label: 'Earlier weeks · Wk 31–Wk 39', fill: ChartColor.BlueLight },
        ]}
      />
    </div>
  ),
}

export const DarkTooltip: Story = {
  args: { tooltip: { variant: ChartTooltipVariant.Dark, cursor: ChartCursor.Band, formatEntry: (entry) => entry.row.tooltipText } },
}

export const NoGrid: Story = { args: { showGrid: false } }

/* ─── Rank factors with value labels and no tooltip ─── */

type RankFactor = { rank: string; depthFactor: number }

const RANK_FACTORS: RankFactor[] = [
  { rank: 'A', depthFactor: 1.6 },
  { rank: 'B', depthFactor: 1.3 },
  { rank: 'C', depthFactor: 1.0 },
  { rank: 'D', depthFactor: 0.8 },
  { rank: 'E', depthFactor: 0.6 },
]

/** Figures printed above the bars; `maxBarSize: null` lets bars fill the band. */
export const ValueLabels: Story = {
  render: () => (
    <ChartBar<RankFactor>
      title="Rank factors today (women's)"
      data={RANK_FACTORS}
      categoryKey="rank"
      height={170}
      margin={{ top: 16, right: 8, bottom: 0, left: -18 }}
      series={[
        {
          dataKey: 'depthFactor',
          name: 'Depth factor',
          fill: ChartColor.Blue,
          radius: 4,
          maxBarSize: null,
          valueLabel: { format: (value) => value.toFixed(1) },
        },
      ]}
      categoryAxis={{ tickFontSize: 12, showAxisLine: false }}
      valueAxis={{ tickFontSize: 12 }}
      tooltip={false}
    />
  ),
}

/* ─── Two grouped series, the second hatched, over two-line ticks ─── */

type ClassShare = { abcClass: 'A' | 'B' | 'C'; inventoryShare: number; turnoverShare: number; positions: number }

const CLASS_BAND: Record<ClassShare['abcClass'], string> = { A: 'Top 80%', B: 'Next 15%', C: 'Tail 5%' }

const CLASS_SHARES: ClassShare[] = [
  { abcClass: 'A', inventoryShare: 71.4, turnoverShare: 79.6, positions: 412 },
  { abcClass: 'B', inventoryShare: 19.2, turnoverShare: 15.1, positions: 655 },
  { abcClass: 'C', inventoryShare: 9.4, turnoverShare: 5.3, positions: 1290 },
]

const formatPercent = (value: number) => `${value}%`

export const GroupedHatchedSeries: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { key: 'inventory', label: 'Share of inventory $', fill: ChartColor.Iris },
          { key: 'turnover', label: 'Share of turnover', fill: { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight } },
        ]}
      />
      <ChartBar<ClassShare>
        title="Inventory against turnover, by class"
        description="Class A holds 71.4% of inventory against 79.6% of turnover; class C holds 9.4% against 5.3%."
        data={CLASS_SHARES}
        categoryKey="abcClass"
        height={232}
        margin={{ top: 18, right: 8, left: -18, bottom: 0 }}
        barGap={4}
        isAnimated
        series={[
          { dataKey: 'inventoryShare', name: 'Inventory $', fill: ChartColor.Iris, radius: 3, maxBarSize: 44, valueLabel: { format: formatPercent } },
          {
            dataKey: 'turnoverShare',
            name: 'Turnover',
            fill: { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight },
            radius: 3,
            maxBarSize: 44,
            valueLabel: { format: formatPercent },
          },
        ]}
        categoryAxis={{
          interval: 0,
          height: 40,
          renderTick: (tick) => (
            <ChartTwoLineTick {...tick} primaryLabel={tick.value} secondaryLabel={CLASS_BAND[tick.value as ClassShare['abcClass']]} />
          ),
        }}
        valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: formatPercent }}
        tooltip={{
          renderContent: ({ row }) => (
            <ChartTooltipCard>
              <span style={{ fontWeight: 600, color: ChartColor.TextStrong }}>{`Class ${row.abcClass}`}</span>
              <span style={{ color: ChartColor.AxisText }}>{`${row.positions} positions`}</span>
              <span style={{ color: ChartColor.TextStrong }}>
                {`Inventory ${row.inventoryShare.toFixed(1)}% · turnover ${row.turnoverShare.toFixed(1)}%`}
              </span>
            </ChartTooltipCard>
          ),
        }}
      />
    </div>
  ),
}

/* ─── Stacked series ─── */

type ChannelWeek = { weekLabel: string; stores: number; online: number; dealers: number }

const CHANNEL_WEEKS: ChannelWeek[] = [
  { weekLabel: 'Wk 38', stores: 412, online: 128, dealers: 96 },
  { weekLabel: 'Wk 39', stores: 398, online: 141, dealers: 104 },
  { weekLabel: 'Wk 40', stores: 436, online: 152, dealers: 88 },
  { weekLabel: 'Wk 41', stores: 451, online: 166, dealers: 112 },
  { weekLabel: 'Wk 42', stores: 470, online: 171, dealers: 120 },
  { weekLabel: 'Wk 43', stores: 489, online: 188, dealers: 131 },
]

/** A shared `stackId` stacks the series. */
export const Stacked: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <ChartLegend
        items={[
          { key: 'stores', label: 'Stores', fill: ChartColor.Blue },
          { key: 'online', label: 'Online', fill: ChartColor.Sky },
          { key: 'dealers', label: 'Dealers', fill: ChartColor.Iris },
        ]}
      />
      <ChartBar<ChannelWeek>
        title="Units sold by channel, by week"
        data={CHANNEL_WEEKS}
        categoryKey="weekLabel"
        height={240}
        series={[
          { dataKey: 'stores', name: 'Stores', fill: ChartColor.Blue, stackId: 'units' },
          { dataKey: 'online', name: 'Online', fill: ChartColor.Sky, stackId: 'units' },
          { dataKey: 'dealers', name: 'Dealers', fill: ChartColor.Iris, stackId: 'units', radius: 3 },
        ]}
        valueAxis={{ width: 40 }}
        tooltip={{ variant: ChartTooltipVariant.Dark }}
      />
    </div>
  ),
}

/* ─── One series against a goal line ─── */

type OverrideWeek = { weekLabel: string; overrideRate: number }

const OVERRIDE_WEEKS: OverrideWeek[] = [
  { weekLabel: 'W1', overrideRate: 46 },
  { weekLabel: 'W2', overrideRate: 38 },
  { weekLabel: 'W3', overrideRate: 31 },
  { weekLabel: 'W4', overrideRate: 27 },
  { weekLabel: 'W5', overrideRate: 22 },
  { weekLabel: 'W6', overrideRate: 19 },
]

/** A dashed reference line at a value, labelled inside the plot. */
export const GoalLine: Story = {
  render: () => (
    <ChartBar<OverrideWeek>
      title="Order override rate by week"
      data={OVERRIDE_WEEKS}
      categoryKey="weekLabel"
      height={190}
      margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
      series={[{ dataKey: 'overrideRate', name: 'Override rate', fill: ChartColor.Blue, maxBarSize: 48 }]}
      valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: formatPercent, width: 44 }}
      tooltip={{ formatEntry: (entry) => `${entry.name} ${entry.value}%` }}
      referenceLines={[{ value: 25, label: { text: 'Goal under 25%', position: ChartReferenceLabelPosition.InsideBottomRight } }]}
    />
  ),
}
