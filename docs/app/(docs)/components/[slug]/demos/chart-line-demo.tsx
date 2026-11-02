'use client'

import { ChartColor, ChartLegend, ChartLegendShape, ChartLine, ChartLineCurve, ChartReferenceLabelPosition } from '@navanta-ai/design-system/charts'
import { ChartExample } from './chart-example'

/* ─── One line against its target (portal: Pilot on-shelf availability vs target) ─── */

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

const TARGET_LINE_CODE = `import {
  ChartColor, ChartLegend, ChartLegendShape, ChartLine, ChartLineCurve, ChartReferenceLabelPosition,
} from '@navanta-ai/design-system/charts'

<ChartLegend
  items={[
    { key: 'availability', label: 'On-shelf availability', fill: ChartColor.Blue },
    { key: 'target', label: 'Target OSA 97%', fill: ChartColor.Reference },
  ]}
/>
<ChartLine
  title="On-shelf availability against the 97% target"
  data={trend}
  categoryKey="weekLabel"
  height={240}
  margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
  series={[{
    dataKey: 'onShelfAvailability',
    name: 'On-shelf availability',
    color: ChartColor.Blue,
    curve: ChartLineCurve.Monotone,
  }]}
  valueAxis={{ domain: [85, 100], ticks: [85, 90, 95, 100], tickFormatter: (value) => \`\${value}%\`, width: 44 }}
  tooltip={{ formatEntry: (entry) => \`\${entry.name} \${entry.value}%\` }}
  referenceLines={[{
    value: 97,
    label: { text: 'Target OSA 97%', position: ChartReferenceLabelPosition.InsideTopLeft },
  }]}
/>`

export function ChartLineDemo() {
  return (
    <div className="flex w-full flex-col gap-10">
      <ChartExample
        heading="Line against a target"
        note={<>A dashed reference line carries the target and its label; the tooltip appends the unit.</>}
        code={TARGET_LINE_CODE}
      >
        <ChartLegend
          items={[
            { key: 'availability', label: 'On-shelf availability', fill: ChartColor.Blue },
            {
              key: 'target',
              label: `Target OSA ${TARGET_AVAILABILITY}%`,
              fill: ChartColor.Reference,
              shape: ChartLegendShape.Square,
            },
          ]}
        />
        <ChartLine
          title={`On-shelf availability against the ${TARGET_AVAILABILITY}% target`}
          data={AVAILABILITY_WEEKS}
          categoryKey="weekLabel"
          height={240}
          margin={{ top: 12, right: 12, left: 0, bottom: 0 }}
          series={[
            {
              dataKey: 'onShelfAvailability',
              name: 'On-shelf availability',
              color: ChartColor.Blue,
              curve: ChartLineCurve.Monotone,
            },
          ]}
          valueAxis={{ domain: [85, 100], ticks: [85, 90, 95, 100], tickFormatter: formatPercent, width: 44 }}
          tooltip={{ formatEntry: (entry) => `${entry.name} ${entry.value}%` }}
          referenceLines={[
            {
              value: TARGET_AVAILABILITY,
              label: { text: `Target OSA ${TARGET_AVAILABILITY}%`, position: ChartReferenceLabelPosition.InsideTopLeft },
            },
          ]}
        />
      </ChartExample>
    </div>
  )
}
