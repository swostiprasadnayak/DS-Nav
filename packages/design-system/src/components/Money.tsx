"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/** Figure size: 12 / 14 / 16px. */
export type MoneySize = 'sm' | 'md' | 'lg'
/** Figure weight: 400 / 500 / 600. */
export type MoneyWeight = 'regular' | 'medium' | 'semibold'

export interface MoneyProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * The amount: a number (formatted with grouping) or a string already
   * formatted ("122,700", or "QAR 122,700" with its code). `null`, `undefined`
   * or `''` shows an empty dash.
   */
  amount: number | string | null | undefined
  /**
   * The ISO 4217 code shown in the tag ("QAR"). Omit it to take the code from a
   * string amount that starts or ends with one; with none, no tag. A code in the
   * string is always split off, and this one wins over it.
   */
  currency?: string
  /**
   * Decimal places for a number amount. Default: none for a whole number, 2
   * otherwise. Set it for a column so the figures line up.
   */
  fractionDigits?: number
  /** Locale for formatting a number amount. Default `'en-US'` (the same on server and client). */
  locale?: string
  /** Figure size. Default `md` (14px). */
  size?: MoneySize
  /** Figure weight. Default `regular`. */
  weight?: MoneyWeight
  /** A placeholder bar while the amount loads. Default false. */
  isLoading?: boolean
  /** What a screen reader hears for an empty amount. Default "No amount". */
  emptyLabel?: string
  /** What a screen reader hears while loading. Default "Loading amount". */
  loadingLabel?: string
}

const FIGURE_SIZE: Record<MoneySize, number> = { sm: 12, md: 14, lg: 16 }
const TAG_HEIGHT: Record<MoneySize, number> = { sm: 16, md: 18, lg: 18 }
const FIGURE_WEIGHT: Record<MoneyWeight, number> = { regular: 400, medium: 500, semibold: 600 }
/** Placeholder bar width while loading (px). */
const LOADING_BAR_WIDTH = 64

const LEADING_CODE = /^([A-Z]{3})\s+(.+)$/
const TRAILING_CODE = /^(.+?)\s+([A-Z]{3})$/

/** Split "QAR 122,700" or "122,700 QAR" into its figure and code. */
function splitCurrencyCode(value: string): { figure: string; code: string | null } {
  const trimmed = value.trim()
  const leading = LEADING_CODE.exec(trimmed)
  if (leading) return { figure: leading[2], code: leading[1] }
  const trailing = TRAILING_CODE.exec(trimmed)
  if (trailing) return { figure: trailing[1], code: trailing[2] }
  return { figure: trimmed, code: null }
}

function formatAmount(amount: number, locale: string, fractionDigits: number | undefined): string {
  const digits = fractionDigits ?? (Number.isInteger(amount) ? 0 : 2)
  return new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount)
}

/**
 * Money — an amount as tables and records show it: the figure in tabular
 * numerals, then the currency code in a small outlined tag, so a list that mixes
 * currencies reads the code as the currency, not part of the number. Colour
 * comes from where it sits; the tag stays grey.
 */
const Money = React.forwardRef<HTMLSpanElement, MoneyProps>(
  (
    {
      amount,
      currency,
      fractionDigits,
      locale = 'en-US',
      size = 'md',
      weight = 'regular',
      isLoading = false,
      emptyLabel = 'No amount',
      loadingLabel = 'Loading amount',
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const fontSize = FIGURE_SIZE[size]

    if (isLoading) {
      return (
        <span ref={ref} className={cn('ds-money inline-flex items-center', className)} aria-busy="true" style={style} {...props}>
          <span
            aria-hidden="true"
            className="inline-block rounded-sm bg-muted motion-safe:animate-pulse"
            style={{ width: LOADING_BAR_WIDTH, height: fontSize }}
          />
          <span className="sr-only">{loadingLabel}</span>
        </span>
      )
    }

    const isEmpty = amount == null || (typeof amount === 'string' && amount.trim() === '')
    if (isEmpty) {
      return (
        <span ref={ref} className={cn('ds-money inline-flex items-center text-muted-foreground', className)} style={{ fontSize, ...style }} {...props}>
          <span aria-hidden="true">—</span>
          <span className="sr-only">{emptyLabel}</span>
        </span>
      )
    }

    const parsed =
      typeof amount === 'number'
        ? { figure: formatAmount(amount, locale, fractionDigits), code: null }
        : splitCurrencyCode(amount)
    /* `currency` wins over a code in the string, which is always split off so it never shows twice. */
    const code = (currency?.trim() || parsed.code)?.toUpperCase() ?? null

    return (
      <span
        ref={ref}
        className={cn('ds-money inline-flex items-center whitespace-nowrap', className)}
        style={{ gap: 6, ...style }}
        {...props}
      >
        <span className="ds-money__figure tabular-nums" style={{ fontSize, fontWeight: FIGURE_WEIGHT[weight] }}>
          {parsed.figure}
        </span>
        {code && (
          /* Outlined, not filled: a filled tag disappears into a row's hover grey. */
          <span
            className="ds-money__currency inline-flex shrink-0 items-center rounded-sm border border-border px-1 font-semibold leading-none text-muted-foreground"
            style={{ height: TAG_HEIGHT[size], fontSize: 11, letterSpacing: '0.04em' }}
          >
            {code}
          </span>
        )}
      </span>
    )
  },
)
Money.displayName = 'Money'

export { Money }
