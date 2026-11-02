"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/** Default list card width (px). */
const DEFAULT_TWO_PANE_LIST_WIDTH = 300
/** Default distance the list card keeps from the viewport top while the page scrolls (px). */
const DEFAULT_TWO_PANE_STICKY_TOP = 24
/** Default list card height: the viewport less a 48px top bar and 24px above and below. */
const DEFAULT_TWO_PANE_LIST_HEIGHT = 'calc(100vh - 48px - 48px)'

export interface TwoPaneLayoutProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * The list card's content: usually a heading block and a `TwoPaneListBody`
   * holding the entries. Every child keeps the list's width while the column
   * folds, so it slides out whole.
   */
  list: React.ReactNode
  /** The list card's landmark name (it is a `<nav>`). */
  listLabel: string
  /** The detail column: one or more `TwoPaneCard`s, 16px apart. */
  detail: React.ReactNode
  /** The detail column's landmark name (it is a `<section>`). */
  detailLabel: string
  /**
   * Whether the list is shown. Folded away, its column closes to nothing (0.24s),
   * the card fades and drifts left, and it leaves the tab order and the
   * accessibility tree (`inert`, `aria-hidden`). Default true.
   */
  isListOpen?: boolean
  /** A `SwapButton` (placement 'edge'), drawn on the list card's right edge. */
  swap?: React.ReactNode
  /** List card width (px). Default 300. */
  listWidth?: number
  /** Distance the list card keeps from the viewport top as the page scrolls (px). Default 24. */
  stickyTop?: number
  /** List card height (any CSS length); its entries scroll inside. Default `calc(100vh - 48px - 48px)`. */
  listHeight?: string
}

/**
 * Two cards side by side: a fixed-width list card held in view as the page
 * scrolls (always full height, its entries scrolling inside) and a detail
 * column beside it. The list folds away and back with a short grid transition
 * (none under reduced motion). Under 1100px the cards stack: the list goes
 * static at 420px high, and a folded list is not drawn.
 */
const TwoPaneLayout = React.forwardRef<HTMLDivElement, TwoPaneLayoutProps>(
  (
    {
      list,
      listLabel,
      detail,
      detailLabel,
      isListOpen = true,
      swap,
      listWidth = DEFAULT_TWO_PANE_LIST_WIDTH,
      stickyTop = DEFAULT_TWO_PANE_STICKY_TOP,
      listHeight = DEFAULT_TWO_PANE_LIST_HEIGHT,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const layoutVariables = {
      '--ds-two-pane-list-width': `${listWidth}px`,
      '--ds-two-pane-sticky-top': `${stickyTop}px`,
      '--ds-two-pane-list-height': listHeight,
    } as React.CSSProperties
    return (
      <div
        ref={ref}
        className={cn('ds-two-pane', !isListOpen && 'ds-two-pane--collapsed', className)}
        style={{ ...layoutVariables, ...style }}
        {...props}
      >
        <nav
          className="ds-two-pane__list"
          aria-label={listLabel}
          inert={!isListOpen}
          aria-hidden={!isListOpen}
        >
          {swap}
          {list}
        </nav>
        <section className="ds-two-pane__detail" aria-label={detailLabel}>
          {detail}
        </section>
      </div>
    )
  },
)
TwoPaneLayout.displayName = 'TwoPaneLayout'

export type TwoPaneListBodyProps = React.HTMLAttributes<HTMLDivElement>

/**
 * The list card's scrolling body: fills the card under its heading, 6px padded,
 * entries 1px apart, clipped to the card's bottom corners.
 */
const TwoPaneListBody = React.forwardRef<HTMLDivElement, TwoPaneListBodyProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('ds-two-pane__list-body', className)} {...props} />
  ),
)
TwoPaneListBody.displayName = 'TwoPaneListBody'

export type TwoPaneCardProps = React.HTMLAttributes<HTMLDivElement>

/** A detail card: the base surface, 12px corners, the list card's soft shadow, content in a column. */
const TwoPaneCard = React.forwardRef<HTMLDivElement, TwoPaneCardProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('ds-two-pane__card flex flex-col', className)} {...props} />
))
TwoPaneCard.displayName = 'TwoPaneCard'

export { TwoPaneLayout, TwoPaneListBody, TwoPaneCard }
