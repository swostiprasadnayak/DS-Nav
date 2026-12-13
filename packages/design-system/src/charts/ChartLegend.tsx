import type { CSSProperties, ReactNode } from 'react'
import { ChartColor } from './chart-colors'
import { fillToCssBackground } from './chart-fills'
import type { ChartFill } from './chart-types'

export const ChartLegendShape = {
  /** A rounded square — for bars and areas. */
  Square: 'square',
  /** A short 2px stroke — for lines. */
  Line: 'line',
  /** A round dot — for donut slices. */
  Dot: 'dot',
} as const
export type ChartLegendShape = (typeof ChartLegendShape)[keyof typeof ChartLegendShape]

export const ChartLegendDirection = {
  /** Items side by side, wrapping. */
  Row: 'row',
  /** One item per line, each figure at the line's end. */
  Column: 'column',
} as const
export type ChartLegendDirection = (typeof ChartLegendDirection)[keyof typeof ChartLegendDirection]

export type ChartLegendItem = {
  /** Stable identity for the item. */
  key: string
  label: ReactNode
  /** The series' fill; a pattern fill draws its texture in the swatch too. */
  fill: ChartFill
  /** Default: `ChartLegendShape.Square`. */
  shape?: ChartLegendShape
  /**
   * A figure after the label, in strong tabular text — a donut slice's value.
   * In a column it sits at the line's end. Default: none.
   */
  value?: ReactNode
}

export type ChartLegendProps = {
  items: readonly ChartLegendItem[]
  /** Swatch width (and square height), in px. Default: 10. */
  swatchSize?: number
  /** Space between items, in px. Default: 14. */
  itemGap?: number
  /** Default: `'flex-start'`. */
  justify?: 'flex-start' | 'flex-end' | 'center'
  /** Default: `ChartLegendDirection.Row`. */
  direction?: ChartLegendDirection
  className?: string
}

const LINE_SWATCH_THICKNESS = 2
/** Space between a label and its figure at the end of a column line, in px. */
const COLUMN_VALUE_GAP = 12

const ROW_ITEM_STYLE: CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 6 }
const COLUMN_ITEM_STYLE: CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }

const VALUE_STYLE: CSSProperties = {
  fontWeight: 600,
  color: ChartColor.TextStrong,
  fontVariantNumeric: 'tabular-nums',
  whiteSpace: 'nowrap',
}

const SQUARE_SWATCH_RADIUS = 2

function swatchRadius(shape: ChartLegendShape | undefined): number | string {
  if (shape === ChartLegendShape.Line) return 0
  if (shape === ChartLegendShape.Dot) return '50%'
  return SQUARE_SWATCH_RADIUS
}

/** A chart key drawn as HTML beside the chart: a swatch and its words per series, and optionally its figure. */
export function ChartLegend({
  items,
  swatchSize = 10,
  itemGap = 14,
  justify = 'flex-start',
  direction = ChartLegendDirection.Row,
  className,
}: ChartLegendProps) {
  const isColumn = direction === ChartLegendDirection.Column
  return (
    <ul
      className={className}
      style={{
        display: 'flex',
        flexDirection: isColumn ? 'column' : 'row',
        flexWrap: isColumn ? 'nowrap' : 'wrap',
        alignItems: isColumn ? 'stretch' : 'center',
        justifyContent: justify,
        gap: itemGap,
        margin: 0,
        padding: 0,
        listStyle: 'none',
        fontSize: 12,
        color: ChartColor.AxisText,
      }}
    >
      {items.map((item) => {
        const isLine = item.shape === ChartLegendShape.Line
        return (
          <li key={item.key} style={isColumn ? COLUMN_ITEM_STYLE : ROW_ITEM_STYLE}>
            <span
              aria-hidden
              style={{
                flexShrink: 0,
                width: swatchSize,
                height: isLine ? LINE_SWATCH_THICKNESS : swatchSize,
                borderRadius: swatchRadius(item.shape),
                background: fillToCssBackground(item.fill),
              }}
            />
            <span style={item.value != null ? { minWidth: 0, overflowWrap: 'anywhere' } : undefined}>{item.label}</span>
            {item.value != null && (
              <span style={isColumn ? { ...VALUE_STYLE, marginLeft: 'auto', paddingLeft: COLUMN_VALUE_GAP } : VALUE_STYLE}>
                {item.value}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
