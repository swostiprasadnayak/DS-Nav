'use client'

import * as React from 'react'
import { ArrowRight, Info, Minus, TrendDown, TrendUp } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Tooltip } from './Tooltip'
import { DEFAULT_LOADING_LABEL, Skeleton } from './Skeleton'

export type KpiTrendDirection = 'up' | 'down' | 'neutral'
/** @deprecated Layout switching was removed — KPI cards are always the vertical stack. */
export type KpiCardLayout = 'auto' | 'default' | 'compact'

/** Space between KPI cards: 12px (default) or 8px (compact). */
export type KpiGridGap = 'default' | 'compact'

/** Column counts that have a responsive (breakpoint-collapsing) layout. */
const RESPONSIVE_KPI_GRID_COLUMN_COUNTS: ReadonlySet<number> = new Set([1, 2, 3, 4])

/** Column counts per breakpoint (Tailwind's sm 640 · md 768 · lg 1024 · xl 1280); a breakpoint left out keeps the count below it. */
export interface KpiGridBreakpointColumns {
  base?: number
  sm?: number
  md?: number
  lg?: number
  xl?: number
}

type KpiGridBreakpoint = keyof KpiGridBreakpointColumns

/**
 * The grid-template class per breakpoint. Each reads its count from its own custom
 * property, so any count works without generating a class per number.
 */
const KPI_GRID_BREAKPOINT_COLUMN_CLASSES: Record<KpiGridBreakpoint, string> = {
  base: 'grid-cols-[repeat(var(--kpi-grid-columns-base),minmax(0,1fr))]',
  sm: 'sm:grid-cols-[repeat(var(--kpi-grid-columns-sm),minmax(0,1fr))]',
  md: 'md:grid-cols-[repeat(var(--kpi-grid-columns-md),minmax(0,1fr))]',
  lg: 'lg:grid-cols-[repeat(var(--kpi-grid-columns-lg),minmax(0,1fr))]',
  xl: 'xl:grid-cols-[repeat(var(--kpi-grid-columns-xl),minmax(0,1fr))]',
}

const KPI_GRID_BREAKPOINTS = Object.keys(KPI_GRID_BREAKPOINT_COLUMN_CLASSES) as KpiGridBreakpoint[]

/** The classes and custom properties for a per-breakpoint column map (breakpoints left out add nothing). */
function breakpointColumnsLayout(columns: KpiGridBreakpointColumns): { className: string; style: React.CSSProperties } {
  const definedBreakpoints = KPI_GRID_BREAKPOINTS.filter((breakpoint) => columns[breakpoint] != null)
  return {
    className: definedBreakpoints.map((breakpoint) => KPI_GRID_BREAKPOINT_COLUMN_CLASSES[breakpoint]).join(' '),
    style: Object.fromEntries(
      definedBreakpoints.map((breakpoint) => [
        `--kpi-grid-columns-${breakpoint}`,
        normalizeKpiGridColumnCount(columns[breakpoint] as number),
      ])
    ),
  }
}

export interface KpiGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Number of columns. 1–4 collapse to fewer columns on narrow screens; any other
   * count (or `responsive={false}`) is a fixed `repeat(N, minmax(0, 1fr))` grid.
   * Or a count per breakpoint — `{ base: 1, sm: 2, xl: 5 }` — which sets the
   * layout exactly (`responsive` is then ignored). Default 4.
   */
  columns?: number | KpiGridBreakpointColumns
  /**
   * Set false to keep `columns` at every width instead of collapsing at breakpoints.
   * Default true.
   */
  responsive?: boolean
  /** `'compact'` tightens the gap to 8px. Default `'default'` (12px). */
  gap?: KpiGridGap
}

/** A whole column count of at least 1; anything else (0, negative, NaN) falls back to 1. */
function normalizeKpiGridColumnCount(columns: number): number {
  return Number.isFinite(columns) && columns >= 1 ? Math.floor(columns) : 1
}

const KpiGrid = React.forwardRef<HTMLDivElement, KpiGridProps>(
  ({ className, columns = 4, responsive = true, gap = 'default', style, ...props }, ref) => {
    if (typeof columns === 'object') {
      const breakpointLayout = breakpointColumnsLayout(columns)
      return (
        <div
          ref={ref}
          className={cn('grid gap-3', gap === 'compact' && 'gap-2', breakpointLayout.className, className)}
          style={{ ...breakpointLayout.style, ...style }}
          {...props}
        />
      )
    }
    const columnCount = normalizeKpiGridColumnCount(columns)
    const isResponsiveLayout = responsive && RESPONSIVE_KPI_GRID_COLUMN_COUNTS.has(columnCount)
    const fixedColumnsStyle: React.CSSProperties | undefined = isResponsiveLayout
      ? undefined
      : { gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }

    return (
      <div
        ref={ref}
        className={cn(
          'grid gap-3',
          gap === 'compact' && 'gap-2',
          isResponsiveLayout && columnCount === 1 && 'grid-cols-1',
          isResponsiveLayout && columnCount === 2 && 'grid-cols-1 sm:grid-cols-2',
          isResponsiveLayout && columnCount === 3 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          isResponsiveLayout && columnCount === 4 && 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
          className
        )}
        style={fixedColumnsStyle ? { ...fixedColumnsStyle, ...style } : style}
        {...props}
      />
    )
  }
)
KpiGrid.displayName = 'KpiGrid'

export interface KpiTrendBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  direction?: KpiTrendDirection
}

const KpiTrendBadge = React.forwardRef<HTMLSpanElement, KpiTrendBadgeProps>(
  ({ className, direction = 'neutral', children, ...props }, ref) => {
    const toneClass =
      direction === 'up'
        ? 'bg-[#E0F6EFCC] text-[#18181B] dark:bg-success/20 dark:text-foreground'
        : direction === 'down'
          ? 'bg-destructive/15 text-[#18181B] dark:bg-destructive/20 dark:text-foreground'
          : 'bg-muted text-muted-foreground'
    const iconClass =
      direction === 'up'
        ? 'text-[#14984A] dark:text-success'
        : direction === 'down'
          ? 'text-destructive'
          : 'text-muted-foreground'
    const DirectionIcon = direction === 'up' ? TrendUp : direction === 'down' ? TrendDown : Minus

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex h-[30px] items-center gap-1 rounded-[8px] px-3 py-1 text-[14px] font-normal leading-[1.5]',
          toneClass,
          className
        )}
        {...props}
      >
        <DirectionIcon aria-hidden="true" className={cn('size-4 shrink-0', iconClass)} weight="bold" />
        {children}
      </span>
    )
  }
)
KpiTrendBadge.displayName = 'KpiTrendBadge'

const CURRENCY_PREFIX_PATTERN = /^([$€£₹])(.+)$/

/** Loading placeholders, sized to the line-heights of the figures they stand in for
 *  so a card keeps its exact footprint when the data lands. */
const KPI_LOADING_SKELETON = {
  /** 24px HERO value × 1.14 line-height. */
  heroValue: { width: 96, height: 27 },
  /** 22px comparison value × 1.14 line-height (its 25px slot). */
  comparisonValue: { width: 80, height: 25 },
  /** 12–13px detail / subtitle line. */
  detailLine: { width: 120, height: 18 },
  /** KpiTrendBadge's fixed 30px pill. */
  trendBadge: { width: 72, height: 30 },
  /** 13px secondary figure (previous value, progress percentage). */
  secondaryFigure: { width: 40, height: 14 },
} as const

type KpiSkeletonShape = (typeof KPI_LOADING_SKELETON)[keyof typeof KPI_LOADING_SKELETON]

/** One aria-hidden placeholder for a KPI figure (`mb-0`: these are not stacked text lines). */
function KpiFigureSkeleton({ shape }: { shape: KpiSkeletonShape }) {
  return <Skeleton className="mb-0" width={shape.width} height={shape.height} />
}

/**
 * Where the figure would be, a loading card says "Loading…" to screen readers. Not a
 * live region: a grid of cards would announce once per card — wrap the page section
 * in a `SkeletonGroup` / status region if an announcement is needed.
 */
function KpiLoadingFigure({ shape }: { shape: KpiSkeletonShape }) {
  return (
    <>
      <span className="sr-only">{DEFAULT_LOADING_LABEL}</span>
      <KpiFigureSkeleton shape={shape} />
    </>
  )
}

/**
 * KpiHeroValue — the 24px HERO figure shared by the stat, progress and breakdown
 * cards. A leading currency symbol is split off and raised at 15px. `isInline`
 * renders it with phrasing elements only, so it can sit inside a `<button>`.
 */
function KpiHeroValue({
  value,
  isLoading,
  colorClassName = 'text-foreground',
  color,
  isInline = false,
}: {
  value: string
  isLoading: boolean
  colorClassName?: string
  /** A CSS colour that overrides `colorClassName`. */
  color?: string
  isInline?: boolean
}) {
  const colorStyle = color != null ? { color } : undefined
  if (isLoading) return <KpiLoadingFigure shape={KPI_LOADING_SKELETON.heroValue} />
  const currencyMatch = value.match(CURRENCY_PREFIX_PATTERN)
  const currencySymbol = currencyMatch?.[1]
  const currencyAmount = currencyMatch?.[2]
  if (currencySymbol && currencyAmount) {
    const CurrencyWrapper = isInline ? 'span' : 'div'
    return (
      <CurrencyWrapper className="inline-flex items-start">
        <span
          className={`pt-[2px] text-[15px] font-semibold leading-[1.33] tracking-[-0.02em] ${colorClassName}`}
          style={colorStyle}
        >
          {currencySymbol}
        </span>
        <span
          className={`text-[24px] font-semibold leading-[1.14] tracking-[-0.02em] ${colorClassName}`}
          style={colorStyle}
        >
          {currencyAmount}
        </span>
      </CurrencyWrapper>
    )
  }
  const ValueElement = isInline ? 'span' : 'p'
  return (
    <ValueElement
      className={cn(
        `text-[24px] font-semibold leading-[1.14] tracking-[-0.02em] ${colorClassName}`,
        isInline && 'block'
      )}
      style={colorStyle}
    >
      {value}
    </ValueElement>
  )
}

/** Visual density of a stat / breakdown card. */
export type KpiCardDensity = 'default' | 'compact'

/** Options shared by `KpiStatCard` and `KpiBreakdownCard` for how the figure reads. */
export interface KpiFigureOptions {
  /**
   * `'compact'` = the small fact card: 8px padding and radius, no minimum height, a
   * 1px border (`borderColor`), no shadow, a 12px/18px label and a 14px/22px/500
   * value. Default `'default'`.
   */
  density?: KpiCardDensity
  /**
   * What the value becomes — renders `value → valueNext`, the current value muted and
   * the next one in `--text-accent`. Default: no arrow.
   */
  valueNext?: string
  /** Renders the value as a link-styled button that calls this. Default: plain text. */
  onValueClick?: () => void
  /** Border colour of the compact card (any CSS colour). Default `var(--border)`. Compact density only. */
  borderColor?: string
  /** Colour of `valueNext` (any CSS colour). Default `var(--text-accent)`. */
  valueNextColor?: string
  /**
   * A smaller unit after the value — "5 stores", "of 12": 14px/22px/500 in the muted
   * text colour, on the figure's baseline, 6px after it. Default density only.
   */
  valueUnit?: string
  /** A caption under a `value → valueNext` pair (shown only with `valueNext`). Compact density only. */
  nextCaption?: string
  /**
   * Content at the end of the label row (a reset link), the label truncating before
   * it. Compact density only.
   */
  headerAside?: React.ReactNode
  /**
   * Content in place of the value (a NumberStepper), in a row at least 28px tall.
   * `value` is then not drawn. Compact density only.
   */
  valueSlot?: React.ReactNode
}

/** Loading placeholders for the compact card: the 22px value line and the 18px caption line. */
const KPI_COMPACT_LOADING_SKELETON = {
  value: { width: '60%', height: 22 },
  caption: { width: '80%', height: 18 },
} as const

/** Screen-reader wording between a value and the value it becomes. */
const VALUE_NEXT_ANNOUNCEMENT = ' to '

const LINK_BUTTON_CLASS_NAME =
  'min-w-0 cursor-pointer rounded-sm text-left hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/**
 * The hero figure with the `KpiFigureOptions` applied. With neither `valueNext` nor
 * `onValueClick` it is exactly `KpiHeroValue`.
 */
function KpiHeroFigure({
  value,
  valueNext,
  valueNextColor,
  onValueClick,
  isLoading,
}: {
  value: string
  valueNext?: string
  valueNextColor?: string
  onValueClick?: () => void
  isLoading: boolean
}) {
  if (isLoading || (valueNext == null && onValueClick == null)) {
    return <KpiHeroValue value={value} isLoading={isLoading} />
  }
  const currentColorClassName = onValueClick
    ? 'text-[var(--text-link)]'
    : valueNext != null
      ? 'text-muted-foreground'
      : 'text-foreground'
  const currentFigure = onValueClick ? (
    <button type="button" className={LINK_BUTTON_CLASS_NAME} onClick={onValueClick}>
      <KpiHeroValue value={value} isLoading={false} colorClassName={currentColorClassName} isInline />
    </button>
  ) : (
    <KpiHeroValue value={value} isLoading={false} colorClassName={currentColorClassName} />
  )
  if (valueNext == null) return currentFigure
  return (
    <div className="flex min-w-0 items-center gap-1.5">
      {currentFigure}
      <ArrowRight aria-hidden="true" size={16} weight="bold" className="shrink-0 text-muted-foreground" />
      <span className="sr-only">{VALUE_NEXT_ANNOUNCEMENT}</span>
      <KpiHeroValue
        value={valueNext}
        isLoading={false}
        colorClassName={valueNextColor != null ? '' : 'text-[var(--text-accent)]'}
        color={valueNextColor}
      />
    </div>
  )
}

/** Classes of the unit after a hero figure: the KpiBreakdownCard detail type, on the figure's baseline. */
const VALUE_UNIT_CLASS_NAME = 'text-[14px] font-medium leading-[22px] text-muted-foreground'

/**
 * The hero figure under the title — hugging it (`--text-stack-gap`) — with the
 * optional unit after it. Without a unit it is exactly the plain block.
 */
function KpiHeroFigureBlock({
  valueUnit,
  isLoading,
  ...figureProps
}: React.ComponentProps<typeof KpiHeroFigure> & { valueUnit?: string }) {
  const hasUnit = valueUnit != null && !isLoading
  return (
    <div className={cn('mt-[var(--text-stack-gap,4px)]', hasUnit && 'flex items-baseline gap-[6px]')}>
      <KpiHeroFigure isLoading={isLoading} {...figureProps} />
      {hasUnit && <span className={VALUE_UNIT_CLASS_NAME}>{valueUnit}</span>}
    </div>
  )
}

/**
 * KpiCompactCard — the `density="compact"` frame shared by the stat and breakdown
 * cards: label, value (optionally `→ valueNext`, optionally a link) and a caption.
 */
const KpiCompactCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    Omit<KpiFigureOptions, 'density' | 'valueUnit'> & {
      title: string
      value: string
      subtitle?: string
      info?: boolean | string
      isLoading: boolean
      /** Extra rows under the caption (the stat card's trend badge / sparkline). */
      trailingContent?: React.ReactNode
    }
>(
  (
    {
      className,
      style,
      title,
      value,
      valueNext,
      valueNextColor,
      nextCaption,
      headerAside,
      valueSlot,
      onValueClick,
      borderColor = 'var(--border)',
      subtitle,
      info,
      isLoading,
      trailingContent,
      ...props
    },
    ref
  ) => {
    const valueClassName = 'min-w-0 truncate text-[14px] font-medium leading-[22px]'
    const captionClassName = 'text-[12px] leading-[18px] text-[var(--text-secondary)]'
    const titleWithInfo = (
      <>
        <p className={cn('min-w-0 truncate', captionClassName)} title={title}>
          {title}
        </p>
        {info != null && info !== false && (
          <KpiInfoIcon tooltip={typeof info === 'string' ? info : undefined} />
        )}
      </>
    )
    return (
      <div
        ref={ref}
        className={cn(
          'flex w-full min-w-0 flex-col items-start gap-1 rounded-[8px] border bg-card p-2 text-card-foreground',
          className
        )}
        style={{ borderColor, ...style }}
        aria-busy={isLoading || undefined}
        {...props}
      >
        {headerAside != null ? (
          <div className="flex w-full min-w-0 items-center justify-between gap-1.5">
            <span className="flex min-w-0 items-center gap-1">{titleWithInfo}</span>
            <span className="shrink-0 whitespace-nowrap">{headerAside}</span>
          </div>
        ) : (
          <div className="flex w-full min-w-0 items-center gap-1">{titleWithInfo}</div>
        )}
        <div className={cn('flex w-full min-w-0 items-center gap-1.5', valueSlot != null && 'min-h-[28px]')}>
          {isLoading ? (
            <>
              <span className="sr-only">{DEFAULT_LOADING_LABEL}</span>
              <Skeleton
                className="mb-0"
                width={KPI_COMPACT_LOADING_SKELETON.value.width}
                height={KPI_COMPACT_LOADING_SKELETON.value.height}
              />
            </>
          ) : valueSlot != null ? (
            valueSlot
          ) : (
            <>
              {onValueClick ? (
                <button
                  type="button"
                  className={cn(LINK_BUTTON_CLASS_NAME, valueClassName, 'text-[var(--text-link)]')}
                  onClick={onValueClick}
                >
                  {value}
                </button>
              ) : (
                <span
                  className={cn(
                    valueClassName,
                    valueNext != null ? 'text-[var(--text-secondary)]' : 'text-[var(--text-primary)]'
                  )}
                >
                  {value}
                </span>
              )}
              {valueNext != null && (
                <>
                  <ArrowRight aria-hidden="true" size={12} weight="bold" className="shrink-0 text-[var(--text-secondary)]" />
                  <span className="sr-only">{VALUE_NEXT_ANNOUNCEMENT}</span>
                  <span
                    className={cn(valueClassName, valueNextColor == null && 'text-[var(--text-accent)]')}
                    style={valueNextColor != null ? { color: valueNextColor } : undefined}
                  >
                    {valueNext}
                  </span>
                </>
              )}
            </>
          )}
        </div>
        {!isLoading && valueNext != null && nextCaption && <p className={captionClassName}>{nextCaption}</p>}
        {isLoading ? (
          subtitle && (
            <Skeleton
              className="mb-0"
              width={KPI_COMPACT_LOADING_SKELETON.caption.width}
              height={KPI_COMPACT_LOADING_SKELETON.caption.height}
            />
          )
        ) : (
          subtitle && (
            <p className={cn('w-full truncate', captionClassName)} title={subtitle}>
              {subtitle}
            </p>
          )
        )}
        {!isLoading && trailingContent}
      </div>
    )
  }
)
KpiCompactCard.displayName = 'KpiCompactCard'

type KpiCardBaseProps = React.HTMLAttributes<HTMLDivElement> & {
  title: string
  value: string
  subtitle?: string
  icon?: React.ReactNode
  /**
   * Initial-load state: the card keeps its chrome, title, info/icon and static labels
   * and skeletonises the figures (value, trend badge, detail line, previous value,
   * progress fill) at their real sizes, so nothing shifts when the data lands. The
   * card is `aria-busy` and reads "Loading…" in place of the value. Default false.
   */
  isLoading?: boolean
}

export interface KpiStatCardProps extends KpiCardBaseProps, KpiFigureOptions {
  change?: string
  trend?: KpiTrendDirection
  sparkline?: React.ReactNode
  /**
   * Show the standard info icon beside the title. Pass a string to attach a tooltip.
   * The icon is always the standard `Info` glyph and cannot be replaced (same contract
   * as the breakdown/progress cards). Prefer this over the legacy freeform `icon` slot.
   */
  info?: boolean | string
  /** @deprecated The card is now always the breakdown-style vertical stack. */
  layout?: KpiCardLayout
  /** @deprecated No longer used — the card no longer switches layout by width. */
  compactAt?: number
}

/**
 * KpiStatCard — the breakdown-card composition (title + optional standard info icon,
 * HERO value hugging the title, token frame) with the up/down/neutral trend badge
 * kept intact, bottom-pinned where the other variants put their detail block.
 */
const KpiStatCard = React.forwardRef<HTMLDivElement, KpiStatCardProps>(
  (
    {
      className,
      title,
      value,
      subtitle,
      icon,
      info,
      change,
      trend = 'neutral',
      sparkline,
      isLoading = false,
      density = 'default',
      valueNext,
      valueNextColor,
      valueUnit,
      nextCaption,
      headerAside,
      valueSlot,
      onValueClick,
      borderColor,
      layout: _layout,
      compactAt: _compactAt,
      ...props
    },
    ref
  ) => {
    if (density === 'compact') {
      return (
        <KpiCompactCard
          ref={ref}
          className={className}
          title={title}
          value={value}
          valueNext={valueNext}
          valueNextColor={valueNextColor}
          nextCaption={nextCaption}
          headerAside={headerAside}
          valueSlot={valueSlot}
          onValueClick={onValueClick}
          borderColor={borderColor}
          subtitle={subtitle}
          info={info}
          isLoading={isLoading}
          trailingContent={
            (change || sparkline) && (
              <div className="flex w-full items-center gap-2">
                {change && <KpiTrendBadge direction={trend}>{change}</KpiTrendBadge>}
                {sparkline}
              </div>
            )
          }
          {...props}
        />
      )
    }
    return (
      <div
        ref={ref}
        className={cn(
          'flex min-h-[var(--kpi-card-min-h,128px)] w-full flex-col items-start rounded-[8px] bg-card p-[var(--kpi-card-pad,16px)] text-card-foreground shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25),0px_1px_4px_0px_rgba(0,0,0,0.06)]',
          className
        )}
        aria-busy={isLoading || undefined}
        {...props}
      >
        <div className="flex w-full items-center gap-1">
          <p className="min-w-0 truncate text-[14px] font-semibold leading-[22px] text-foreground">{title}</p>
          {info != null && info !== false && (
            <KpiInfoIcon tooltip={typeof info === 'string' ? info : undefined} />
          )}
          {icon && (
            <span className="inline-flex h-[14px] shrink-0 translate-y-[2px] items-center leading-none text-muted-foreground [&_svg]:block [&_svg]:size-[14px]">
              {icon}
            </span>
          )}
        </div>
        {/* HERO value hugs the title (--text-stack-gap) — same top cluster as the
            breakdown/progress cards. */}
        <KpiHeroFigureBlock
          value={value}
          valueNext={valueNext}
          valueNextColor={valueNextColor}
          valueUnit={valueUnit}
          onValueClick={onValueClick}
          isLoading={isLoading}
        />
        {/* Trend badge (up/down growth style intact) bottom-pinned in the same zone
            the other variants use for their detail block; the badge's 30px height
            matches the progress card's detail+bar block exactly. */}
        {isLoading ? (
          <div className="mt-auto">
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.detailLine} />
          </div>
        ) : (change || subtitle || sparkline) && (
          // items-start so the badge HUGS its text (a flex column stretches children
          // full-width by default).
          <div className="mt-auto flex w-full flex-col items-start gap-[5px]">
            {change && <KpiTrendBadge direction={trend}>{change}</KpiTrendBadge>}
            {(subtitle || sparkline) && (
              <div className="flex w-full items-center gap-2">
                {subtitle && (
                  <span className="text-[12px] leading-[18px] text-muted-foreground">{subtitle}</span>
                )}
                {sparkline}
              </div>
            )}
          </div>
        )}
      </div>
    )
  }
)
KpiStatCard.displayName = 'KpiStatCard'

export interface KpiProgressCardProps extends KpiCardBaseProps {
  progress: number
  progressLabel?: string
  showMeta?: boolean
  tone?: 'primary' | 'success' | 'warning' | 'destructive'
  progressColor?: string
  progressGradient?: string
  /**
   * Show the standard info icon beside the title. Pass a string to attach a tooltip.
   * The icon is always the standard `Info` glyph and cannot be replaced (same contract
   * as `KpiBreakdownCard`). Prefer this over the legacy freeform `icon` slot.
   */
  info?: boolean | string
  /** @deprecated The card is now always the breakdown-style vertical stack. */
  layout?: KpiCardLayout
  /** @deprecated No longer used — the card no longer switches layout by width. */
  compactAt?: number
}

/**
 * KpiProgressCard — the breakdown-card layout (vertical stack of title + optional
 * standard info icon, big value, single-line detail) with a progress bar kept as the
 * bottom row. Shares the token-defined frame (`--kpi-card-pad`, `--kpi-card-min-h`,
 * `--kpi-stack-gap`) so it sits flush next to `KpiBreakdownCard` in a `KpiGrid`.
 */
const KpiProgressCard = React.forwardRef<HTMLDivElement, KpiProgressCardProps>(
  (
    {
      className,
      title,
      value,
      subtitle,
      icon,
      info,
      progress,
      progressLabel = 'Completion',
      showMeta = false,
      tone = 'primary',
      progressColor,
      progressGradient,
      isLoading = false,
      layout: _layout,
      compactAt: _compactAt,
      ...props
    },
    ref
  ) => {
    const clamped = Math.min(100, Math.max(0, progress))
    const toneClass =
      tone === 'success'
        ? 'bg-success'
        : tone === 'warning'
          ? 'bg-warning'
          : tone === 'destructive'
            ? ''
            : 'bg-primary'
    const figmaDestructiveGradient =
      'linear-gradient(to left, #DE1010 0%, rgba(222,16,16,0.4) 17.788%, rgba(222,16,16,0.4) 100%)'
    const resolvedGradient = progressGradient ?? (tone === 'destructive' ? figmaDestructiveGradient : undefined)
    const fillStyle: React.CSSProperties = {
      width: `${clamped}%`,
      ...(resolvedGradient ? { backgroundImage: resolvedGradient } : {}),
      ...(progressColor ? { backgroundColor: progressColor } : {}),
    }

    return (
      <div
        ref={ref}
        className={cn(
          // No parent gap — explicit margins keep the TOTAL height at the standard
          // token footprint (`--kpi-card-min-h`), identical to KpiBreakdownCard: a
          // third 16px gap before the bar block would push the card past it.
          'flex min-h-[var(--kpi-card-min-h,128px)] w-full flex-col items-start rounded-[8px] bg-card p-[var(--kpi-card-pad,16px)] text-card-foreground shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25),0px_1px_4px_0px_rgba(0,0,0,0.06)]',
          className
        )}
        aria-busy={isLoading || undefined}
        {...props}
      >
        <div className="flex w-full items-center gap-1">
          <p className="min-w-0 truncate text-[14px] font-semibold leading-[22px] text-foreground">{title}</p>
          {info != null && info !== false && (
            <KpiInfoIcon tooltip={typeof info === 'string' ? info : undefined} />
          )}
          {icon && (
            <span className="inline-flex h-[14px] shrink-0 translate-y-[2px] items-center leading-none text-muted-foreground [&_svg]:block [&_svg]:size-[14px]">
              {icon}
            </span>
          )}
        </div>
        {/* Value hugs the title (the standard --text-stack-gap body↔label spacing) so
            the top reads as ONE cluster; the freed space flows to the bottom block. */}
        <div className="mt-[var(--text-stack-gap,4px)]"><KpiHeroValue value={value} isLoading={isLoading} /></div>
        {/* Detail line + bar read as ONE block (tight 5px gap), PINNED to the card's
            bottom (`mt-auto`) — the card holds the token height instead of growing. */}
        <div className="mt-auto flex w-full flex-col gap-[5px]">
          {isLoading ? (
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.detailLine} />
          ) : (
            subtitle && (
              <p className="w-full truncate text-[12px] leading-[18px] text-muted-foreground" title={subtitle}>
                {subtitle}
              </p>
            )
          )}
          {/* While loading the empty track stays (it is chrome); only the fill —
              the actual figure — is withheld. */}
          <div className="h-[7px] w-full overflow-hidden rounded-[100px] bg-[#E0E0E0] dark:bg-muted">
            {!isLoading && (
              <div
                className={cn(
                  'h-full rounded-l-[2px] rounded-r-[100px] transition-[width]',
                  !resolvedGradient && !progressColor && toneClass
                )}
                style={fillStyle}
              />
            )}
          </div>
          {showMeta && (
            <div className="mt-1 flex w-full items-center justify-between text-[13px] text-muted-foreground">
              <span>{progressLabel}</span>
              {isLoading ? (
                <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.secondaryFigure} />
              ) : (
                <span>{Math.round(clamped)}%</span>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
)
KpiProgressCard.displayName = 'KpiProgressCard'

export interface KpiComparisonCardProps extends KpiCardBaseProps {
  currentLabel?: string
  previousLabel?: string
  previousValue: string
  change?: string
  trend?: KpiTrendDirection
}

const KpiComparisonCard = React.forwardRef<HTMLDivElement, KpiComparisonCardProps>(
  (
    {
      className,
      title,
      value,
      subtitle,
      icon,
      currentLabel = 'Current',
      previousLabel = 'Previous',
      previousValue,
      change,
      trend = 'neutral',
      isLoading = false,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex w-full flex-col rounded-[8px] bg-card p-4 text-card-foreground shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25),0px_1px_4px_0px_rgba(0,0,0,0.06)]',
        className
      )}
      aria-busy={isLoading || undefined}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="inline-flex items-center gap-1">
          <p className="text-[14px] font-semibold leading-[1.5] text-foreground">{title}</p>
          {icon && (
            <span className="inline-flex h-[14px] translate-y-[2px] items-center leading-none text-muted-foreground [&_svg]:size-[14px]">
              {icon}
            </span>
          )}
        </div>
        <div className="mt-[1px] inline-flex h-[25px] items-start">
          {isLoading ? (
            <KpiLoadingFigure shape={KPI_LOADING_SKELETON.comparisonValue} />
          ) : (
            <p className="text-[22px] font-semibold leading-[1.14] tracking-[-0.02em] text-foreground">{value}</p>
          )}
        </div>
      </div>

      <div className="mt-4 grid h-[60px] grid-rows-2 gap-0">
        <div className="flex h-[30px] items-end">
          {change && isLoading ? (
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.trendBadge} />
          ) : change ? (
            <KpiTrendBadge direction={trend}>{change}</KpiTrendBadge>
          ) : (
            <span className="text-[13px] leading-[1.42] tracking-[0.01em] text-muted-foreground">
              {currentLabel}
            </span>
          )}
        </div>
        <div className="flex h-[30px] items-center justify-between text-[13px] leading-[1.42] tracking-[0.01em]">
          <span className="text-muted-foreground">{previousLabel}</span>
          {isLoading ? (
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.secondaryFigure} />
          ) : (
            <span className="font-medium text-foreground">{previousValue}</span>
          )}
        </div>
      </div>

      {subtitle && (
        <div className="mt-1">
          {isLoading ? (
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.detailLine} />
          ) : (
            <span className="text-[13px] leading-[1.42] tracking-[0.01em] text-muted-foreground">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  )
)
KpiComparisonCard.displayName = 'KpiComparisonCard'

/**
 * KpiInfoIcon — the standard KPI info affordance. Always the Phosphor `Info` glyph at
 * 14px (it is intentionally NOT a freeform icon slot — the info icon must stay standard
 * and is not swappable). Pass a string to wrap it in a tooltip.
 */
function KpiInfoIcon({ tooltip }: { tooltip?: string }) {
  const glyph = (
    <span className="inline-flex h-[14px] shrink-0 translate-y-[2px] items-center leading-none text-muted-foreground [&_svg]:block [&_svg]:size-[14px]">
      <Info size={14} weight="regular" aria-hidden={tooltip ? undefined : true} aria-label={tooltip} />
    </span>
  )
  return tooltip ? <Tooltip content={tooltip}>{glyph}</Tooltip> : glyph
}

export interface KpiBreakdownCardProps extends Omit<KpiCardBaseProps, 'icon'>, KpiFigureOptions {
  /**
   * Breakdown/detail line under the value (e.g. "32 DOS · 12 SS · 3 service level").
   * Clamped to a single line — keep it short; overflow is truncated with an ellipsis.
   */
  subtitle?: string
  /**
   * Show the standard info icon beside the title. Pass a string to attach a tooltip.
   * The icon is always the standard `Info` glyph and cannot be replaced.
   */
  info?: boolean | string
}

/**
 * KpiBreakdownCard — the simplest KPI: a vertical stack of title (+ optional standard
 * info icon), the big value, and a single-line breakdown/detail line in primary text
 * (e.g. "32 DOS · 12 SS · 3 service level"). No trend badge or progress bar.
 * (Figma: Iris-Shareable, node 321-4023.) The breakdown line is `subtitle`.
 *
 * Spacing/height are token-defined (`--kpi-card-pad`, `--kpi-card-min-h`,
 * `--kpi-stack-gap`) so the card keeps a consistent footprint in a `KpiGrid`; the
 * single-line title + breakdown keep the height stable regardless of content length.
 */
const KpiBreakdownCard = React.forwardRef<HTMLDivElement, KpiBreakdownCardProps>(
  (
    {
      className,
      title,
      value,
      subtitle,
      info,
      isLoading = false,
      density = 'default',
      valueNext,
      valueNextColor,
      valueUnit,
      nextCaption,
      headerAside,
      valueSlot,
      onValueClick,
      borderColor,
      ...props
    },
    ref
  ) => {
    if (density === 'compact') {
      return (
        <KpiCompactCard
          ref={ref}
          className={className}
          title={title}
          value={value}
          valueNext={valueNext}
          valueNextColor={valueNextColor}
          nextCaption={nextCaption}
          headerAside={headerAside}
          valueSlot={valueSlot}
          onValueClick={onValueClick}
          borderColor={borderColor}
          subtitle={subtitle}
          info={info}
          isLoading={isLoading}
          {...props}
        />
      )
    }
    return (
      <div
        ref={ref}
        className={cn(
          // No parent gap — title→value uses the stack-gap token, and the detail line is
          // PINNED to the bottom (`mt-auto`), so the card clamps to EXACTLY the
          // `--kpi-card-min-h` footprint (fixed gaps overshot it by ~1px and made the
          // card 1px taller than the progress card).
          'flex min-h-[var(--kpi-card-min-h,128px)] w-full flex-col items-start rounded-[8px] bg-card p-[var(--kpi-card-pad,16px)] text-card-foreground shadow-[0px_0px_1px_0px_rgba(0,0,0,0.25),0px_1px_4px_0px_rgba(0,0,0,0.06)]',
          className
        )}
        aria-busy={isLoading || undefined}
        {...props}
      >
        <div className="flex w-full items-center gap-1">
          <p className="min-w-0 truncate text-[14px] font-semibold leading-[22px] text-foreground">{title}</p>
          {info != null && info !== false && (
            <KpiInfoIcon tooltip={typeof info === 'string' ? info : undefined} />
          )}
        </div>
        {/* HERO value hugs the title (--text-stack-gap): the 24px number carries the
            card's vertical mass so the breakdown never reads as empty space. */}
        <KpiHeroFigureBlock
          value={value}
          valueNext={valueNext}
          valueNextColor={valueNextColor}
          valueUnit={valueUnit}
          onValueClick={onValueClick}
          isLoading={isLoading}
        />
        {/* Detail line sits FLUSH at the card bottom (only the card pad below it) in
            muted secondary text — no reserved bar zone, no phantom gap under the line. */}
        {isLoading ? (
          <div className="mt-auto">
            <KpiFigureSkeleton shape={KPI_LOADING_SKELETON.detailLine} />
          </div>
        ) : subtitle && (
          <p
            className="mt-auto w-full truncate text-[12px] leading-[18px] text-muted-foreground"
            title={subtitle}
          >
            {subtitle}
          </p>
        )}
      </div>
    )
  }
)
KpiBreakdownCard.displayName = 'KpiBreakdownCard'

export {
  KpiGrid,
  KpiTrendBadge,
  KpiStatCard,
  KpiProgressCard,
  KpiComparisonCard,
  KpiBreakdownCard,
}
