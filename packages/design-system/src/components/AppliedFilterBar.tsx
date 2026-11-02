"use client"
import * as React from 'react'
import { X } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * How the band draws its chips.
 *   default — TableShell's applied-filters band: "Filtered by:", 6px-radius white
 *             chips in 13px text with a small cross, a link-coloured "Clear All".
 *   pill    — full-round 28px chips on a quiet fill in 12/500 text, each split
 *             into an open part and a cross part with their own hover, a ghost
 *             "Clear all" button; 10px above the chips.
 */
export type AppliedFilterBarAppearance = 'default' | 'pill'

/** The words each appearance uses unless told otherwise. */
const APPEARANCE_WORDING: Readonly<
  Record<AppliedFilterBarAppearance, { label: string; clearAllLabel: string }>
> = {
  default: { label: 'Filtered by:', clearAllLabel: 'Clear All' },
  pill: { label: 'Filtered by', clearAllLabel: 'Clear all' },
}

/** Extra attributes for a chip's open button, `data-*` included. */
export type AppliedFilterChipOpenButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  Partial<Record<`data-${string}`, string>>

export interface AppliedFilterChip {
  /** Stable key for the chip. */
  id: string
  /** The filter as a statement: "Platform is Neutra". */
  label: string
  /**
   * Opens whatever edits the filter. `pill` only: the chip's text becomes a
   * button with this action (titled `openTitle`).
   */
  onOpen?: () => void
  /** Hover title of the open part. Default: the label. */
  openTitle?: string
  /** Extra attributes on the open part (e.g. a `data-*` marker an outside-click handler reads). */
  openButtonProps?: AppliedFilterChipOpenButtonProps
  /** Takes the filter off. */
  onRemove: () => void
  /** The cross's accessible name. Default "Remove <label>". */
  removeLabel?: string
}

export interface AppliedFilterBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The filters on, one chip each. The band draws nothing while this is empty. */
  chips: readonly AppliedFilterChip[]
  /** Takes every filter off. */
  onClearAll: () => void
  /** Chip style. Default 'default'. */
  appearance?: AppliedFilterBarAppearance
  /** The words before the chips. Default "Filtered by:" ('default') / "Filtered by" ('pill'). */
  label?: string
  /** The clear button's text. Default "Clear All" ('default') / "Clear all" ('pill'). */
  clearAllLabel?: string
}

/**
 * The filters on, in a band of their own: a label, one chip per filter (each
 * with a cross that takes it off) and a button that takes them all off. A
 * `role="group"`; name it with `aria-label` ("Filters on"). Renders nothing
 * while no filter is on.
 */
const AppliedFilterBar = React.forwardRef<HTMLDivElement, AppliedFilterBarProps>(
  ({ chips, onClearAll, appearance = 'default', label, clearAllLabel, className, ...props }, ref) => {
    if (chips.length === 0) return null
    const wording = APPEARANCE_WORDING[appearance]
    const shownLabel = label ?? wording.label
    const shownClearAllLabel = clearAllLabel ?? wording.clearAllLabel

    if (appearance === 'pill') {
      return (
        <div ref={ref} role="group" className={cn('ds-applied-filter-bar--pill', className)} {...props}>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)' }}>{shownLabel}</span>
          {chips.map((chip) => (
            <span key={chip.id} className="ds-applied-filter-chip">
              {chip.onOpen ? (
                <button
                  {...chip.openButtonProps}
                  type="button"
                  className="ds-applied-filter-chip__open"
                  title={chip.openTitle ?? chip.label}
                  onClick={chip.onOpen}
                >
                  <span className="truncate">{chip.label}</span>
                </button>
              ) : (
                <span className="ds-applied-filter-chip__open ds-applied-filter-chip__open--static" title={chip.label}>
                  <span className="truncate">{chip.label}</span>
                </span>
              )}
              <button
                type="button"
                className="ds-applied-filter-chip__remove"
                aria-label={chip.removeLabel ?? `Remove ${chip.label}`}
                title="Remove"
                onClick={chip.onRemove}
              >
                <X size={12} weight="bold" />
              </button>
            </span>
          ))}
          <Button variant="ghost" size="sm" onClick={onClearAll}>
            {shownClearAllLabel}
          </Button>
        </div>
      )
    }

    return (
      <div
        ref={ref}
        role="group"
        className={cn(
          'flex flex-wrap items-center gap-2 px-4 py-3 border-b border-[var(--border-light)] shrink-0',
          className,
        )}
        {...props}
      >
        <span className="text-sm text-[var(--text-secondary)]">{shownLabel}</span>
        {chips.map((chip) => (
          <span
            key={chip.id}
            className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border-default,#e4e4e7)] bg-[var(--surface-base,#ffffff)] py-0.5 pl-2.5 pr-1 text-[13px] text-[var(--text-primary)]"
          >
            <span>{chip.label}</span>
            <button
              type="button"
              aria-label={chip.removeLabel ?? `Remove ${chip.label}`}
              onClick={chip.onRemove}
              className="inline-flex items-center justify-center rounded-sm p-0.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <X size={12} weight="bold" />
            </button>
          </span>
        ))}
        <button
          type="button"
          onClick={onClearAll}
          className="ml-1 text-sm font-medium text-[var(--info-strong,#005b89)] transition-opacity hover:opacity-70"
        >
          {shownClearAllLabel}
        </button>
      </div>
    )
  },
)
AppliedFilterBar.displayName = 'AppliedFilterBar'

export { AppliedFilterBar }
