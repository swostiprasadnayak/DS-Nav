'use client'

import {
  ChartColor,
  ChartDonut,
  ChartDonutLegendPosition,
  ChartDonutLegendValue,
  type ChartDonutSlice,
} from '@navanta-ai/design-system/charts'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const CASES: ChartDonutSlice[] = [
  { key: 'done', label: 'Done', value: 18, fill: ChartColor.Blue },
  { key: 'waiting', label: 'Waiting', value: 12, fill: ChartColor.Sky },
  { key: 'returned', label: 'Returned', value: 10, fill: ChartColor.Orange },
]

const LEGEND_POSITIONS = Object.values(ChartDonutLegendPosition) as string[]
const LEGEND_VALUES = Object.values(ChartDonutLegendValue) as string[]

const positionFrom = (value: unknown): ChartDonutLegendPosition =>
  LEGEND_POSITIONS.includes(value as string) ? (value as ChartDonutLegendPosition) : ChartDonutLegendPosition.Bottom
const legendValueFrom = (value: unknown): ChartDonutLegendValue =>
  LEGEND_VALUES.includes(value as string) ? (value as ChartDonutLegendValue) : ChartDonutLegendValue.Value
const arcFrom = (value: unknown): number => (value === '0.75' ? 0.75 : 1)

const STATES_CODE = `import { ChartColor, ChartDonut } from '@navanta-ai/design-system/charts'

// Some items are in no part yet: the rest of the whole shows grey.
<ChartDonut title="Cases by state" slices={cases} total={60} legendValue="of-total" legendPosition="left" />
// Nothing counted yet.
<ChartDonut title="Cases by state" slices={cases.map((slice) => ({ ...slice, value: 0 }))} />
// Loading.
<ChartDonut title="Cases by state" slices={cases} isLoading />`

export function DonutChartDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) => {
          const legendPosition = positionFrom(props.legendPosition)
          const legendValue = legendValueFrom(props.legendValue)
          const arc = arcFrom(props.arc)
          const extras = [
            legendPosition !== ChartDonutLegendPosition.Bottom && `legendPosition="${legendPosition}"`,
            legendValue !== ChartDonutLegendValue.Value && `legendValue="${legendValue}"`,
            arc !== 1 && `arc={${arc}}`,
            props.showLegend === false && 'showLegend={false}',
            props.loading === true && 'isLoading',
          ].filter(Boolean)
          return `import { ChartColor, ChartDonut } from '@navanta-ai/design-system/charts'

const cases = [
  { key: 'done', label: 'Done', value: 18, fill: ChartColor.Blue },
  { key: 'waiting', label: 'Waiting', value: 12, fill: ChartColor.Sky },
  { key: 'returned', label: 'Returned', value: 10, fill: ChartColor.Orange },
]

export default function Example() {
  return (
    <ChartDonut
      title="Cases by state"
      centerLabel="cases"
      slices={cases}${extras.map((line) => `\n      ${line}`).join('')}
    />
  )
}`
        }}
        renderPreview={(props) => (
          <div className="w-full max-w-[420px]">
            <ChartDonut
              title="Cases by state"
              centerLabel="cases"
              slices={CASES}
              legendPosition={positionFrom(props.legendPosition)}
              legendValue={legendValueFrom(props.legendValue)}
              arc={arcFrom(props.arc)}
              showLegend={props.showLegend !== false}
              isLoading={props.loading === true}
            />
          </div>
        )}
      />
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Rest of the whole · empty · loading</h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => STATES_CODE}
          renderPreview={() => (
            <div className="flex flex-wrap items-start gap-10">
              <div style={{ width: 300 }}>
                <ChartDonut
                  title="Cases by state"
                  slices={CASES}
                  total={60}
                  size={132}
                  thickness={14}
                  legendValue={ChartDonutLegendValue.OfTotal}
                  legendPosition={ChartDonutLegendPosition.Left}
                />
              </div>
              <div style={{ width: 220 }}>
                <ChartDonut title="Cases by state" slices={CASES.map((slice) => ({ ...slice, value: 0 }))} size={132} thickness={14} />
              </div>
              <div style={{ width: 220 }}>
                <ChartDonut title="Cases by state" slices={CASES} size={132} thickness={14} isLoading />
              </div>
            </div>
          )}
        />
      </div>
    </div>
  )
}
