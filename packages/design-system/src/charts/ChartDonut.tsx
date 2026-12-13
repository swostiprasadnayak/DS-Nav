import { useId, useMemo, type CSSProperties } from 'react'
import { Cell, Pie, PieChart } from 'recharts'
import { ChartColor, paletteColorAt } from './chart-colors'
import { toAnimationSetting, VISUALLY_HIDDEN } from './chart-layers'
import { ChartLegend, ChartLegendDirection, ChartLegendShape, type ChartLegendItem } from './ChartLegend'

/** What each legend line shows after its label. */
export const ChartDonutLegendValue = {
  /** The slice's value: "18". */
  Value: 'value',
  /** The slice's share of the whole: "45%". */
  Share: 'share',
  /** The value over the whole: "18/40" (read "18 of 40"). */
  OfTotal: 'of-total',
} as const
export type ChartDonutLegendValue = (typeof ChartDonutLegendValue)[keyof typeof ChartDonutLegendValue]

/** Where the legend sits against the ring. */
export const ChartDonutLegendPosition = {
  /** Under the ring, items side by side. */
  Bottom: 'bottom',
  /** Right of the ring, one item per line. */
  Right: 'right',
  /** Left of the ring, one item per line, the ring closing the row. */
  Left: 'left',
} as const
export type ChartDonutLegendPosition = (typeof ChartDonutLegendPosition)[keyof typeof ChartDonutLegendPosition]

export type ChartDonutSlice = {
  /** Stable identity for the slice. */
  key: string
  /** What the slice counts. */
  label: string
  /** Its size. Negative or non-finite values count as 0. */
  value: number
  /** Default: the family palette, by position. Name colours that mean something. */
  fill?: string
}

export type ChartDonutProps = {
  /** The parts, in ring order (clockwise from twelve o'clock). */
  slices: readonly ChartDonutSlice[]
  /** The chart's accessible name — what it shows, in a sentence fragment. */
  title: string
  /** A longer accessible description: the reading a sighted user takes from it. */
  description?: string
  /**
   * The whole the slices are parts of. Default: their sum. When it is more than the
   * sum, the rest of the ring is a grey track; less than the sum is ignored.
   */
  total?: number
  /** The centre figure. Default: the whole, through `formatValue`. */
  centerValue?: string
  /** A short line over the centre figure: what it counts. Default: none. */
  centerLabel?: string
  /** Formats the centre figure and the legend values. Default: "1,240". */
  formatValue?: (value: number) => string
  /** What each legend line shows after its label. Default: `ChartDonutLegendValue.Value`. */
  legendValue?: ChartDonutLegendValue
  /** Default: `ChartDonutLegendPosition.Bottom`. */
  legendPosition?: ChartDonutLegendPosition
  /** Set false when the page shows the parts its own way; they are still read to screen readers. Default: true. */
  showLegend?: boolean
  /** The ring's outer diameter, in px. Default: 168. */
  size?: number
  /** The ring's width, in px. Default: 18. */
  thickness?: number
  /**
   * How much of the circle the ring takes, from 0.25 to 1. Below 1 the ring opens at
   * the upper left, away from the centre figure. Default: 1, a full ring.
   */
  arc?: number
  /** Greys the ring, centre and legend and marks the chart busy. Default: false. */
  isLoading?: boolean
  /** Animates the slices in, honouring `prefers-reduced-motion`. Default: false. */
  isAnimated?: boolean
  className?: string
}

const DEFAULT_SIZE = 168
const DEFAULT_THICKNESS = 18
const MIN_ARC = 0.25
const MAX_ARC = 1
/** Twelve o'clock, in the chart library's degrees (anticlockwise from three o'clock). */
const TOP_ANGLE = 90
const FULL_TURN_DEGREES = 360
/** A hair of space between slices so their rounded ends read as separate parts. */
const SLICE_GAP_DEGREES = 2
const CENTER_INSET = 8
const LOADING_LABEL = 'Loading…'
const LOADING_LEGEND_ROWS = 3
const REST_KEY = '__chart-donut-rest__'
const PERCENT = 100

const NUMBER_FORMAT = new Intl.NumberFormat('en-US')
const defaultFormatValue = (value: number) => NUMBER_FORMAT.format(value)

const TABULAR_NUMBERS: CSSProperties = { fontVariantNumeric: 'tabular-nums' }

/** A value as the ring counts it: negative and non-finite values are 0. */
function countedValue(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0
}

function clampArc(arc: number): number {
  if (!Number.isFinite(arc)) return MAX_ARC
  return Math.min(MAX_ARC, Math.max(MIN_ARC, arc))
}

function shareText(value: number, whole: number): string {
  return `${whole > 0 ? Math.round((value / whole) * PERCENT) : 0}%`
}

type RingSegment = { key: string; value: number; fill: string }

/** A grey block standing in for text while the chart loads. */
function LoadingBar({ width, height }: { width: number; height: number }) {
  return <span aria-hidden style={{ display: 'block', width, height, borderRadius: 4, background: 'var(--muted)' }} />
}

/**
 * A part-to-whole ring: the parts as slices clockwise from twelve o'clock, a figure
 * in the middle (the whole, by default) and a legend that gives each part's value.
 * Screen readers get the ring as one image named by `title` and the centre figure,
 * then the parts as a list — kept, visually hidden, when the legend is off.
 */
export function ChartDonut({
  slices,
  title,
  description,
  total,
  centerValue,
  centerLabel,
  formatValue = defaultFormatValue,
  legendValue = ChartDonutLegendValue.Value,
  legendPosition = ChartDonutLegendPosition.Bottom,
  showLegend = true,
  size = DEFAULT_SIZE,
  thickness = DEFAULT_THICKNESS,
  arc = MAX_ARC,
  isLoading = false,
  isAnimated = false,
  className,
}: ChartDonutProps) {
  const descriptionId = useId()
  const sweep = clampArc(arc) * FULL_TURN_DEGREES
  const outerRadius = size / 2
  const innerRadius = Math.max(0, outerRadius - thickness)

  const parts = useMemo(
    () =>
      slices.map((slice, index) => ({
        key: slice.key,
        label: slice.label,
        value: countedValue(slice.value),
        fill: slice.fill ?? paletteColorAt(index),
      })),
    [slices],
  )
  const partsSum = parts.reduce((sum, part) => sum + part.value, 0)
  const whole = Math.max(partsSum, total != null && Number.isFinite(total) ? total : 0)

  const segments = useMemo<RingSegment[]>(() => {
    if (isLoading || whole <= 0) return [{ key: REST_KEY, value: 1, fill: ChartColor.Grid }]
    const drawn = parts.filter((part) => part.value > 0)
    const rest = whole - partsSum
    return rest > 0 ? [...drawn, { key: REST_KEY, value: rest, fill: ChartColor.Grid }] : drawn
  }, [isLoading, parts, partsSum, whole])

  const shownCenterValue = centerValue ?? formatValue(whole)
  const centerWidth = Math.max(0, innerRadius * 2 - CENTER_INSET * 2)
  const ringName = [title, [shownCenterValue, centerLabel].filter(Boolean).join(' ')].join('. ')

  const legendItems: ChartLegendItem[] = parts.map((part) => ({
    key: part.key,
    label: part.label,
    fill: part.fill,
    shape: ChartLegendShape.Dot,
    value: legendValueNode(part.value, whole, legendValue, formatValue),
  }))
  const isLegendBeside = legendPosition !== ChartDonutLegendPosition.Bottom

  const ring = (
    <div
      role="img"
      aria-label={isLoading ? `${title}. ${LOADING_LABEL}` : ringName}
      aria-describedby={description ? descriptionId : undefined}
      className="ds-chart-donut__ring"
      // Nothing in the ring reacts to the pointer, and the chart library leaves its sectors
      // focusable by script (tabindex -1): no pointer events, so a click can't focus one.
      style={{ position: 'relative', flexShrink: 0, width: size, height: size, pointerEvents: 'none' }}
    >
      <PieChart width={size} height={size} margin={{ top: 0, right: 0, bottom: 0, left: 0 }} accessibilityLayer={false}>
        <Pie
          data={segments}
          dataKey="value"
          nameKey="key"
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={TOP_ANGLE}
          endAngle={TOP_ANGLE - sweep}
          paddingAngle={segments.length > 1 ? SLICE_GAP_DEGREES : 0}
          cornerRadius={thickness / 2}
          stroke="none"
          rootTabIndex={-1}
          isAnimationActive={toAnimationSetting(isAnimated && !isLoading)}
        >
          {segments.map((segment) => (
            <Cell key={segment.key} fill={segment.fill} />
          ))}
        </Pie>
      </PieChart>
      <div
        className="ds-chart-donut__center"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          pointerEvents: 'none',
          textAlign: 'center',
        }}
      >
        {isLoading ? (
          <>
            {centerLabel && <LoadingBar width={Math.min(56, centerWidth)} height={12} />}
            <LoadingBar width={Math.min(48, centerWidth)} height={24} />
          </>
        ) : (
          <>
            {centerLabel && (
              <span
                title={centerLabel}
                style={{
                  maxWidth: centerWidth,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: 12,
                  lineHeight: '16px',
                  color: ChartColor.AxisText,
                }}
              >
                {centerLabel}
              </span>
            )}
            <span
              style={{
                maxWidth: centerWidth,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: ChartColor.TextStrong,
                ...TABULAR_NUMBERS,
              }}
            >
              {shownCenterValue}
            </span>
          </>
        )}
      </div>
    </div>
  )

  const legendDirection = isLegendBeside ? ChartLegendDirection.Column : ChartLegendDirection.Row
  const legend = isLoading ? (
    <div
      aria-hidden
      className="ds-chart-donut__legend"
      style={{ display: 'flex', flexDirection: isLegendBeside ? 'column' : 'row', gap: isLegendBeside ? 10 : 14 }}
    >
      {Array.from({ length: Math.max(1, Math.min(parts.length || LOADING_LEGEND_ROWS, LOADING_LEGEND_ROWS)) }, (_, row) => (
        <LoadingBar key={row} width={isLegendBeside ? 140 : 72} height={12} />
      ))}
    </div>
  ) : (
    <div
      className="ds-chart-donut__legend"
      style={isLegendBeside ? { flex: '1 1 auto', minWidth: 0, maxWidth: 240 } : { width: '100%' }}
    >
      <ChartLegend
        items={legendItems}
        direction={legendDirection}
        justify={isLegendBeside ? 'flex-start' : 'center'}
        itemGap={isLegendBeside ? 10 : 14}
        swatchSize={8}
      />
    </div>
  )

  return (
    <div
      className={className}
      aria-busy={isLoading || undefined}
      style={{
        display: 'flex',
        flexDirection: isLegendBeside ? 'row' : 'column',
        alignItems: 'center',
        gap: 16,
        minWidth: 0,
      }}
    >
      {description && (
        <span id={descriptionId} style={VISUALLY_HIDDEN}>
          {description}
        </span>
      )}
      {legendPosition === ChartDonutLegendPosition.Left && showLegend && legend}
      {ring}
      {legendPosition !== ChartDonutLegendPosition.Left && showLegend && legend}
      {!showLegend && !isLoading && (
        <div style={VISUALLY_HIDDEN}>
          <ChartLegend items={legendItems} direction={ChartLegendDirection.Column} />
        </div>
      )}
    </div>
  )
}

/** The figure after a legend label, with words a screen reader can say for "18/40". */
function legendValueNode(
  value: number,
  whole: number,
  legendValue: ChartDonutLegendValue,
  formatValue: (value: number) => string,
) {
  if (legendValue === ChartDonutLegendValue.Share) return shareText(value, whole)
  if (legendValue === ChartDonutLegendValue.OfTotal) {
    return (
      <>
        <span aria-hidden>{`${formatValue(value)}/${formatValue(whole)}`}</span>
        <span style={VISUALLY_HIDDEN}>{`${formatValue(value)} of ${formatValue(whole)}`}</span>
      </>
    )
  }
  return formatValue(value)
}
