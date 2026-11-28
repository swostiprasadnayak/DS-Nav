"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * What the figure says, as its colour.
 *   neutral  — the primary text colour
 *   positive — a vivid green (`--text-success-vivid`, #10b981)
 *   warning  — a deep amber (`--text-warning-dark`, #92400e)
 *   critical — the danger red (`--text-danger-vivid`, #dc2626): a figure that is wrong as it stands (unmet need, over a limit)
 */
export type KpiFigureTileTone = 'neutral' | 'positive' | 'warning' | 'critical'

/** The figure's colour per tone. */
const KPI_FIGURE_TILE_VALUE_COLOR: Readonly<Record<KpiFigureTileTone, string>> = {
  neutral: 'var(--text-primary)',
  positive: 'var(--text-success-vivid, #10b981)',
  warning: 'var(--text-warning-dark, #92400e)',
  critical: 'var(--text-danger-vivid, #dc2626)',
}

/** What a loading tile shows in place of its figure. */
const LOADING_VALUE = '…'

const OPEN_KEYS = new Set(['Enter', ' '])

export interface KpiFigureTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The figure's name: 13/600, one truncated line (whole on hover). */
  label: string
  /** The figure, formatted: 24/600, tabular. */
  value: string
  /** One truncated 12px line under the figure (whole on hover). */
  foot: string
  /** The figure's colour. Default 'neutral'. */
  tone?: KpiFigureTileTone
  /**
   * The tile a row of figures turns on: an iris wash fading out under the
   * figure and an iris edge. Separate from `tone` on purpose. Default false.
   */
  isLead?: boolean
  /**
   * Opens what the figure counts. Given, the tile is a button (Enter / Space
   * too) named "label: value", with a pointer, a hover edge and shadow, and a
   * focus ring.
   */
  onOpen?: () => void
  /**
   * The figure is being read: "…" in its place, no foot, `aria-busy`. A loading
   * tile keeps its hover look but does not open. Default false.
   */
  isLoading?: boolean
}

/**
 * One figure in a row of figures: its name, the figure (coloured by `tone`), a
 * line under it, on a bordered 12px-radius tile. Optionally the lead tile, and
 * optionally a button that opens what it counts.
 */
const KpiFigureTile = React.forwardRef<HTMLDivElement, KpiFigureTileProps>(
  (
    { label, value, foot, tone = 'neutral', isLead = false, onOpen, isLoading = false, className, ...props },
    ref,
  ) => {
    const isOpenable = onOpen !== undefined
    const shownValue = isLoading ? LOADING_VALUE : value
    const shownFoot = isLoading ? '' : foot
    const actionProps: React.HTMLAttributes<HTMLDivElement> =
      onOpen && !isLoading
        ? {
            role: 'button',
            tabIndex: 0,
            'aria-label': `${label}: ${value}`,
            onClick: onOpen,
            onKeyDown: (event) => {
              if (!OPEN_KEYS.has(event.key)) return
              event.preventDefault()
              onOpen()
            },
          }
        : {}
    return (
      <div
        ref={ref}
        className={cn(
          'ds-kpi-figure-tile',
          isLead && 'ds-kpi-figure-tile--lead',
          isOpenable && 'ds-kpi-figure-tile--openable',
          className,
        )}
        aria-busy={isLoading || undefined}
        {...actionProps}
        {...props}
      >
        <span className="truncate" title={label} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
          {label}
        </span>
        <span
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: KPI_FIGURE_TILE_VALUE_COLOR[tone],
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {shownValue}
        </span>
        <span className="truncate" title={shownFoot} style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
          {shownFoot}
        </span>
      </div>
    )
  },
)
KpiFigureTile.displayName = 'KpiFigureTile'

export { KpiFigureTile }
