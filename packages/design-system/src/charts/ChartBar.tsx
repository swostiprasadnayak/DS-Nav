import { useMemo } from 'react'
import { BarChart } from 'recharts'
import {
  ChartFrame,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_MARGIN,
  renderBarSeries,
  renderCartesianLayers,
  resolveBarFill,
  seriesIdentityFromFill,
  usePatternRegistry,
} from './chart-layers'
import { ChartCursor, type ChartBarSeries, type ChartFrameProps } from './chart-types'

export type ChartBarProps<Row> = ChartFrameProps<Row> & {
  /** One entry per series. Several without a `stackId` are grouped; a shared `stackId` stacks them. */
  series: readonly ChartBarSeries<Row>[]
  /** Space between bars of one category, in px. Default: the chart library's 4. */
  barGap?: number
  /** Space between categories, in px or a percentage of the band. Default: the chart library's `'10%'`. */
  barCategoryGap?: number | string
}

/**
 * Bars per category — one series, grouped series, or stacked series. Per-bar colours,
 * hatched fills, value labels, reference lines and areas, and a styled tooltip.
 */
export function ChartBar<Row extends object>(props: ChartBarProps<Row>) {
  const { data, series, title, description, height = DEFAULT_CHART_HEIGHT, margin, className, isAnimated = false } = props
  const indexedSeries = useMemo(() => series.map((entry, seriesIndex) => ({ series: entry, seriesIndex })), [series])
  const registry = usePatternRegistry(data, indexedSeries)
  const seriesByKey = useMemo(
    () => new Map(series.map((entry, seriesIndex) => [entry.dataKey, seriesIdentityFromFill(entry.name, resolveBarFill(entry, seriesIndex))])),
    [series],
  )

  return (
    <ChartFrame title={title} description={description} height={height} className={className}>
      {(accessibleNameProps) => (
        <BarChart
          data={data as Row[]}
          margin={{ ...DEFAULT_CHART_MARGIN, ...margin }}
          barGap={props.barGap}
          barCategoryGap={props.barCategoryGap}
          {...accessibleNameProps}
        >
          {renderCartesianLayers({
            frame: props,
            defaultCursor: ChartCursor.Band,
            seriesByKey,
            registry,
            seriesElements: series.map((entry, seriesIndex) => renderBarSeries(entry, seriesIndex, data, registry, isAnimated)),
          })}
        </BarChart>
      )}
    </ChartFrame>
  )
}
