import { useMemo } from 'react'
import { ComposedChart } from 'recharts'
import {
  ChartFrame,
  DEFAULT_CHART_HEIGHT,
  DEFAULT_CHART_MARGIN,
  renderBarSeries,
  renderCartesianLayers,
  renderLineSeries,
  resolveBarFill,
  resolveLineColor,
  seriesIdentityFromFill,
  usePatternRegistry,
  type SeriesIdentity,
} from './chart-layers'
import { ChartCursor, ChartSeriesKind, type ChartComposedSeries, type ChartFrameProps } from './chart-types'

export type ChartComposedProps<Row> = ChartFrameProps<Row> & {
  /** Bars and lines over one category axis, drawn in this order (later series paint on top). */
  series: readonly ChartComposedSeries<Row>[]
  /** Space between bars of one category, in px. Default: the chart library's 4. */
  barGap?: number
  /** Space between categories, in px or a percentage of the band. Default: the chart library's `'10%'`. */
  barCategoryGap?: number | string
}

/** Bars and lines on one plot — e.g. weekly demand as bars with projected stock as a line. */
export function ChartComposed<Row extends object>(props: ChartComposedProps<Row>) {
  const { data, series, title, description, height = DEFAULT_CHART_HEIGHT, margin, className, isAnimated = false } = props
  const barSeries = useMemo(
    () =>
      series.flatMap((entry, seriesIndex) => (entry.kind === ChartSeriesKind.Bar ? [{ series: entry, seriesIndex }] : [])),
    [series],
  )
  const registry = usePatternRegistry(data, barSeries)
  const seriesByKey = useMemo(
    () =>
      new Map<string, SeriesIdentity>(
        series.map((entry, seriesIndex) => [
          entry.dataKey,
          entry.kind === ChartSeriesKind.Bar
            ? seriesIdentityFromFill(entry.name, resolveBarFill(entry, seriesIndex))
            : { name: entry.name, color: resolveLineColor(entry, seriesIndex) },
        ]),
      ),
    [series],
  )

  return (
    <ChartFrame title={title} description={description} height={height} className={className}>
      {(accessibleNameProps) => (
        <ComposedChart
          data={data as Row[]}
          margin={{ ...DEFAULT_CHART_MARGIN, ...margin }}
          barGap={props.barGap}
          barCategoryGap={props.barCategoryGap}
          {...accessibleNameProps}
        >
          {renderCartesianLayers({
            frame: props,
            defaultCursor: ChartCursor.DashedLine,
            seriesByKey,
            registry,
            seriesElements: series.map((entry, seriesIndex) =>
              entry.kind === ChartSeriesKind.Bar
                ? renderBarSeries(entry, seriesIndex, data, registry, isAnimated)
                : renderLineSeries(entry, seriesIndex, isAnimated),
            ),
          })}
        </ComposedChart>
      )}
    </ChartFrame>
  )
}
