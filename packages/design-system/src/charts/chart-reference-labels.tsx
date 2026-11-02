import type { ReactNode } from 'react'
import { usePlotArea, useYAxisScale } from 'recharts'
import { ChartColor } from './chart-colors'
import type { ChartViewBox } from './chart-types'

/** Gap between the plot's left edge and a gutter value's right edge, in px. */
const GUTTER_VALUE_OFFSET = 6
/** Closest two gutter values may sit vertically before the lower one is nudged down, in px. */
const GUTTER_VALUE_MINIMUM_SPACING = 13
/** Shifts a gutter value so its glyphs centre on the line. */
const GUTTER_VALUE_BASELINE_SHIFT = 4

export type GutterValue = { value: number; color: string }

/**
 * Reference values printed in the value-axis gutter, colour-matched to their lines.
 * Values that would overlap are pushed down, top to bottom, until they clear.
 */
export function ReferenceValuesInAxisGutter({ values }: { values: readonly GutterValue[] }) {
  const valueScale = useYAxisScale()
  const plotArea = usePlotArea()
  if (!valueScale || !plotArea || values.length === 0) return null

  const placed = values
    .map((item) => ({ ...item, y: Number(valueScale(item.value)) }))
    .sort((above, below) => above.y - below.y)
  for (let index = 1; index < placed.length; index++) {
    const lowestClearY = placed[index - 1].y + GUTTER_VALUE_MINIMUM_SPACING
    if (placed[index].y < lowestClearY) placed[index].y = lowestClearY
  }

  const x = plotArea.x - GUTTER_VALUE_OFFSET
  return (
    <g>
      {placed.map((item) => (
        <text
          key={`${item.value}-${item.color}`}
          x={x}
          y={item.y + GUTTER_VALUE_BASELINE_SHIFT}
          textAnchor="end"
          fontSize={11}
          fontWeight={600}
          style={{ fill: item.color }}
        >
          {item.value}
        </text>
      ))}
    </g>
  )
}

/**
 * Hands the chart library's label `viewBox` to a render-prop. Used as an element so the
 * library clones it with the line's or area's geometry.
 */
export function ReferenceLabelSlot({
  viewBox,
  render,
}: {
  viewBox?: Partial<ChartViewBox>
  render: (viewBox: ChartViewBox) => ReactNode
}) {
  if (!viewBox || viewBox.x == null || viewBox.y == null) return null
  return <>{render({ x: viewBox.x, y: viewBox.y, width: viewBox.width ?? 0, height: viewBox.height ?? 0 })}</>
}

/** How far above the plot's top edge a caption sits, in px. */
const CAPTION_RISE = 22

export const ChartReferenceCaptionAlign = {
  Start: 'start',
  Middle: 'middle',
} as const
export type ChartReferenceCaptionAlign = (typeof ChartReferenceCaptionAlign)[keyof typeof ChartReferenceCaptionAlign]

export type ChartReferenceCaptionProps = {
  viewBox: ChartViewBox
  text: string
  /** Default: `ChartReferenceCaptionAlign.Start`. */
  align?: ChartReferenceCaptionAlign
  /** Default: `ChartColor.AxisText`. */
  color?: string
}

/** A caption above a reference area, e.g. "Forecast (8 wk)". Needs top margin to show. */
export function ChartReferenceCaption({
  viewBox,
  text,
  align = ChartReferenceCaptionAlign.Start,
  color = ChartColor.AxisText,
}: ChartReferenceCaptionProps) {
  const x = align === ChartReferenceCaptionAlign.Start ? viewBox.x + 2 : viewBox.x + viewBox.width / 2
  return (
    <text x={x} y={viewBox.y - CAPTION_RISE} textAnchor={align} fontSize={12} style={{ fill: color }}>
      {text}
    </text>
  )
}

const PILL_DEFAULT_WIDTH = 82
const PILL_HEIGHT = 20
/** How far above the plot's top edge the pill's stem starts, in px. */
const PILL_RISE = 26

export type ChartReferencePillProps = {
  viewBox: ChartViewBox
  text: string
  /** Default: 82. */
  width?: number
}

/** A rounded pill on a dashed stem above a vertical reference line, e.g. "Now · 31 Oct". Needs top margin. */
export function ChartReferencePill({ viewBox, text, width = PILL_DEFAULT_WIDTH }: ChartReferencePillProps) {
  return (
    <g transform={`translate(${viewBox.x}, ${viewBox.y - PILL_RISE})`}>
      <line x1={0} x2={0} y1={PILL_HEIGHT / 2} y2={PILL_RISE} strokeDasharray="4 4" strokeWidth={1} style={{ stroke: ChartColor.AxisLine }} />
      <rect
        x={-width / 2}
        y={-PILL_HEIGHT / 2}
        width={width}
        height={PILL_HEIGHT}
        rx={PILL_HEIGHT / 2}
        style={{ fill: ChartColor.Surface, stroke: ChartColor.AxisLine }}
      />
      <text x={0} y={4} textAnchor="middle" fontSize={11} style={{ fill: ChartColor.AxisText }}>
        {text}
      </text>
    </g>
  )
}
