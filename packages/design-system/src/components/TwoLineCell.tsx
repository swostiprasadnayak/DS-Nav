import * as React from 'react'
import { cn } from '../utils/cn'

/** Weight of the top line. */
export type TwoLineCellTitleWeight = 'regular' | 'medium' | 'semibold'
/** Horizontal alignment of both lines (right for numeric columns). */
export type TwoLineCellAlign = 'left' | 'right'
/**
 * Line heights: the DS 22px / 18px pair (default), or `'inherit'` to take the
 * surrounding line-height (a looser or tighter rhythm set by the table).
 */
export type TwoLineCellLineHeight = 'default' | 'inherit'

export interface TwoLineCellProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'title'> {
  /** Top line: the value (14px, `--text-primary`). */
  title: React.ReactNode
  /** Second line under the value (12px, `--text-secondary`). Omit for a one-line cell. */
  subtitle?: React.ReactNode
  /** Top-line weight. Default `'regular'` (400). */
  titleWeight?: TwoLineCellTitleWeight
  /** Top-line colour, any CSS colour (e.g. a warning tone). Default `var(--text-primary)`. */
  titleColor?: string
  /** Alignment of both lines. Default `'left'`. */
  align?: TwoLineCellAlign
  /** Space between the lines in px. Default 0 — the line-heights already separate them. */
  lineGap?: number
  /** Default `'default'` (22px / 18px). */
  lineHeight?: TwoLineCellLineHeight
  /** Clip overflowing lines with an ellipsis instead of letting them run on one line. Default false. */
  truncate?: boolean
  /** Tabular (fixed-width) figures, so numbers line up down a column. Default false. */
  tabularNumbers?: boolean
}

const titleWeightClasses: Record<TwoLineCellTitleWeight, string | false> = {
  regular: false,
  medium: 'font-medium',
  semibold: 'font-semibold',
}

/**
 * TwoLineCell — the standard two-line table cell: a 14px value over a 12px muted
 * line (date + relative time, quantity + context, name + code). Use it inside a
 * `DataTable` column's `cell` (with `cellLayout: "col"`, or any layout) or a
 * `Table.Cell`. Defaults match the DS table cell stack exactly.
 */
const TwoLineCell = React.forwardRef<HTMLSpanElement, TwoLineCellProps>(
  (
    {
      title,
      subtitle,
      titleWeight = 'regular',
      titleColor,
      align = 'left',
      lineGap = 0,
      lineHeight = 'default',
      truncate = false,
      tabularNumbers = false,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const hasDefaultLineHeight = lineHeight === 'default'
    const overflowClassName = truncate ? 'truncate' : 'whitespace-nowrap'
    const lineGapStyle: React.CSSProperties | undefined = lineGap > 0 ? { gap: lineGap } : undefined

    return (
      <span
        ref={ref}
        className={cn(
          'flex flex-col',
          align === 'right' && 'items-end text-right',
          truncate && 'min-w-0 max-w-full',
          tabularNumbers && 'tabular-nums',
          className
        )}
        style={lineGapStyle ? { ...lineGapStyle, ...style } : style}
        {...props}
      >
        <span
          className={cn(
            'text-[14px]',
            hasDefaultLineHeight && 'leading-[22px]',
            titleWeightClasses[titleWeight],
            titleColor == null && 'text-[var(--text-primary)]',
            overflowClassName,
            truncate && 'max-w-full'
          )}
          style={titleColor != null ? { color: titleColor } : undefined}
        >
          {title}
        </span>
        {subtitle != null && (
          <span
            className={cn(
              'text-[12px]',
              hasDefaultLineHeight && 'leading-[18px]',
              'text-[var(--text-secondary)]',
              overflowClassName,
              truncate && 'max-w-full'
            )}
          >
            {subtitle}
          </span>
        )}
      </span>
    )
  }
)
TwoLineCell.displayName = 'TwoLineCell'

export { TwoLineCell }
