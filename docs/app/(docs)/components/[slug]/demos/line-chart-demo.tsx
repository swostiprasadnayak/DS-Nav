'use client'

import { LineChart, type ChartDatum } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { ForecastWindowLine, TargetLine, VsLastPeriodLine, ScenarioLine } from '@/app/components/versions/line-chart-kinds'

const LINE_DATASETS: Record<string, ChartDatum[]> = {
  weekly: [
    { label: 'Mon', value: 12 },
    { label: 'Tue', value: 18 },
    { label: 'Wed', value: 16 },
    { label: 'Thu', value: 24 },
    { label: 'Fri', value: 28 },
    { label: 'Sat', value: 22 },
    { label: 'Sun', value: 26 },
  ],
  monthly: [
    { label: 'Jan', value: 62 },
    { label: 'Feb', value: 68 },
    { label: 'Mar', value: 74 },
    { label: 'Apr', value: 70 },
    { label: 'May', value: 84 },
    { label: 'Jun', value: 92 },
  ],
}

export function LineChartDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      codeTemplate={(props) => {
        const datasetKey = ((props.dataset as string) || 'monthly') as keyof typeof LINE_DATASETS
        const data = LINE_DATASETS[datasetKey] ?? LINE_DATASETS.monthly
        const colorToken = (props.color as string) || 'chart-3'
        const showGrid = props.showGrid !== false
        const showArea = props.showArea !== false
        const smooth = props.smooth !== false
        const showPoints = props.showPoints !== false

        return `import { LineChart } from '@navanta-ai/design-system'

const data = ${JSON.stringify(data, null, 2)}

export default function Example() {
  return (
    <LineChart
      data={data}
      lineColor="var(--${colorToken})"
      areaColor="var(--${colorToken})"
      showGrid={${showGrid}}
      showArea={${showArea}}
      smooth={${smooth}}
      showPoints={${showPoints}}
    />
  )
}`
      }}
      renderPreview={(props) => {
        const datasetKey = ((props.dataset as string) || 'monthly') as keyof typeof LINE_DATASETS
        const data = LINE_DATASETS[datasetKey] ?? LINE_DATASETS.monthly
        const colorToken = (props.color as string) || 'chart-3'

        return (
          <div className="w-full max-w-3xl">
            <LineChart
              data={data}
              lineColor={`var(--${colorToken})`}
              areaColor={`var(--${colorToken})`}
              showGrid={props.showGrid !== false}
              showArea={props.showArea !== false}
              smooth={props.smooth !== false}
              showPoints={props.showPoints !== false}
            />
          </div>
        )
      }}
    />
      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">Kinds in the portals</h3>
        <div className="grid grid-cols-1 gap-8 rounded-lg border border-border bg-white p-8 md:grid-cols-2">
          {([
            ['Forecast window', ForecastWindowLine],
            ['Target + baseline', TargetLine],
            ['Vs last period', VsLastPeriodLine],
            ['Actual → scenario', ScenarioLine],
          ] as const).map(([label, Kind]) => (
            <div key={label} className="flex min-w-0 flex-col items-center gap-2">
              <Kind />
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
