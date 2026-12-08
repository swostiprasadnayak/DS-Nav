import { useMemo } from 'react'
import { ComposedChart, LineChart } from 'recharts'
import {
  ChartFrame,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_MARGIN,
  renderCartesianLayers,
  renderLineSeries,
  resolveLineColor,
  usePatternRegistry,
} from './chart-layers'
import { ChartCursor, type ChartFrameProps, type ChartLineSeries } from './chart-types'

export type ChartLineProps<Row> = ChartFrameProps<Row> & {
  /** One entry per line. */
  series: readonly ChartLineSeries<Row>[]
}

const NO_BAR_SERIES = [] as const

/** Lines across categories, with targets as reference lines and a styled tooltip. */
export function ChartLine<Row extends object>(props: ChartLineProps<Row>) {
  const { data, series, title, description, height = DEFAULT_CHART_HEIGHT, margin, className, isAnimated = false } = props
  const registry = usePatternRegistry(data, NO_BAR_SERIES)
  // Recharts draws an area only inside a composed chart.
  const Chart = series.some((entry) => entry.area) ? ComposedChart : LineChart
  const seriesByKey = useMemo(
    () => new Map(series.map((entry, seriesIndex) => [entry.dataKey, { name: entry.name, color: resolveLineColor(entry, seriesIndex) }])),
    [series],
  )

  return (
    <ChartFrame title={title} description={description} height={height} className={className}>
      {(accessibleNameProps) => (
        <Chart data={data as Row[]} margin={{ ...DEFAULT_CHART_MARGIN, ...margin }} {...accessibleNameProps}>
          {renderCartesianLayers({
            frame: props,
            defaultCursor: ChartCursor.Line,
            seriesByKey,
            registry,
            seriesElements: series.map((entry, seriesIndex) => renderLineSeries(entry, seriesIndex, isAnimated)),
          })}
        </Chart>
      )}
    </ChartFrame>
  )
}
