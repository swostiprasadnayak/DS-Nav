import * as React from 'react'
import { cn } from '../utils/cn'

/* ─── Shared options ─── */

/** Spacing scale: 24px (default), 16px outer / 12px between sections (compact), or none. */
export type CardPadding = 'default' | 'compact' | 'none'
/** Elevation: the `shadow-sm` lift (default) or a flat card. */
export type CardShadow = 'default' | 'none'
/**
 * Border colour: the standard `--border` (default) or one step darker — the
 * form-control resting border `--input` (zinc-300) — for cards on a white page.
 */
export type CardBorderTone = 'default' | 'strong'
/** Type size for CardTitle (`sm` = 15px, `xs` = 14px) and CardDescription (`sm` = 12.5px, `xs` = 12px/18px). */
export type CardTextSize = 'default' | 'sm' | 'xs'
/** Corner radius: 12px (`'xl'`, default) or 8px (`'lg'`, an inline panel inside a window or another card). */
export type CardRadius = 'lg' | 'xl'

/** The card's padding as its sections read it: a step of the scale, or a uniform px value. */
type CardPaddingValue = CardPadding | number

const CardPaddingContext = React.createContext<CardPaddingValue>('default')

/** The scale step whose section classes a padding value uses: a px padding sits on the card, so its sections take none. */
function sectionPaddingStep(padding: CardPaddingValue): CardPadding {
  return typeof padding === 'number' ? 'none' : padding
}

/** A px padding is shared with the sections through this property, so flush content can bleed over it. */
const CARD_PADDING_PROPERTY = '--card-padding'

/** Card-level overrides, layered over the default classes (tailwind-merge drops what they replace). */
const cardPaddingClasses: Record<CardPadding, string | false> = {
  default: false,
  compact: 'gap-3 py-4',
  none: 'gap-0 py-0',
}

/** Horizontal inset of the header, content and footer. */
const cardSectionPaddingClasses: Record<CardPadding, string | false> = {
  default: false,
  compact: 'px-4',
  none: 'px-0',
}

/** Pulls flush content over the card's own vertical padding so it meets the card's edge. */
const cardFlushContentBleedClasses: Record<CardPadding, string> = {
  default: 'first:-mt-6 last:-mb-6',
  compact: 'first:-mt-4 last:-mb-4',
  none: '',
}

/** Flush content in a card with a px padding: over the padding on every side it meets. */
const CARD_PX_PADDING_FLUSH_BLEED_CLASSES =
  '-mx-[var(--card-padding)] first:-mt-[var(--card-padding)] last:-mb-[var(--card-padding)]'

/* ─── Card ─── */

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a shadow lift + border highlight on hover */
  hoverable?: boolean
  /**
   * Spacing scale shared with CardHeader / CardContent / CardFooter: `'default'`
   * (24px), `'compact'` (16px outer, 12px between sections) or `'none'` — or a px
   * number, padding the card evenly on all four sides (its sections then add no
   * inset of their own; the gap between them stays 24px unless you set it).
   * Default `'default'`.
   */
  padding?: CardPaddingValue
  /** Corner radius: `'xl'` 12px or `'lg'` 8px. Default `'xl'`. */
  radius?: CardRadius
  /** `'none'` drops the resting shadow for a flat, border-only card. Default `'default'`. */
  shadow?: CardShadow
  /** `'strong'` uses the darker `--input` border (zinc-300). Default `'default'` (`--border`). */
  borderTone?: CardBorderTone
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      style,
      hoverable,
      padding = 'default',
      radius = 'xl',
      shadow = 'default',
      borderTone = 'default',
      ...props
    },
    ref
  ) => {
    const hasPxPadding = typeof padding === 'number'
    return (
      <CardPaddingContext.Provider value={padding}>
        <div
          ref={ref}
          data-slot="card"
          className={cn(
            'flex flex-col gap-6 rounded-xl border border-border bg-card py-6 text-card-foreground shadow-sm',
            hasPxPadding ? 'p-[var(--card-padding)]' : cardPaddingClasses[padding],
            radius === 'lg' && 'rounded-lg',
            shadow === 'none' && 'shadow-none',
            borderTone === 'strong' && 'border-input',
            hoverable && 'transition-all hover:shadow-md hover:border-ring/20',
            className
          )}
          style={hasPxPadding ? ({ [CARD_PADDING_PROPERTY]: `${padding}px`, ...style } as React.CSSProperties) : style}
          {...props}
        />
      </CardPaddingContext.Provider>
    )
  }
)
Card.displayName = 'Card'

/* ─── CardHeader ─── */

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => {
    const padding = sectionPaddingStep(React.useContext(CardPaddingContext))

    return (
      <div
        ref={ref}
        data-slot="card-header"
        className={cn(
          '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
          cardSectionPaddingClasses[padding],
          padding === 'compact' && 'gap-0.5 [.border-b]:pb-3',
          padding === 'none' && '[.border-b]:pb-0',
          className
        )}
        {...props}
      />
    )
  }
)
CardHeader.displayName = 'CardHeader'

/* ─── CardTitle ─── */

export type CardTitleProps = React.HTMLAttributes<HTMLHeadingElement> & {
  /** `'sm'` = 15px, `'xs'` = 14px (both line-height 1.5). Default `'default'` (inherits the surrounding size). */
  size?: CardTextSize
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, size = 'default', ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'leading-none font-semibold',
        size === 'sm' && 'text-[15px] leading-[1.5]',
        size === 'xs' && 'text-[14px] leading-[1.5]',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
)
CardTitle.displayName = 'CardTitle'

/* ─── CardDescription ─── */

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & {
  /** `'sm'` = 12.5px, `'xs'` = 12px/18px. Default `'default'` (14px). */
  size?: CardTextSize
}

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className, size = 'default', ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      'text-sm text-muted-foreground',
      size === 'sm' && 'text-[12.5px]',
      size === 'xs' && 'text-[12px] leading-[18px]',
      className
    )}
    {...props}
  />
))
CardDescription.displayName = 'CardDescription'

/* ─── CardAction ─── */

export type CardActionProps = React.HTMLAttributes<HTMLDivElement>

const CardAction = React.forwardRef<HTMLDivElement, CardActionProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className
      )}
      {...props}
    />
  )
)
CardAction.displayName = 'CardAction'

/* ─── CardContent ─── */

export type CardContentProps = React.HTMLAttributes<HTMLDivElement> & {
  /**
   * Edge-to-edge content (e.g. a table whose row dividers reach the card's sides):
   * no horizontal padding, and as the card's first or last section it also meets the
   * card's top or bottom edge. Give the Card `overflow-hidden` to clip it to the
   * rounded corners. Default false.
   */
  flush?: boolean
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, flush = false, ...props }, ref) => {
    const paddingValue = React.useContext(CardPaddingContext)
    const padding = sectionPaddingStep(paddingValue)
    const flushBleedClasses =
      typeof paddingValue === 'number' ? CARD_PX_PADDING_FLUSH_BLEED_CLASSES : cardFlushContentBleedClasses[padding]

    return (
      <div
        ref={ref}
        data-slot="card-content"
        className={cn(
          'px-6',
          cardSectionPaddingClasses[padding],
          flush && cn('px-0', flushBleedClasses),
          className
        )}
        {...props}
      />
    )
  }
)
CardContent.displayName = 'CardContent'

/* ─── CardFooter ─── */

export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => {
    const padding = sectionPaddingStep(React.useContext(CardPaddingContext))

    return (
      <div
        ref={ref}
        data-slot="card-footer"
        className={cn(
          'flex items-center px-6 [.border-t]:pt-6',
          cardSectionPaddingClasses[padding],
          padding === 'compact' && '[.border-t]:pt-3',
          padding === 'none' && '[.border-t]:pt-0',
          className
        )}
        {...props}
      />
    )
  }
)
CardFooter.displayName = 'CardFooter'

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
}
