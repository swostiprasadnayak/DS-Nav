"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/** A detail and its value. A row whose value is null is left out, never filled in. */
export type SpecListRow = readonly [label: string, value: React.ReactNode | null]

export interface SpecListProps extends Omit<React.HTMLAttributes<HTMLDListElement>, 'children'> {
  /** The details, in order. Labels must be unique (they key the rows). */
  rows: readonly SpecListRow[]
  /** Draw a hairline (and 10px) above the list, to part it from what is above. Default false. */
  isRuledAbove?: boolean
}

/**
 * Labels and values in two columns (`<dl>`): 12px, labels in the secondary text
 * colour, values at 500 in tabular figures. Rows without a value are left out;
 * with none left, nothing renders.
 */
const SpecList = React.forwardRef<HTMLDListElement, SpecListProps>(
  ({ rows, isRuledAbove = false, className, ...props }, ref) => {
    const shownRows = rows.filter(([, value]) => value !== null)
    if (shownRows.length === 0) return null
    return (
      <dl
        ref={ref}
        className={cn('ds-spec-list', isRuledAbove && 'ds-spec-list--ruled-above', className)}
        {...props}
      >
        {shownRows.map(([label, value]) => (
          <React.Fragment key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </React.Fragment>
        ))}
      </dl>
    )
  },
)
SpecList.displayName = 'SpecList'

export interface SpecCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The visual before the title: a swatch, an avatar, a 40px thumbnail. */
  lead?: React.ReactNode
  /** The heading: 14/600. */
  title: React.ReactNode
  /** A tag beside the title, usually a small `Pill`. */
  tag?: React.ReactNode
  /** One truncated 12px line under the title. */
  subtitle?: React.ReactNode
  /** The body under the heading block, 10px down: a `SpecList`, then anything else. */
  children?: React.ReactNode
}

/**
 * A details card's content (for a popover or hover card): a lead visual beside
 * a title with a tag and a line under it, then the body — 10px between each.
 */
const SpecCard = React.forwardRef<HTMLDivElement, SpecCardProps>(
  ({ lead, title, tag, subtitle, children, className, style, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col', className)} style={{ gap: 10, ...style }} {...props}>
      <div className="flex items-center" style={{ gap: 10 }}>
        {lead}
        <div className="flex min-w-0 flex-col" style={{ gap: 2 }}>
          <span
            className="flex items-center"
            style={{ gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}
          >
            {title}
            {tag}
          </span>
          {subtitle && (
            <span className="truncate" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {subtitle}
            </span>
          )}
        </div>
      </div>
      {children}
    </div>
  ),
)
SpecCard.displayName = 'SpecCard'

export { SpecList, SpecCard }
