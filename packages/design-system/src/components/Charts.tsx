"use client"

import * as React from 'react'
import { cn } from '../utils/cn'

export type ChartDatum = {
  label: string
  value: number
}

export type StackedChartSegment = {
  label: string
  value: number
  color?: string
}

export type StackedChartDatum = {
  label: string
  segments: StackedChartSegment[]
}

type Point = {
  x: number
  y: number
  label: string
  value: number
}

const CHART_WIDTH = 640
const CHART_PADDING = {
  top: 16,
  right: 16,
  bottom: 32,
  left: 40,
} as const

function createYTicks(maxValue: number, tickCount: number) {
  const safeTickCount = Math.max(2, tickCount)
  return Array.from({ length: safeTickCount }, (_, index) => {
    const ratio = index / (safeTickCount - 1)
    const value = maxValue * (1 - ratio)
    return { ratio, value }
  })
}

function buildLinePath(points: Point[]) {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  return points.reduce((acc, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    return `${acc} L ${point.x} ${point.y}`
  }, '')
}

function buildSmoothPath(points: Point[]) {
  if (points.length === 0) return ''
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  return points.reduce((acc, point, index, arr) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const prev = arr[index - 1]
    const deltaX = point.x - prev.x
    const cp1x = prev.x + deltaX / 3
    const cp2x = prev.x + (2 * deltaX) / 3
    return `${acc} C ${cp1x} ${prev.y}, ${cp2x} ${point.y}, ${point.x} ${point.y}`
  }, '')
}

function buildAreaPath(linePath: string, points: Point[], baselineY: number) {
  if (!linePath || points.length === 0) return ''
  const first = points[0]
  const last = points[points.length - 1]
  return `${linePath} L ${last.x} ${baselineY} L ${first.x} ${baselineY} Z`
}

type ChartRow = Record<string, unknown> & { label: string }

/** Rows with a label, as plain records; falls back to one empty row like getSafeData. */
function getRows(data: ReadonlyArray<object>): ChartRow[] {
  const rows = data
    .map((item) => {
      const row = item as Record<string, unknown>
      return { ...row, label: String(row.label ?? '') }
    })
    .filter((row) => row.label.length > 0)
  if (rows.length > 0) return rows
  return [{ label: 'N/A', value: 0 }]
}

function hasSublabels(rows: ChartRow[]) {
  return rows.some((row) => typeof row.sublabel === 'string' && row.sublabel.length > 0)
}

/** Value range. With no min, max or ticks given it matches the original 0 → max(1, data max). */
function resolveDomain(values: number[], minValue?: number, maxValue?: number, yTicks?: readonly number[]) {
  const hasTicks = !!yTicks && yTicks.length > 1
  const lo = minValue ?? (hasTicks ? Math.min(...yTicks!) : Math.min(0, ...values))
  const hi = maxValue ?? (hasTicks ? Math.max(...yTicks!) : Math.max(...values, 0))
  return { lo, hi: Math.max(lo + 1, hi) }
}

/** Grid ticks. Given ticks are labelled as they are; computed ones are rounded as before. */
function resolveTicks(lo: number, hi: number, tickCount: number, yTicks?: readonly number[]) {
  if (yTicks && yTicks.length > 1) return yTicks.map((value) => ({ value, label: value }))
  return createYTicks(hi - lo, tickCount).map((tick) => {
    const value = lo + tick.value
    return { value, label: Math.round(value) }
  })
}

/** A bar from `yBase` to `yEnd`, rounded at the end away from the base. */
function buildBarPath(x: number, width: number, yBase: number, yEnd: number, radius: number) {
  const r = Math.min(radius, width / 2, Math.abs(yBase - yEnd) / 2)
  if (yEnd <= yBase) {
    return `M ${x} ${yEnd + r}
      Q ${x} ${yEnd} ${x + r} ${yEnd}
      L ${x + width - r} ${yEnd}
      Q ${x + width} ${yEnd} ${x + width} ${yEnd + r}
      L ${x + width} ${yBase}
      L ${x} ${yBase}
      Z`
  }
  return `M ${x} ${yBase}
    L ${x + width} ${yBase}
    L ${x + width} ${yEnd - r}
    Q ${x + width} ${yEnd} ${x + width - r} ${yEnd}
    L ${x + r} ${yEnd}
    Q ${x} ${yEnd} ${x} ${yEnd - r}
    Z`
}

type LegendItem = { name: string; color: string; shape: 'box' | 'hatch' | 'line' | 'dash' }

function ChartLegendRow({ items }: { items: LegendItem[] }) {
  if (items.length === 0) return null
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      {items.map((item) => (
        <div key={item.name} className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          {item.shape === 'box' || item.shape === 'hatch' ? (
            <span
              className="relative inline-flex size-3 rounded-[2px]"
              style={
                item.shape === 'hatch'
                  ? {
                      backgroundImage: `repeating-linear-gradient(45deg, ${item.color} 0 2px, color-mix(in srgb, ${item.color} 30%, transparent) 2px 4px)`,
                    }
                  : { backgroundColor: item.color }
              }
            />
          ) : (
            <span
              className="inline-block"
              style={{ width: 14, borderTop: `2px ${item.shape === 'dash' ? 'dashed' : 'solid'} ${item.color}` }}
            />
          )}
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export type BarChartRow = {
  label: string
  /** Second line under the label, e.g. "Top 80%" or a date. */
  sublabel?: string
  /** Fill for this bar; beats the chart and series colour. */
  color?: string
  /** Waterfall only: this bar runs from zero to the running total. */
  total?: boolean
  [key: string]: string | number | boolean | null | undefined
}

export type BarChartSeries = {
  /** Field read from each data row. */
  dataKey: string
  /** Name in the legend. */
  name: string
  color?: string
  /** 'diagonal-hatch' draws the bar striped. */
  pattern?: 'diagonal-hatch'
}

export interface BarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ReadonlyArray<ChartDatum | BarChartRow>
  height?: number
  maxValue?: number
  /** Bottom of the value axis. Below 0 (here or in yTicks) lets bars hang down from zero. */
  minValue?: number
  /** Exact grid values; labels are not rounded. */
  yTicks?: readonly number[]
  showGrid?: boolean
  showXAxisLabels?: boolean
  showYAxisLabels?: boolean
  showValueLabels?: boolean
  yTickCount?: number
  color?: string
  barRadius?: number
  /** Widest a single bar may get, in chart units (the chart is 640 wide). */
  maxBarSize?: number
  /** Bars side by side per label, read from each row by dataKey. Replaces `value`. */
  series?: BarChartSeries[]
  /** Each bar starts where the last ended; rows with `total` run from zero. */
  waterfall?: boolean
  showLegend?: boolean
  /** Legend entries when showLegend; default lists the series. Use with per-bar colours. */
  legend?: { name: string; color: string; pattern?: 'diagonal-hatch' }[]
  accessibilityMode?: 'default' | 'colorblind-safe'
  formatValue?: (value: number) => string
}

type BarShape = {
  key: string
  rowIndex: number
  seriesIndex: number
  x: number
  width: number
  from: number
  to: number
  value: number
  fill: string
}

export const BarChart = React.forwardRef<HTMLDivElement, BarChartProps>(
  (
    {
      className,
      data,
      height = 220,
      maxValue,
      minValue,
      yTicks,
      showGrid = true,
      showXAxisLabels = true,
      showYAxisLabels = true,
      showValueLabels = false,
      yTickCount = 5,
      color = 'var(--chart-2)',
      barRadius = 6,
      maxBarSize,
      series,
      waterfall = false,
      showLegend = false,
      legend,
      accessibilityMode = 'default',
      formatValue = (value) => value.toString(),
      ...props
    },
    ref
  ) => {
    const patternBaseId = React.useId().replace(/:/g, '')
    const isColorblindSafe = accessibilityMode === 'colorblind-safe'
    const rows = getRows(data)
    const floor = minValue ?? (yTicks && yTicks.length > 1 ? Math.min(...yTicks) : 0)
    const allowNegative = waterfall || floor < 0
    const keys: BarChartSeries[] = series && series.length > 0 ? series : [{ dataKey: 'value', name: 'Value', color }]
    const read = (raw: unknown): number | null => {
      if (typeof raw !== 'number' || !Number.isFinite(raw)) return series ? null : 0
      return allowNegative ? raw : Math.max(0, raw)
    }

    const subLabels = hasSublabels(rows)
    const pad = { ...CHART_PADDING, bottom: CHART_PADDING.bottom + (subLabels ? 14 : 0) }
    const plotWidth = CHART_WIDTH - pad.left - pad.right
    const plotHeight = Math.max(72, height - pad.top - pad.bottom)
    const slotWidth = plotWidth / rows.length
    const gap = keys.length > 1 ? 4 : 0
    let groupWidth = Math.max(10, slotWidth * 0.62)
    let barWidth = (groupWidth - gap * (keys.length - 1)) / keys.length
    if (maxBarSize && barWidth > maxBarSize) {
      barWidth = maxBarSize
      groupWidth = barWidth * keys.length + gap * (keys.length - 1)
    }

    const bars: BarShape[] = []
    let running = 0
    rows.forEach((row, rowIndex) => {
      keys.forEach((key, seriesIndex) => {
        if (waterfall && seriesIndex > 0) return
        const raw = read(row[key.dataKey])
        const isTotal = waterfall && row.total === true
        if (raw === null && !isTotal) return
        const value = raw ?? 0
        let from = 0
        let to = value
        if (waterfall) {
          if (isTotal) {
            to = running
          } else {
            from = running
            to = running + value
            running = to
          }
        }
        const waterfallFill = isTotal ? 'var(--chart-1)' : value >= 0 ? 'var(--chart-4)' : 'var(--destructive)'
        bars.push({
          key: `${row.label}-${key.dataKey}-${rowIndex}`,
          rowIndex,
          seriesIndex,
          x: pad.left + rowIndex * slotWidth + (slotWidth - groupWidth) / 2 + seriesIndex * (barWidth + gap),
          width: barWidth,
          from,
          to,
          value: isTotal ? running : value,
          fill:
            key.pattern === 'diagonal-hatch'
              ? `url(#bar-hatch-${patternBaseId}-${seriesIndex})`
              : (typeof row.color === 'string' ? row.color : undefined) ??
                (waterfall ? waterfallFill : key.color ?? color),
        })
      })
    })

    const { lo, hi } = resolveDomain(bars.flatMap((bar) => [bar.from, bar.to]), minValue, maxValue, yTicks)
    const yOf = (value: number) => pad.top + ((hi - value) / (hi - lo)) * plotHeight
    const zeroY = yOf(Math.min(Math.max(0, lo), hi))
    const ticks = resolveTicks(lo, hi, yTickCount, yTicks)
    const legendItems: LegendItem[] = showLegend
      ? (legend ?? keys.map((key) => ({ name: key.name, color: key.color ?? color, pattern: key.pattern }))).map(
          (item) => ({ name: item.name, color: item.color, shape: item.pattern === 'diagonal-hatch' ? 'hatch' : 'box' })
        )
      : []

    return (
      <div ref={ref} className={cn('w-full', showLegend && 'space-y-2', className)} {...props}>
        <svg
          className="h-full w-full overflow-visible"
          style={{ height }}
          viewBox={`0 0 ${CHART_WIDTH} ${height}`}
          role="img"
          aria-label="Bar chart"
        >
          <defs>
            {keys.map((key, seriesIndex) =>
              key.pattern === 'diagonal-hatch' ? (
                <pattern
                  key={key.dataKey}
                  id={`bar-hatch-${patternBaseId}-${seriesIndex}`}
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="6" height="6" fill={key.color ?? color} fillOpacity={0.3} />
                  <line x1="0" y1="0" x2="0" y2="6" stroke={key.color ?? color} strokeWidth="2.5" strokeOpacity={0.8} />
                </pattern>
              ) : null
            )}
            {isColorblindSafe && (
              <>
                <pattern id={`bar-pattern-a-${patternBaseId}`} width="6" height="6" patternUnits="userSpaceOnUse">
                  <path d="M0 0 L6 6" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
                </pattern>
                <pattern id={`bar-pattern-b-${patternBaseId}`} width="6" height="6" patternUnits="userSpaceOnUse">
                  <path d="M6 0 L0 6" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
                </pattern>
                <pattern id={`bar-pattern-c-${patternBaseId}`} width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M0 4 L8 4" stroke="var(--foreground)" strokeWidth="0.9" opacity="0.4" />
                </pattern>
                <pattern id={`bar-pattern-d-${patternBaseId}`} width="8" height="8" patternUnits="userSpaceOnUse">
                  <path d="M4 0 L4 8" stroke="var(--foreground)" strokeWidth="0.9" opacity="0.4" />
                </pattern>
              </>
            )}
          </defs>

          {showGrid &&
            ticks.map((tick, tickIndex) => {
              const y = yOf(tick.value)
              return (
                <g key={tickIndex}>
                  <line
                    x1={pad.left}
                    x2={CHART_WIDTH - pad.right}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={1}
                  />
                  {showYAxisLabels && (
                    <text
                      x={pad.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize={11}
                      fill="var(--muted-foreground)"
                    >
                      {formatValue(tick.label)}
                    </text>
                  )}
                </g>
              )
            })}

          {lo < 0 && (
            <line
              x1={pad.left}
              x2={CHART_WIDTH - pad.right}
              y1={zeroY}
              y2={zeroY}
              stroke="var(--muted-foreground)"
              strokeOpacity={0.6}
              strokeDasharray="4 4"
            />
          )}

          {bars.map((bar, barIndex) => {
            const yFrom = yOf(bar.from)
            const yTo = yOf(bar.to)
            const barPath = buildBarPath(bar.x, bar.width, yFrom, yTo, barRadius)
            const patternIndex = (keys.length > 1 ? barIndex : bar.rowIndex) % 4
            const patternId = `bar-pattern-${'abcd'[patternIndex]}-${patternBaseId}`
            const valueLabelY = waterfall
              ? Math.min(yFrom, yTo) - 6
              : bar.value < 0
                ? yTo + 14
                : Math.max(pad.top + 10, yTo - 6)

            return (
              <g key={bar.key}>
                <path d={barPath} fill={bar.fill} />
                {isColorblindSafe && (
                  <>
                    <path d={barPath} fill={`url(#${patternId})`} />
                    <path d={barPath} fill="none" stroke="var(--foreground)" strokeOpacity="0.45" strokeWidth={1} />
                  </>
                )}

                {showValueLabels && (
                  <text
                    x={bar.x + bar.width / 2}
                    y={valueLabelY}
                    textAnchor="middle"
                    fontSize={11}
                    fill="var(--foreground)"
                  >
                    {formatValue(bar.value)}
                  </text>
                )}
              </g>
            )
          })}

          {showXAxisLabels &&
            rows.map((row, rowIndex) => {
              const x = pad.left + rowIndex * slotWidth + slotWidth / 2
              return (
                <g key={`label-${row.label}-${rowIndex}`}>
                  <text
                    x={x}
                    y={pad.top + plotHeight + 18}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={subLabels ? 500 : undefined}
                    fill={subLabels ? 'var(--foreground)' : 'var(--muted-foreground)'}
                  >
                    {row.label}
                  </text>
                  {subLabels && typeof row.sublabel === 'string' && (
                    <text
                      x={x}
                      y={pad.top + plotHeight + 32}
                      textAnchor="middle"
                      fontSize={11}
                      fill="var(--muted-foreground)"
                    >
                      {row.sublabel}
                    </text>
                  )}
                </g>
              )
            })}
        </svg>

        {showLegend && <ChartLegendRow items={legendItems} />}
      </div>
    )
  }
)

BarChart.displayName = 'BarChart'

export interface StackedBarChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: StackedChartDatum[]
  height?: number
  maxValue?: number
  showGrid?: boolean
  showXAxisLabels?: boolean
  showYAxisLabels?: boolean
  showTotals?: boolean
  showLegend?: boolean
  yTickCount?: number
  barRadius?: number
  accessibilityMode?: 'default' | 'colorblind-safe'
  formatValue?: (value: number) => string
}

const DEFAULT_STACK_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
]

const STACK_PATTERN_IDS = ['a', 'b', 'c', 'd', 'e', 'f'] as const
const LEGEND_PATTERN_BACKGROUNDS = [
  'repeating-linear-gradient(45deg, color-mix(in srgb, var(--foreground) 45%, transparent) 0 1px, transparent 1px 4px)',
  'repeating-linear-gradient(-45deg, color-mix(in srgb, var(--foreground) 45%, transparent) 0 1px, transparent 1px 4px)',
  'repeating-linear-gradient(0deg, color-mix(in srgb, var(--foreground) 45%, transparent) 0 1px, transparent 1px 4px)',
  'repeating-linear-gradient(90deg, color-mix(in srgb, var(--foreground) 45%, transparent) 0 1px, transparent 1px 4px)',
  'repeating-linear-gradient(0deg, color-mix(in srgb, var(--foreground) 35%, transparent) 0 1px, transparent 1px 5px)',
  'repeating-linear-gradient(90deg, color-mix(in srgb, var(--foreground) 35%, transparent) 0 1px, transparent 1px 5px)',
]

export const StackedBarChart = React.forwardRef<HTMLDivElement, StackedBarChartProps>(
  (
    {
      className,
      data,
      height = 240,
      maxValue,
      showGrid = true,
      showXAxisLabels = true,
      showYAxisLabels = true,
      showTotals = false,
      showLegend = true,
      yTickCount = 5,
      barRadius = 6,
      accessibilityMode = 'default',
      formatValue = (value) => value.toString(),
      ...props
    },
    ref
  ) => {
    const patternBaseId = React.useId().replace(/:/g, '')
    const isColorblindSafe = accessibilityMode === 'colorblind-safe'
    const safeData = data.length > 0 ? data : [{ label: 'N/A', segments: [{ label: 'Total', value: 0 }] }]
    const totals = safeData.map((item) =>
      item.segments.reduce((acc, segment) => acc + Math.max(0, Number.isFinite(segment.value) ? segment.value : 0), 0)
    )
    const computedMax = Math.max(1, maxValue ?? Math.max(...totals, 0))
    const plotWidth = CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right
    const plotHeight = Math.max(84, height - CHART_PADDING.top - CHART_PADDING.bottom)
    const slotWidth = plotWidth / safeData.length
    const barWidth = Math.max(14, slotWidth * 0.62)
    const ticks = createYTicks(computedMax, yTickCount)

    const legendMap = new Map<string, string>()
    safeData.forEach((item) => {
      item.segments.forEach((segment, segmentIndex) => {
        if (!legendMap.has(segment.label)) {
          legendMap.set(segment.label, segment.color ?? DEFAULT_STACK_COLORS[segmentIndex % DEFAULT_STACK_COLORS.length])
        }
      })
    })
    const legendEntries = Array.from(legendMap.entries())

    return (
      <div ref={ref} className={cn('w-full space-y-2', className)} {...props}>
        <svg
          className="h-full w-full overflow-visible"
          style={{ height }}
          viewBox={`0 0 ${CHART_WIDTH} ${height}`}
          role="img"
          aria-label="Stacked bar chart"
        >
          {isColorblindSafe && (
            <defs>
              <pattern id={`stack-pattern-a-${patternBaseId}`} width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M0 0 L6 6" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
              </pattern>
              <pattern id={`stack-pattern-b-${patternBaseId}`} width="6" height="6" patternUnits="userSpaceOnUse">
                <path d="M6 0 L0 6" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
              </pattern>
              <pattern id={`stack-pattern-c-${patternBaseId}`} width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M0 4 L8 4" stroke="var(--foreground)" strokeWidth="0.9" opacity="0.4" />
              </pattern>
              <pattern id={`stack-pattern-d-${patternBaseId}`} width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M4 0 L4 8" stroke="var(--foreground)" strokeWidth="0.9" opacity="0.4" />
              </pattern>
              <pattern id={`stack-pattern-e-${patternBaseId}`} width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M0 0 L10 0 M0 5 L10 5" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
              </pattern>
              <pattern id={`stack-pattern-f-${patternBaseId}`} width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M0 0 L0 10 M5 0 L5 10" stroke="var(--foreground)" strokeWidth="0.8" opacity="0.35" />
              </pattern>
            </defs>
          )}

          {showGrid &&
            ticks.map((tick) => {
              const y = CHART_PADDING.top + plotHeight * tick.ratio
              return (
                <g key={tick.ratio}>
                  <line
                    x1={CHART_PADDING.left}
                    x2={CHART_WIDTH - CHART_PADDING.right}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={1}
                  />
                  {showYAxisLabels && (
                    <text
                      x={CHART_PADDING.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize={11}
                      fill="var(--muted-foreground)"
                    >
                      {formatValue(Math.round(tick.value))}
                    </text>
                  )}
                </g>
              )
            })}

          {safeData.map((item, barIndex) => {
            const x = CHART_PADDING.left + barIndex * slotWidth + (slotWidth - barWidth) / 2
            let consumedHeight = 0
            const total = totals[barIndex]

            return (
              <g key={`${item.label}-${barIndex}`}>
                {item.segments.map((segment, segmentIndex) => {
                  const safeValue = Math.max(0, Number.isFinite(segment.value) ? segment.value : 0)
                  const segmentHeight = (safeValue / computedMax) * plotHeight
                  const yBottom = CHART_PADDING.top + plotHeight - consumedHeight
                  const y = yBottom - segmentHeight
                  const color = segment.color ?? DEFAULT_STACK_COLORS[segmentIndex % DEFAULT_STACK_COLORS.length]
                  const isTopVisibleSegment =
                    segmentIndex === item.segments.length - 1 || item.segments.slice(segmentIndex + 1).every((next) => next.value <= 0)
                  const topRadius = isTopVisibleSegment ? Math.min(barRadius, barWidth / 2, segmentHeight / 2) : 0
                  const path = `M ${x} ${y + topRadius}
                    Q ${x} ${y} ${x + topRadius} ${y}
                    L ${x + barWidth - topRadius} ${y}
                    Q ${x + barWidth} ${y} ${x + barWidth} ${y + topRadius}
                    L ${x + barWidth} ${yBottom}
                    L ${x} ${yBottom}
                    Z`

                  consumedHeight += segmentHeight
                  const patternKey = STACK_PATTERN_IDS[segmentIndex % STACK_PATTERN_IDS.length]
                  const patternId = `stack-pattern-${patternKey}-${patternBaseId}`

                  return (
                    <g key={`${item.label}-${segment.label}-${segmentIndex}`}>
                      <path d={path} fill={color} />
                      {isColorblindSafe && (
                        <>
                          <path d={path} fill={`url(#${patternId})`} />
                          <path d={path} fill="none" stroke="var(--foreground)" strokeOpacity="0.4" strokeWidth={0.9} />
                        </>
                      )}
                    </g>
                  )
                })}

                {showTotals && (
                  <text
                    x={x + barWidth / 2}
                    y={Math.max(CHART_PADDING.top + 10, CHART_PADDING.top + plotHeight - consumedHeight - 6)}
                    textAnchor="middle"
                    fontSize={11}
                    fill="var(--foreground)"
                  >
                    {formatValue(total)}
                  </text>
                )}

                {showXAxisLabels && (
                  <text
                    x={x + barWidth / 2}
                    y={CHART_PADDING.top + plotHeight + 18}
                    textAnchor="middle"
                    fontSize={11}
                    fill="var(--muted-foreground)"
                  >
                    {item.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>

        {showLegend && legendEntries.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {legendEntries.map(([label, swatch], index) => {
              const legendPattern = LEGEND_PATTERN_BACKGROUNDS[index % LEGEND_PATTERN_BACKGROUNDS.length]
              return (
                <div key={label} className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="relative inline-flex size-3 rounded-[2px] border border-border" style={{ backgroundColor: swatch }}>
                    {isColorblindSafe && (
                      <span className="absolute inset-0 rounded-[2px]" style={{ backgroundImage: legendPattern }} />
                    )}
                  </span>
                  <span>{label}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }
)

StackedBarChart.displayName = 'StackedBarChart'

export type LineChartRow = {
  label: string
  /** Second line under the label, e.g. a date. */
  sublabel?: string
  [key: string]: string | number | null | undefined
}

export type LineChartSeries = {
  /** Field read from each data row. A missing or null value leaves a gap. */
  dataKey: string
  /** Name in the legend. */
  name: string
  /** 'line' (default) or 'bar'. Bars sit under the lines. */
  kind?: 'line' | 'bar'
  color?: string
  dashed?: boolean
  /** Point style. Default: hollow when showPoints, else none. */
  dot?: 'hollow' | 'filled' | 'none'
  /** Fill under the line. */
  area?: boolean
}

export type LineChartReferenceLine = {
  value: number
  label?: string
  color?: string
  /** Write the value on the y axis in the line's colour. */
  showValueInAxisGutter?: boolean
  /** Show the label in the legend instead of at the line's right end. */
  labelInLegend?: boolean
}

export type LineChartForecast = {
  /** Label of the first forecast point. Everything from here on is shaded. */
  from: string
  /** Pill on the divider. Default "Now"; null hides the pill and divider. */
  label?: string | null
  /** Tint of the shaded area. */
  color?: string
}

export type LineChartMarker = {
  /** Label of the point the marker stands on. */
  at: string
  label?: string
  color?: string
}

export interface LineChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ReadonlyArray<ChartDatum | LineChartRow>
  height?: number
  maxValue?: number
  /** Bottom of the value axis. Default 0. */
  minValue?: number
  /** Exact grid values; labels are not rounded. */
  yTicks?: readonly number[]
  showGrid?: boolean
  showXAxisLabels?: boolean
  showYAxisLabels?: boolean
  showPoints?: boolean
  showArea?: boolean
  smooth?: boolean
  yTickCount?: number
  lineColor?: string
  areaColor?: string
  formatValue?: (value: number) => string
  /** Several lines (and bars), read from each row by dataKey. Replaces `value`. */
  series?: LineChartSeries[]
  /** Dashed level lines: target, baseline, ROP, safety stock. */
  referenceLines?: LineChartReferenceLine[]
  /** Shades the forecast part and marks "Now". */
  forecast?: LineChartForecast
  /** Vertical event lines, e.g. "Buy by". */
  markers?: LineChartMarker[]
  showLegend?: boolean
}

type ResolvedLineSeries = Required<Pick<LineChartSeries, 'dataKey' | 'name' | 'kind' | 'color' | 'dashed' | 'dot' | 'area'>> & {
  areaColor: string
}

export const LineChart = React.forwardRef<HTMLDivElement, LineChartProps>(
  (
    {
      className,
      data,
      height = 220,
      maxValue,
      minValue,
      yTicks,
      showGrid = true,
      showXAxisLabels = true,
      showYAxisLabels = true,
      showPoints = true,
      showArea = true,
      smooth = true,
      yTickCount = 5,
      lineColor = 'var(--chart-3)',
      areaColor = 'var(--chart-3)',
      formatValue = (value) => value.toString(),
      series,
      referenceLines,
      forecast,
      markers,
      showLegend = false,
      ...props
    },
    ref
  ) => {
    const gradientId = React.useId().replace(/:/g, '')
    const rows = getRows(data)
    const lines: ResolvedLineSeries[] =
      series && series.length > 0
        ? series.map((s) => {
            const c = s.color ?? lineColor
            return {
              dataKey: s.dataKey,
              name: s.name,
              kind: s.kind ?? 'line',
              color: c,
              dashed: s.dashed ?? false,
              dot: s.dot ?? (showPoints ? 'hollow' : 'none'),
              area: s.area ?? false,
              areaColor: c,
            }
          })
        : [
            {
              dataKey: 'value',
              name: 'Value',
              kind: 'line',
              color: lineColor,
              dashed: false,
              dot: showPoints ? 'hollow' : 'none',
              area: showArea,
              areaColor,
            },
          ]
    const read = (raw: unknown): number | null => {
      if (!series) return typeof raw === 'number' && Number.isFinite(raw) ? Math.max(0, raw) : 0
      return typeof raw === 'number' && Number.isFinite(raw) ? raw : null
    }
    const values = lines.map((line) => rows.map((row) => read(row[line.dataKey])))

    const endLabels = (referenceLines ?? []).filter((line) => line.label && !line.labelInLegend)
    const longestEndLabel = Math.max(0, ...endLabels.map((line) => line.label!.length))
    const forecastLabel = forecast ? (forecast.label === undefined ? 'Now' : forecast.label) : null
    const subLabels = hasSublabels(rows)
    const pad = {
      top: forecastLabel ? 34 : CHART_PADDING.top,
      right: endLabels.length > 0 ? Math.max(CHART_PADDING.right, 12 + longestEndLabel * 6.2) : CHART_PADDING.right,
      bottom: CHART_PADDING.bottom + (subLabels ? 14 : 0),
      left: CHART_PADDING.left,
    }
    const plotWidth = CHART_WIDTH - pad.left - pad.right
    const plotHeight = Math.max(72, height - pad.top - pad.bottom)
    const plotRight = CHART_WIDTH - pad.right
    const baselineY = pad.top + plotHeight

    const domainValues = [
      ...values.flat().filter((value): value is number => value !== null),
      ...(referenceLines ?? []).map((line) => line.value),
    ]
    const { lo, hi } = resolveDomain(domainValues, minValue, maxValue, yTicks)
    const ticks = resolveTicks(lo, hi, yTickCount, yTicks)
    const yOf = (value: number) => pad.top + ((hi - value) / (hi - lo)) * plotHeight

    const hasBars = lines.some((line) => line.kind === 'bar')
    const slotWidth = plotWidth / rows.length
    const xOf = (index: number) =>
      hasBars
        ? pad.left + (index + 0.5) * slotWidth
        : rows.length === 1
          ? pad.left + plotWidth / 2
          : pad.left + (index / (rows.length - 1)) * plotWidth
    const indexOf = (label: string) => rows.findIndex((row) => row.label === label)
    const barWidth = Math.max(4, Math.min(18, slotWidth * 0.4))
    const zeroY = yOf(Math.min(Math.max(0, lo), hi))

    const forecastIndex = forecast ? indexOf(forecast.from) : -1
    const forecastX = forecastIndex < 0 ? null : xOf(forecastIndex) - (hasBars ? slotWidth / 2 : 0)

    /** Points per line, split into runs at gaps. */
    const runsFor = (lineIndex: number) => {
      const runs: Point[][] = []
      let current: Point[] = []
      values[lineIndex].forEach((value, index) => {
        if (value === null) {
          if (current.length > 0) runs.push(current)
          current = []
          return
        }
        current.push({ x: xOf(index), y: yOf(value), label: rows[index].label, value })
      })
      if (current.length > 0) runs.push(current)
      return runs
    }

    const legendItems: LegendItem[] = showLegend
      ? [
          ...lines.map((line) => ({
            name: line.name,
            color: line.color,
            shape: (line.kind === 'bar' ? 'box' : line.dashed ? 'dash' : 'line') as LegendItem['shape'],
          })),
          ...(referenceLines ?? [])
            .filter((line) => line.label && line.labelInLegend)
            .map((line) => ({
              name: line.label!,
              color: line.color ?? 'var(--muted-foreground)',
              shape: 'dash' as const,
            })),
        ]
      : []

    return (
      <div ref={ref} className={cn('w-full', showLegend && 'space-y-2', className)} {...props}>
        <svg
          className="h-full w-full overflow-visible"
          style={{ height }}
          viewBox={`0 0 ${CHART_WIDTH} ${height}`}
          role="img"
          aria-label="Line chart"
        >
          <defs>
            {lines.map((line, lineIndex) =>
              line.area ? (
                <linearGradient
                  key={line.dataKey}
                  id={`line-area-${gradientId}-${lineIndex}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={line.areaColor} stopOpacity={0.24} />
                  <stop offset="100%" stopColor={line.areaColor} stopOpacity={0.02} />
                </linearGradient>
              ) : null
            )}
          </defs>

          {forecastX !== null && (
            <rect
              x={forecastX}
              y={pad.top}
              width={Math.max(0, plotRight - forecastX)}
              height={plotHeight}
              fill={forecast?.color ?? 'var(--chart-6)'}
              fillOpacity={0.08}
            />
          )}

          {showGrid &&
            ticks.map((tick, tickIndex) => {
              const y = yOf(tick.value)
              return (
                <g key={tickIndex}>
                  <line
                    x1={pad.left}
                    x2={plotRight}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={1}
                  />
                  {showYAxisLabels && (
                    <text
                      x={pad.left - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize={11}
                      fill="var(--muted-foreground)"
                    >
                      {formatValue(tick.label)}
                    </text>
                  )}
                </g>
              )
            })}

          {lines.map((line, lineIndex) =>
            line.kind === 'bar'
              ? values[lineIndex].map((value, index) => {
                  if (value === null) return null
                  const y = yOf(value)
                  return (
                    <rect
                      key={`${line.dataKey}-${index}`}
                      x={xOf(index) - barWidth / 2}
                      y={Math.min(y, zeroY)}
                      width={barWidth}
                      height={Math.abs(zeroY - y)}
                      rx={2}
                      fill={line.color}
                    />
                  )
                })
              : null
          )}

          {(referenceLines ?? []).map((line, lineIndex) => {
            const y = yOf(line.value)
            const stroke = line.color ?? 'var(--muted-foreground)'
            return (
              <g key={`reference-${lineIndex}`}>
                <line x1={pad.left} x2={plotRight} y1={y} y2={y} stroke={stroke} strokeWidth={1.25} strokeDasharray="5 4" />
                {line.label && !line.labelInLegend && (
                  <text x={plotRight + 6} y={y + 4} fontSize={11} fill={stroke}>
                    {line.label}
                  </text>
                )}
                {line.showValueInAxisGutter && (
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize={11}
                    fontWeight={600}
                    fill={stroke}
                    stroke="var(--background)"
                    strokeWidth={4}
                    paintOrder="stroke"
                  >
                    {formatValue(line.value)}
                  </text>
                )}
              </g>
            )
          })}

          {lines.map((line, lineIndex) => {
            if (line.kind === 'bar') return null
            const runs = runsFor(lineIndex)
            const paths = runs.map((run) => (smooth ? buildSmoothPath(run) : buildLinePath(run)))
            const linePath = paths.join(' ')
            const areaPath = line.area
              ? runs.map((run, runIndex) => buildAreaPath(paths[runIndex], run, baselineY)).join(' ')
              : ''
            return (
              <g key={`line-${line.dataKey}-${lineIndex}`}>
                {areaPath && <path d={areaPath} fill={`url(#line-area-${gradientId}-${lineIndex})`} />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke={line.color}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={line.dashed ? '6 5' : undefined}
                  />
                )}
                {line.dot !== 'none' &&
                  runs.flat().map((point) =>
                    line.dot === 'filled' ? (
                      <circle key={`${point.label}-${point.x}`} cx={point.x} cy={point.y} r={3.5} fill={line.color} />
                    ) : (
                      <circle
                        key={`${point.label}-${point.x}`}
                        cx={point.x}
                        cy={point.y}
                        r={4}
                        fill="var(--background)"
                        stroke={line.color}
                        strokeWidth={2}
                      />
                    )
                  )}
              </g>
            )
          })}

          {(markers ?? []).map((marker, markerIndex) => {
            const index = indexOf(marker.at)
            if (index < 0) return null
            const x = xOf(index)
            const stroke = marker.color ?? 'var(--chart-4)'
            return (
              <g key={`marker-${markerIndex}`}>
                <line x1={x} x2={x} y1={pad.top} y2={baselineY} stroke={stroke} strokeWidth={1.5} strokeDasharray="3 3" />
                <circle cx={x} cy={pad.top} r={3} fill={stroke} />
                {marker.label && (
                  <text x={x + 6} y={pad.top + 12} fontSize={11} fontWeight={600} fill={stroke}>
                    {marker.label}
                  </text>
                )}
              </g>
            )
          })}

          {forecastX !== null && forecastLabel && (
            <g>
              <line
                x1={forecastX}
                x2={forecastX}
                y1={pad.top - 8}
                y2={baselineY}
                stroke="var(--muted-foreground)"
                strokeOpacity={0.5}
                strokeDasharray="3 3"
              />
              <rect
                x={forecastX - (forecastLabel.length * 6 + 16) / 2}
                y={pad.top - 28}
                width={forecastLabel.length * 6 + 16}
                height={20}
                rx={10}
                fill="var(--background)"
                stroke="var(--border)"
              />
              <text x={forecastX} y={pad.top - 14} textAnchor="middle" fontSize={11} fill="var(--muted-foreground)">
                {forecastLabel}
              </text>
            </g>
          )}

          {showXAxisLabels &&
            rows.map((row, index) => (
              <g key={`label-${row.label}-${index}`}>
                <text
                  x={xOf(index)}
                  y={baselineY + 18}
                  textAnchor="middle"
                  fontSize={11}
                  fill="var(--muted-foreground)"
                >
                  {row.label}
                </text>
                {subLabels && typeof row.sublabel === 'string' && (
                  <text x={xOf(index)} y={baselineY + 32} textAnchor="middle" fontSize={11} fill="var(--muted-foreground)">
                    {row.sublabel}
                  </text>
                )}
              </g>
            ))}
        </svg>

        {showLegend && <ChartLegendRow items={legendItems} />}
      </div>
    )
  }
)

LineChart.displayName = 'LineChart'
