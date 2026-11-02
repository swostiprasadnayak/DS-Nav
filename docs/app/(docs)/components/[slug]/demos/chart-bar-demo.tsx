'use client'

import {
  ChartBar,
  ChartColor,
  ChartLegend,
  ChartPattern,
  ChartReferenceLabelPosition,
  ChartTooltipCard,
  ChartTwoLineTick,
} from '@navanta-ai/design-system/charts'
import { ChartExample } from './chart-example'

/* ─── Weekly bars with the last four weeks picked out (portal: WeekBars, Lost sales) ─── */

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

const WEEKLY_BARS_CODE = `import { ChartBar, ChartColor, ChartLegend } from '@navanta-ai/design-system/charts'

<ChartBar
  title="Unmet demand by week, in units"
  data={weeks}                      // { weekLabel, unmetUnits, isLastFourWeeks, tooltipText }
  categoryKey="weekLabel"
  height={220}
  series={[{
    dataKey: 'unmetUnits',
    name: 'Unmet units',
    fill: ChartColor.BlueLight,
    pointFill: (week) => (week.isLastFourWeeks ? ChartColor.Blue : undefined),
  }]}
  categoryAxis={{ interval: 0 }}
  valueAxis={{ width: 36, tickFormatter: (value) => value.toFixed(1) }}
  tooltip={{ formatEntry: (entry) => entry.row.tooltipText }}
/>
<ChartLegend
  itemGap={18}
  items={[
    { key: 'recent', label: 'Last 4 weeks', fill: ChartColor.Blue },
    { key: 'earlier', label: 'Earlier weeks', fill: ChartColor.BlueLight },
  ]}
/>`

/* ─── Rank factors with value labels and no tooltip (portal: StoreSystemPolicy FactorChart) ─── */

type RankFactor = { rank: string; depthFactor: number }

const RANK_FACTORS: RankFactor[] = [
  { rank: 'A', depthFactor: 1.6 },
  { rank: 'B', depthFactor: 1.3 },
  { rank: 'C', depthFactor: 1.0 },
  { rank: 'D', depthFactor: 0.8 },
  { rank: 'E', depthFactor: 0.6 },
]

const RANK_FACTORS_CODE = `<ChartBar
  title="Rank factors today (women's)"
  data={ranks}
  categoryKey="rank"
  height={170}
  margin={{ top: 16, right: 8, bottom: 0, left: -18 }}
  series={[{
    dataKey: 'depthFactor',
    name: 'Depth factor',
    fill: ChartColor.Blue,
    radius: 4,
    maxBarSize: null,               // bars fill the band
    valueLabel: { format: (value) => value.toFixed(1) },
  }]}
  categoryAxis={{ tickFontSize: 12, showAxisLine: false }}
  valueAxis={{ tickFontSize: 12 }}
  tooltip={false}
/>`

/* ─── Two grouped series, the second hatched, over a two-line class tick (portal: AbcMixChart, Pilot) ─── */

type ClassShare = { abcClass: 'A' | 'B' | 'C'; inventoryShare: number; turnoverShare: number; positions: number }

const CLASS_BAND: Record<ClassShare['abcClass'], string> = { A: 'Top 80%', B: 'Next 15%', C: 'Tail 5%' }

const CLASS_SHARES: ClassShare[] = [
  { abcClass: 'A', inventoryShare: 71.4, turnoverShare: 79.6, positions: 412 },
  { abcClass: 'B', inventoryShare: 19.2, turnoverShare: 15.1, positions: 655 },
  { abcClass: 'C', inventoryShare: 9.4, turnoverShare: 5.3, positions: 1290 },
]

const formatPercent = (value: number) => `${value}%`

const CLASS_MIX_CODE = `import {
  ChartBar, ChartColor, ChartPattern, ChartTooltipCard, ChartTwoLineTick,
} from '@navanta-ai/design-system/charts'

<ChartBar
  title="Inventory against turnover, by class"
  data={classShares}
  categoryKey="abcClass"
  height={232}
  margin={{ top: 18, right: 8, left: -18, bottom: 0 }}
  barGap={4}
  isAnimated
  series={[
    { dataKey: 'inventoryShare', name: 'Inventory $', fill: ChartColor.Iris, radius: 3, maxBarSize: 44,
      valueLabel: { format: (value) => \`\${value}%\` } },
    { dataKey: 'turnoverShare', name: 'Turnover', radius: 3, maxBarSize: 44,
      fill: { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight },
      valueLabel: { format: (value) => \`\${value}%\` } },
  ]}
  categoryAxis={{
    interval: 0,
    height: 40,
    renderTick: (tick) => (
      <ChartTwoLineTick {...tick} primaryLabel={tick.value} secondaryLabel={CLASS_BAND[tick.value]} />
    ),
  }}
  valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: (value) => \`\${value}%\` }}
  tooltip={{
    renderContent: ({ row }) => (
      <ChartTooltipCard>
        <strong>{\`Class \${row.abcClass}\`}</strong>
        <span>{\`Inventory \${row.inventoryShare}% · turnover \${row.turnoverShare}%\`}</span>
      </ChartTooltipCard>
    ),
  }}
/>`

/* ─── One series against a goal line (portal: Pilot planner effort) ─── */

type OverrideWeek = { weekLabel: string; overrideRate: number }

const OVERRIDE_WEEKS: OverrideWeek[] = [
  { weekLabel: 'W1', overrideRate: 46 },
  { weekLabel: 'W2', overrideRate: 38 },
  { weekLabel: 'W3', overrideRate: 31 },
  { weekLabel: 'W4', overrideRate: 27 },
  { weekLabel: 'W5', overrideRate: 22 },
  { weekLabel: 'W6', overrideRate: 19 },
]

const GOAL_LINE_CODE = `<ChartBar
  title="Order override rate by week"
  data={effort}
  categoryKey="weekLabel"
  height={190}
  margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
  series={[{ dataKey: 'overrideRate', name: 'Override rate', fill: ChartColor.Blue, maxBarSize: 48 }]}
  valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: (value) => \`\${value}%\`, width: 44 }}
  tooltip={{ formatEntry: (entry) => \`\${entry.name} \${entry.value}%\` }}
  referenceLines={[{
    value: 25,
    label: { text: 'Goal under 25%', position: ChartReferenceLabelPosition.InsideBottomRight },
  }]}
/>`

export function ChartBarDemo() {
  return (
    <div className="flex w-full flex-col gap-10">
      <ChartExample
        heading="Weekly bars · some weeks picked out"
        note={<>Per-bar colour from the row with <code>pointFill</code>; the tooltip prints a line the row carries.</>}
        code={WEEKLY_BARS_CODE}
      >
        <ChartBar
          title="Unmet demand by week, in units"
          data={UNMET_WEEKS}
          categoryKey="weekLabel"
          height={220}
          series={[
            {
              dataKey: 'unmetUnits',
              name: 'Unmet units',
              fill: ChartColor.BlueLight,
              pointFill: (week) => (week.isLastFourWeeks ? ChartColor.Blue : undefined),
            },
          ]}
          categoryAxis={{ interval: 0 }}
          valueAxis={{ width: 36, tickFormatter: (value) => value.toFixed(1) }}
          tooltip={{ formatEntry: (entry) => entry.row.tooltipText }}
        />
        <ChartLegend
          itemGap={18}
          items={[
            { key: 'recent', label: 'Last 4 weeks · Wk 40–Wk 43', fill: ChartColor.Blue },
            { key: 'earlier', label: 'Earlier weeks · Wk 31–Wk 39', fill: ChartColor.BlueLight },
          ]}
        />
      </ChartExample>

      <ChartExample
        heading="Value labels · no tooltip"
        note={<>Figures printed above the bars; <code>maxBarSize: null</code> lets bars fill the band.</>}
        code={RANK_FACTORS_CODE}
      >
        <ChartBar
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
      </ChartExample>

      <ChartExample
        heading="Grouped series · hatched second series · two-line ticks"
        note={
          <>
            Two measurements of one class side by side; the hatch keeps them apart without colour. The legend draws the
            texture too.
          </>
        }
        code={CLASS_MIX_CODE}
      >
        <ChartLegend
          items={[
            { key: 'inventory', label: 'Share of inventory $', fill: ChartColor.Iris },
            {
              key: 'turnover',
              label: 'Share of turnover',
              fill: { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight },
            },
          ]}
        />
        <ChartBar
          title="Inventory against turnover, by class"
          description="Class A holds 71.4% of inventory against 79.6% of turnover; class C holds 9.4% against 5.3%."
          data={CLASS_SHARES}
          categoryKey="abcClass"
          height={232}
          margin={{ top: 18, right: 8, left: -18, bottom: 0 }}
          barGap={4}
          isAnimated
          series={[
            {
              dataKey: 'inventoryShare',
              name: 'Inventory $',
              fill: ChartColor.Iris,
              radius: 3,
              maxBarSize: 44,
              valueLabel: { format: formatPercent },
            },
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
              <ChartTwoLineTick
                {...tick}
                primaryLabel={tick.value}
                secondaryLabel={CLASS_BAND[tick.value as ClassShare['abcClass']]}
              />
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
      </ChartExample>

      <ChartExample
        heading="Goal line"
        note={<>A dashed reference line at a value, labelled inside the plot.</>}
        code={GOAL_LINE_CODE}
      >
        <ChartBar
          title="Order override rate by week"
          data={OVERRIDE_WEEKS}
          categoryKey="weekLabel"
          height={190}
          margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
          series={[{ dataKey: 'overrideRate', name: 'Override rate', fill: ChartColor.Blue, maxBarSize: 48 }]}
          valueAxis={{ domain: [0, 100], ticks: [0, 25, 50, 75, 100], tickFormatter: formatPercent, width: 44 }}
          tooltip={{ formatEntry: (entry) => `${entry.name} ${entry.value}%` }}
          referenceLines={[
            {
              value: 25,
              label: { text: 'Goal under 25%', position: ChartReferenceLabelPosition.InsideBottomRight },
            },
          ]}
        />
      </ChartExample>
    </div>
  )
}
