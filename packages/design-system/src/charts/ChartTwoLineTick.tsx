import type { ReactNode } from 'react'
import { ChartColor } from './chart-colors'

export type ChartTwoLineTickProps = {
  /** The tick's anchor point, as handed to `renderTick`. */
  x: number
  y: number
  /** The first, emphasised line (usually the category). */
  primaryLabel: ReactNode
  /** The smaller line under it (e.g. what the category covers). */
  secondaryLabel?: ReactNode
  /** Default: `ChartColor.TextStrong`. */
  primaryColor?: string
  /** Default: `ChartColor.AxisText`. */
  secondaryColor?: string
}

/**
 * A category tick in two lines — the category over a short explanation of it. Give the
 * category axis `height: 40` so both lines fit.
 */
export function ChartTwoLineTick({
  x,
  y,
  primaryLabel,
  secondaryLabel,
  primaryColor = ChartColor.TextStrong,
  secondaryColor = ChartColor.AxisText,
}: ChartTwoLineTickProps) {
  return (
    <g transform={`translate(${x},${y})`}>
      <text textAnchor="middle" dy={14} style={{ fontSize: 12, fontWeight: 600, fill: primaryColor }}>
        {primaryLabel}
      </text>
      {secondaryLabel != null && (
        <text textAnchor="middle" dy={29} style={{ fontSize: 11, fill: secondaryColor }}>
          {secondaryLabel}
        </text>
      )}
    </g>
  )
}
