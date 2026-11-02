import type { ReactNode } from 'react'
import { ChartColor } from './chart-colors'
import { fillToCssBackground } from './chart-fills'
import type { ChartFill } from './chart-types'

export const ChartLegendShape = {
  /** A rounded square — for bars and areas. */
  Square: 'square',
  /** A short 2px stroke — for lines. */
  Line: 'line',
} as const
export type ChartLegendShape = (typeof ChartLegendShape)[keyof typeof ChartLegendShape]

export type ChartLegendItem = {
  /** Stable identity for the item. */
  key: string
  label: ReactNode
  /** The series' fill; a pattern fill draws its texture in the swatch too. */
  fill: ChartFill
  /** Default: `ChartLegendShape.Square`. */
  shape?: ChartLegendShape
}

export type ChartLegendProps = {
  items: readonly ChartLegendItem[]
  /** Swatch width (and square height), in px. Default: 10. */
  swatchSize?: number
  /** Space between items, in px. Default: 14. */
  itemGap?: number
  /** Default: `'flex-start'`. */
  justify?: 'flex-start' | 'flex-end' | 'center'
  className?: string
}

const LINE_SWATCH_THICKNESS = 2

/** A chart key drawn as HTML beside the chart: a swatch and its words per series. */
export function ChartLegend({ items, swatchSize = 10, itemGap = 14, justify = 'flex-start', className }: ChartLegendProps) {
  return (
    <ul
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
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
          <li key={item.key} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span
              aria-hidden
              style={{
                flexShrink: 0,
                width: swatchSize,
                height: isLine ? LINE_SWATCH_THICKNESS : swatchSize,
                borderRadius: isLine ? 0 : 2,
                background: fillToCssBackground(item.fill),
              }}
            />
            <span>{item.label}</span>
          </li>
        )
      })}
    </ul>
  )
}
