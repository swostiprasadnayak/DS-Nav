"use client"
import * as React from 'react'
import { cn } from '../utils/cn'
import { Button } from './Button'

export interface BulkActionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What is selected, e.g. "3 selected · 120 units". Drawn in tabular figures. */
  selectedLabel: React.ReactNode
  /** Clears the selection. Given, a ghost "Clear" button leads the actions. */
  onClear?: () => void
  /** The clear button's text. Default 'Clear'. */
  clearLabel?: string
  /** The bulk actions after the clear button — usually one small primary `Button`. */
  children?: React.ReactNode
}

/**
 * The bar over a table while rows are selected: the selection's count on the
 * left, a clear button and the bulk actions on the right, on a quiet band with
 * a hairline under it. Made for `DataTable`'s `renderBulkBar`.
 */
const BulkActionBar = React.forwardRef<HTMLDivElement, BulkActionBarProps>(
  ({ selectedLabel, onClear, clearLabel = 'Clear', children, className, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-between', className)}
      style={{
        gap: 12,
        padding: '8px 12px',
        background: 'var(--surface-grey)',
        borderBottom: '1px solid var(--border)',
        ...style,
      }}
      {...props}
    >
      <span style={{ fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{selectedLabel}</span>
      <span className="flex items-center" style={{ gap: 8 }}>
        {onClear && (
          <Button size="sm" variant="ghost" onClick={onClear}>
            {clearLabel}
          </Button>
        )}
        {children}
      </span>
    </div>
  ),
)
BulkActionBar.displayName = 'BulkActionBar'

export { BulkActionBar }
