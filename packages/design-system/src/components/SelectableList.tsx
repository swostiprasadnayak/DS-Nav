"use client"
import * as React from 'react'
import { Info } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Popover } from './ui/Popover'

/**
 * How the rows are drawn.
 *   divided — full-width rows on a hairline divider; the selected row takes a
 *             soft blue fill. The master/detail list panes' look.
 *   inset   — rounded rows inside a padded body; a quiet hover, and the selected
 *             row lifted as a filled card on a 1px ring, fading in.
 */
export type SelectableListAppearance = 'divided' | 'inset'

/** Default scroll height of the list (px) — the list panes' height. */
const DEFAULT_SELECTABLE_LIST_MAX_HEIGHT = 640

const ITEM_SELECTOR = '[data-selectable-list-item]:not(:disabled)'

/** The details popover beside a row: its width, the gap to the row, and the margin kept from the window's edges (px). */
const DETAILS_POPOVER_WIDTH = 300
const DETAILS_POPOVER_ROW_GAP = 12
const DETAILS_POPOVER_WINDOW_MARGIN = 8
const DETAILS_POPOVER_PADDING = 12
const DETAILS_POPOVER_RADIUS = 10
/** Above the page's sticky headings and the list's own layers. */
const DETAILS_POPOVER_Z_INDEX = 80
/** The info button's hover text. */
const DETAILS_BUTTON_TITLE = 'Details'
/** Width of the serial-number column in the leading slot (px). */
const SERIAL_NUMBER_WIDTH = 22

interface SelectableListContextValue {
  selectedId: string | null
  appearance: SelectableListAppearance
  selectItem: (itemId: string) => void
}

const SelectableListContext = React.createContext<SelectableListContextValue | null>(null)

function useSelectableListContext(): SelectableListContextValue {
  const context = React.useContext(SelectableListContext)
  if (!context) {
    throw new Error('SelectableListItem must be rendered inside a SelectableList.')
  }
  return context
}

export interface SelectableListProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  /** The selected item's `itemId`, or null when none is selected. */
  selectedId: string | null
  /** Called with an item's `itemId` when it is clicked or activated with Enter / Space. */
  onSelect: (itemId: string) => void
  /** Row style. Default 'divided'. */
  appearance?: SelectableListAppearance
  /** The list's scroll height; the rows scroll inside it. Default 640 (px). Pass 'none' to let the list grow. */
  maxHeight?: number | string
  /** A muted line under the list — a count, "First 50 of 2,000 — search to narrow". */
  footer?: React.ReactNode
  /**
   * Show the new selection at once and run `onSelect` as a React transition, so a
   * heavy detail pane re-renders without holding up the row's highlight. If the
   * caller does not move `selectedId` to the item (a toggle off, say), the
   * highlight settles on whatever `selectedId` becomes. Default false.
   */
  shouldDeferSelection?: boolean
  /** `SelectableListItem`s. */
  children: React.ReactNode
}

const NAVIGATION_KEYS = new Set(['ArrowDown', 'ArrowUp', 'Home', 'End'])

/** The index focus moves to for a navigation key, held to the list's ends. */
function nextFocusIndex(key: string, currentIndex: number, itemCount: number): number {
  if (key === 'Home') return 0
  if (key === 'End') return itemCount - 1
  if (key === 'ArrowDown') return Math.min(itemCount - 1, currentIndex + 1)
  return Math.max(0, currentIndex - 1)
}

/**
 * A master/detail list pane: one row per entry, each a button that marks itself
 * `aria-current="true"` when selected. ArrowUp / ArrowDown move focus between
 * rows (Home / End to the ends); Enter or Space selects. Every row stays in the
 * Tab order.
 *
 * Wrap it in a labelled landmark (`<nav aria-label="SKUs">`) or pass
 * `aria-label` to name the list.
 */
const SelectableList = React.forwardRef<HTMLUListElement, SelectableListProps>(
  (
    {
      selectedId,
      onSelect,
      appearance = 'divided',
      maxHeight = DEFAULT_SELECTABLE_LIST_MAX_HEIGHT,
      footer,
      shouldDeferSelection = false,
      className,
      style,
      onKeyDown,
      children,
      ...props
    },
    ref,
  ) => {
    const [optimisticSelectedId, setOptimisticSelectedId] = React.useOptimistic(selectedId)
    const [, startSelectionTransition] = React.useTransition()

    const selectItem = React.useCallback(
      (itemId: string) => {
        if (!shouldDeferSelection) {
          onSelect(itemId)
          return
        }
        startSelectionTransition(() => {
          setOptimisticSelectedId(itemId)
          onSelect(itemId)
        })
      },
      [onSelect, setOptimisticSelectedId, shouldDeferSelection],
    )

    const contextValue = React.useMemo<SelectableListContextValue>(
      () => ({ selectedId: optimisticSelectedId, appearance, selectItem }),
      [optimisticSelectedId, appearance, selectItem],
    )

    const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
      onKeyDown?.(event)
      if (event.defaultPrevented || !NAVIGATION_KEYS.has(event.key)) return
      const items = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>(ITEM_SELECTOR))
      const currentIndex = items.findIndex((item) => item === document.activeElement)
      if (currentIndex === -1) return
      event.preventDefault()
      items[nextFocusIndex(event.key, currentIndex, items.length)].focus()
    }

    return (
      <SelectableListContext.Provider value={contextValue}>
        <ul
          ref={ref}
          className={cn(
            'm-0 flex list-none flex-col overflow-y-auto',
            appearance === 'inset' ? 'ds-selectable-list--inset' : 'p-0',
            className,
          )}
          style={{ maxHeight, ...style }}
          onKeyDown={handleKeyDown}
          {...props}
        >
          {children}
        </ul>
        {footer != null && (
          <p className="m-0" style={{ padding: '8px 14px', fontSize: 12, color: 'var(--text-secondary)' }}>
            {footer}
          </p>
        )}
      </SelectableListContext.Provider>
    )
  },
)
SelectableList.displayName = 'SelectableList'

export interface SelectableListItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick' | 'type'> {
  /** Stable identity, matched against the list's `selectedId` and passed to `onSelect`. */
  itemId: string
  /** The first line — the entry's name. Truncates. */
  primary: React.ReactNode
  /** The smaller muted line under it. Truncates. */
  secondary?: React.ReactNode
  /** Content before the two lines — a serial number, an icon. */
  leading?: React.ReactNode
  /** Content at the row's end — pills, a severity. */
  trailing?: React.ReactNode
  /** Colour of the first line, e.g. a danger ink for an exception. Default the primary text colour. */
  primaryColor?: string
  /** Sets the first line in 600 weight — an "All …" row above the entries. */
  isPrimaryEmphasized?: boolean
  /** Sets both lines in tabular (fixed-width) figures. Default true. */
  hasTabularFigures?: boolean
  /** The row's place in the list, shown as a muted 12px numeral in a 22px column before `leading`. */
  serialNumber?: number
  /**
   * The row's details. When set, an info button at the row's end opens them in a
   * 300px popover beside the row (outside any scrolling list, held inside the
   * window); it closes on Escape (focus back on the button), an outside press, or
   * a page scroll.
   */
  details?: React.ReactNode
  /** Accessible name of the info button and its popover, e.g. "Details of ES5220". Default "Details". */
  detailsLabel?: string
}

const numericFigures: React.CSSProperties = { fontVariantNumeric: 'tabular-nums' }

/** Where the details popover opens: right of the row at its top, pulled left so it fits the window. */
function detailsPopoverPosition(row: HTMLElement): { left: number; top: number } {
  const rowBox = row.getBoundingClientRect()
  const rightmostLeft = window.innerWidth - (DETAILS_POPOVER_WIDTH + DETAILS_POPOVER_ROW_GAP)
  return { left: Math.min(rowBox.right + DETAILS_POPOVER_ROW_GAP, rightmostLeft), top: rowBox.top }
}

/** One row of a `SelectableList`. */
const SelectableListItem = React.forwardRef<HTMLButtonElement, SelectableListItemProps>(
  (
    {
      itemId,
      primary,
      secondary,
      leading,
      trailing,
      primaryColor = 'var(--text-primary)',
      isPrimaryEmphasized = false,
      hasTabularFigures = true,
      serialNumber,
      details,
      detailsLabel = DETAILS_BUTTON_TITLE,
      className,
      ...props
    },
    ref,
  ) => {
    const { selectedId, appearance, selectItem } = useSelectableListContext()
    const isSelected = itemId === selectedId
    const isInset = appearance === 'inset'
    const primaryFontWeight = isPrimaryEmphasized ? 600 : isInset ? 500 : 400
    const figureStyle = hasTabularFigures ? numericFigures : undefined
    const hasDetails = details != null

    const rowRef = React.useRef<HTMLButtonElement | null>(null)
    const detailsButtonRef = React.useRef<HTMLButtonElement>(null)
    const [detailsPosition, setDetailsPosition] = React.useState<{ left: number; top: number } | null>(null)
    const isDetailsOpen = detailsPosition !== null

    const setRowRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        rowRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    const toggleDetails = () => {
      if (isDetailsOpen) {
        setDetailsPosition(null)
        return
      }
      if (rowRef.current) setDetailsPosition(detailsPopoverPosition(rowRef.current))
    }

    return (
      <li
        className={hasDetails ? 'ds-selectable-list-row--with-details' : undefined}
        data-details-open={isDetailsOpen ? 'true' : undefined}
      >
        <button
          ref={setRowRef}
          type="button"
          data-selectable-list-item=""
          aria-current={isSelected ? 'true' : undefined}
          className={cn(
            'ds-selectable-list-item',
            isInset ? 'ds-selectable-list-item--inset' : 'ds-selectable-list-item--divided',
            hasDetails && 'ds-selectable-list-item--with-details',
            className,
          )}
          onClick={() => selectItem(itemId)}
          {...props}
        >
          {serialNumber !== undefined && (
            <span
              className="shrink-0 text-right"
              style={{ width: SERIAL_NUMBER_WIDTH, fontSize: 12, color: 'var(--text-secondary)', ...numericFigures }}
            >
              {serialNumber}
            </span>
          )}
          {leading}
          <span className={cn('flex min-w-0 flex-col', isInset && 'flex-1')} style={{ gap: 1 }}>
            <span
              className="truncate"
              style={{ fontSize: 14, fontWeight: primaryFontWeight, color: primaryColor, ...figureStyle }}
            >
              {primary}
            </span>
            {secondary != null && (
              <span className="truncate" style={{ fontSize: 12, color: 'var(--text-secondary)', ...figureStyle }}>
                {secondary}
              </span>
            )}
          </span>
          {trailing != null && (
            <span className="flex shrink-0 items-center" style={{ gap: 4 }}>
              {trailing}
            </span>
          )}
        </button>
        {hasDetails && (
          <>
            <button
              ref={detailsButtonRef}
              type="button"
              className="ds-selectable-list-details-button"
              aria-label={detailsLabel}
              title={DETAILS_BUTTON_TITLE}
              aria-haspopup="dialog"
              aria-expanded={isDetailsOpen}
              onClick={toggleDetails}
            >
              <Info size={16} weight={isDetailsOpen ? 'fill' : 'regular'} aria-hidden="true" />
            </button>
            <Popover
              open={isDetailsOpen}
              onOpenChange={(nextOpen) => {
                if (!nextOpen) setDetailsPosition(null)
              }}
              anchorRef={detailsButtonRef}
              viewportPosition={detailsPosition ?? undefined}
              viewportPadding={DETAILS_POPOVER_WINDOW_MARGIN}
              width={DETAILS_POPOVER_WIDTH}
              padding={DETAILS_POPOVER_PADDING}
              radius={DETAILS_POPOVER_RADIUS}
              zIndex={DETAILS_POPOVER_Z_INDEX}
              withinPortal
              shouldCloseOnScroll
              enterAnimation="fade-up"
              initialFocus="panel"
              label={detailsLabel}
              className="contents"
            >
              {details}
            </Popover>
          </>
        )}
      </li>
    )
  },
)
SelectableListItem.displayName = 'SelectableListItem'

export { SelectableList, SelectableListItem }
