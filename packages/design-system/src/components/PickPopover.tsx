"use client"
import * as React from 'react'
import { CaretDown, Check, MagnifyingGlass } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Popover } from './ui/Popover'

/** Below this many options there is nothing to change to, so the box only names the current one. */
const DEFAULT_MINIMUM_OPTION_COUNT = 2
/** Panel content width (px). */
const PANEL_WIDTH = 360
/** Panel content height cap (px); the options scroll inside it. */
const PANEL_MAX_HEIGHT = 420
/** Trigger chevron and option check size (px). */
const MARK_SIZE = 14

export interface PickPopoverOption {
  /** Stable value; `onPick` receives it. */
  value: string
  /** First line, 14/500. Searched. */
  label: string
  /** Second line, 12px secondary. Searched too. */
  caption?: string
  /** A mark before the lines (an avatar, a swatch). */
  leading?: React.ReactNode
}

export interface PickPopoverProps {
  /** What the box shows: the current option's mark and lines, as the caller draws them. */
  children: React.ReactNode
  /** The options to change to. */
  options: readonly PickPopoverOption[]
  /** The current option's value; it carries the check. */
  value: string
  /** A different option was picked (the current one only closes the panel). */
  onPick: (value: string) => void
  /** The box's tooltip and the panel's accessible name: "Change the store". */
  label: string
  /** The search field's placeholder and accessible name: "Search store". */
  searchLabel: string
  /** The option list's accessible name: "stores". */
  listLabel: string
  /** Shown when the search matches nothing: "No store matches". */
  noMatchLabel: string
  /**
   * The box only names the current option (no chevron, no panel). Default: when
   * there are fewer than two options.
   */
  isStatic?: boolean
  /** Extra class on the box. */
  className?: string
}

/**
 * A bordered 48px box naming the current choice — a mark and two lines, then a
 * chevron — that opens a 360px panel to change it: a search field over a list
 * of options (mark, label, caption, a check on the current one). The box lifts
 * on hover, rings while open or focused and gives a little under the press (no
 * movement under `prefers-reduced-motion`). With fewer than two options it only
 * names the current one.
 */
function PickPopover({
  children,
  options,
  value,
  onPick,
  label,
  searchLabel,
  listLabel,
  noMatchLabel,
  isStatic = options.length < DEFAULT_MINIMUM_OPTION_COUNT,
  className,
}: PickPopoverProps) {
  const [search, setSearch] = React.useState('')
  if (isStatic) return <span className={cn('ds-pick-popover', 'ds-pick-popover--static', className)}>{children}</span>

  const needle = search.trim().toLowerCase()
  const shownOptions = options.filter(
    (option) => !needle || `${option.label} ${option.caption ?? ''}`.toLowerCase().includes(needle),
  )
  return (
    <Popover
      align="start"
      label={label}
      trigger={({ triggerProps, open }) => {
        const { ref, onClick: togglePanel, ...restTriggerProps } = triggerProps
        return (
          <button
            ref={ref}
            {...restTriggerProps}
            type="button"
            className={cn('ds-pick-popover', className)}
            aria-expanded={open}
            title={label}
            onClick={() => {
              setSearch('')
              togglePanel()
            }}
          >
            {children}
            <CaretDown size={MARK_SIZE} weight="bold" className="ds-pick-popover__chevron" />
          </button>
        )
      }}
    >
      {({ close }) => (
        <div className="ds-pick-popover__panel" style={{ width: PANEL_WIDTH, maxHeight: PANEL_MAX_HEIGHT }}>
          <label className="ds-pick-popover__search">
            <MagnifyingGlass size={MARK_SIZE} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={searchLabel}
              aria-label={searchLabel}
            />
          </label>
          <div role="listbox" aria-label={listLabel} className="ds-pick-popover__options">
            {shownOptions.length ? (
              shownOptions.map((option) => {
                const isCurrent = option.value === value
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isCurrent}
                    className="ds-pick-popover__option"
                    onClick={() => {
                      close()
                      if (!isCurrent) onPick(option.value)
                    }}
                  >
                    {option.leading}
                    <span className="ds-pick-popover__lines">
                      <span className="ds-pick-popover__label">{option.label}</span>
                      {option.caption && <span className="ds-pick-popover__caption">{option.caption}</span>}
                    </span>
                    <span className="ds-pick-popover__check">
                      {isCurrent && <Check size={MARK_SIZE} weight="bold" />}
                    </span>
                  </button>
                )
              })
            ) : (
              <span className="ds-pick-popover__no-match">{noMatchLabel}</span>
            )}
          </div>
        </div>
      )}
    </Popover>
  )
}

export { PickPopover }
