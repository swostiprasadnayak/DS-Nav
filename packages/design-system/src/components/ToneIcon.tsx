"use client"
import * as React from 'react'
import type { Icon } from '@phosphor-icons/react'
import { cn } from '../utils/cn'

/**
 * The colour a tone icon is drawn in, named by its deepest hue:
 *   iris  — pink into violet, a deep violet outline
 *   rose  — amber into rose, a deep rose outline
 *   blue  — mint into sky, a deep teal outline
 *   amber — lemon into orange, a deep brown outline
 *   green — lime into green, a deep green outline
 */
export type ToneIconTone = 'iris' | 'rose' | 'blue' | 'amber' | 'green'

/** Default glyph size (px). */
const DEFAULT_TONE_ICON_SIZE = 18
/** Default round tile diameter (px). */
const DEFAULT_TONE_ICON_TILE_SIZE = 32
/** Default glyph size inside a tile (px). */
const DEFAULT_TONE_ICON_TILE_ICON_SIZE = 16

/** Each tone's duotone body gloss (light → deep, three stops) and its outline shade. */
const TONE_ICON_GRADIENTS: Readonly<
  Record<ToneIconTone, { bodyStops: readonly [string, string, string]; outline: string }>
> = {
  iris: { bodyStops: ['#FBCFE8', '#C4B5FD', '#8B5CF6'], outline: '#4C1D95' },
  rose: { bodyStops: ['#FDE68A', '#FB923C', '#E11D48'], outline: '#881337' },
  blue: { bodyStops: ['#A7F3D0', '#2DD4BF', '#0EA5E9'], outline: '#0F5E73' },
  amber: { bodyStops: ['#FEF08A', '#FBBF24', '#EA580C'], outline: '#7C2D12' },
  green: { bodyStops: ['#BBF7D0', '#4ADE80', '#16A34A'], outline: '#14532D' },
}

export interface ToneIconProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The Phosphor glyph. It is drawn with its duotone weight: body and outline. */
  icon: Icon
  /** The gloss the glyph's body is filled with, and the shade of its outline. */
  tone: ToneIconTone
  /** Glyph size (px). Default 18. */
  size?: number
}

/**
 * A Phosphor glyph in colour: its duotone body filled with a light-to-deep gloss
 * of three hues at full strength, its outline in a deep shade of the last, with
 * a faint shadow under it and no tile behind it. Decorative (`aria-hidden`):
 * the text beside it names the thing.
 */
const ToneIcon = React.forwardRef<HTMLSpanElement, ToneIconProps>(
  ({ icon: IconGlyph, tone, size = DEFAULT_TONE_ICON_SIZE, className, ...props }, ref) => {
    const gradient = TONE_ICON_GRADIENTS[tone]
    /* One id per tone: every instance defines the same gradient, so whichever
       definition the browser resolves draws identically. */
    const gradientId = `ds-tone-icon-${tone}`
    const layerColors = {
      '--ds-tone-icon-body': `url(#${gradientId})`,
      '--ds-tone-icon-outline': gradient.outline,
    } as React.CSSProperties
    return (
      <span ref={ref} className={cn('ds-tone-icon', className)} aria-hidden="true" {...props}>
        <svg width="0" height="0" style={{ position: 'absolute' }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={gradient.bodyStops[0]} />
              <stop offset="0.5" stopColor={gradient.bodyStops[1]} />
              <stop offset="1" stopColor={gradient.bodyStops[2]} />
            </linearGradient>
          </defs>
        </svg>
        <IconGlyph size={size} weight="duotone" style={layerColors} />
      </span>
    )
  },
)
ToneIcon.displayName = 'ToneIcon'

export interface ToneIconTileProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The Phosphor glyph. */
  icon: Icon
  /** The glyph's gloss, as on `ToneIcon`. */
  tone: ToneIconTone
  /** Tile diameter (px). Default 32. */
  size?: number
  /** Glyph size (px). Default 16. */
  iconSize?: number
}

/**
 * A `ToneIcon` centred on a round, quiet (`--muted`) tile — a kind marker at the
 * start of a row. Decorative (`aria-hidden`).
 */
const ToneIconTile = React.forwardRef<HTMLSpanElement, ToneIconTileProps>(
  (
    {
      icon,
      tone,
      size = DEFAULT_TONE_ICON_TILE_SIZE,
      iconSize = DEFAULT_TONE_ICON_TILE_ICON_SIZE,
      className,
      style,
      ...props
    },
    ref,
  ) => (
    <span
      ref={ref}
      className={cn('grid flex-none place-items-center rounded-full', className)}
      style={{ width: size, height: size, background: 'var(--muted)', ...style }}
      aria-hidden="true"
      {...props}
    >
      <ToneIcon icon={icon} tone={tone} size={iconSize} />
    </span>
  ),
)
ToneIconTile.displayName = 'ToneIconTile'

export { ToneIcon, ToneIconTile }
