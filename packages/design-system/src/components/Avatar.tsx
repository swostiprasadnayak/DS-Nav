"use client"
import React, { forwardRef } from 'react';
import { cn } from '../utils/cn';

/**
 * How the avatar's disc is finished.
 *   flat  — a flat fill (default).
 *   plate — a small glass plate: the fill lit along its top and shaded along its
 *           bottom, a soft glint just inside the rim (brightest top-left and
 *           bottom-right), a tight drop shadow under the plate only, and the
 *           initials in 600, optically centred on their capitals.
 */
export type AvatarAppearance = 'flat' | 'plate';

/** The disc's own colours, overriding the muted default. */
export interface AvatarTone {
  /** The disc's fill — any CSS colour, e.g. `color-mix(in oklab, #eff6ff 45%, #93c5fd)`. */
  background: string;
  /** The initials' (and the plate's bottom shade's) colour. */
  foreground: string;
}

/** The tone set `avatarToneFromName` picks from: no purple (brand = AI only), no red (red = needs action). */
export const AVATAR_TONE_NAMES = ['blue', 'sky', 'cyan', 'teal', 'green', 'amber', 'orange', 'slate'] as const;
export type AvatarToneName = (typeof AVATAR_TONE_NAMES)[number];

/** Each tone as an `AvatarTone`: a light fill and a dark ink, from tokens (light and dark). */
export const avatarTones: Readonly<Record<AvatarToneName, AvatarTone>> = Object.fromEntries(
  AVATAR_TONE_NAMES.map((toneName) => [
    toneName,
    { background: `var(--avatar-tone-${toneName}-bg)`, foreground: `var(--avatar-tone-${toneName}-fg)` },
  ])
) as Record<AvatarToneName, AvatarTone>;

/**
 * A stable `tone` for a name: the same name (trimmed, any case) always gets the
 * same colour, so a company or person reads the same on every page.
 * Pass the part that names them ("Northwind", not "Northwind · Dock 4") when
 * every site should share one colour.
 */
export function avatarToneFromName(name: string): AvatarTone {
  const key = name.trim().toLowerCase();
  /* FNV-1a, then a final mix, so the low bits (the pick among 8) spread well. */
  let hash = 0x811c9dc5;
  for (const character of key) hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), 0x01000193);
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x45d9f3b);
  hash ^= hash >>> 16;
  return avatarTones[AVATAR_TONE_NAMES[(hash >>> 0) % AVATAR_TONE_NAMES.length]];
}

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  status?: 'online' | 'offline' | 'away' | 'busy' | 'none';
  /** The disc's finish. Default `'flat'`. */
  appearance?: AvatarAppearance;
  /** The disc's colours. Default: the muted fill and text. */
  tone?: AvatarTone;
}

const sizeClasses = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

const statusClasses = {
  none: '',
  online: 'bg-green-500',
  offline: 'bg-muted-foreground',
  away: 'bg-yellow-500',
  busy: 'bg-red-500',
};

const AvatarRoot = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      src,
      alt = 'Avatar',
      initials,
      size = 'md',
      shape = 'circle',
      status,
      appearance = 'flat',
      tone,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const [imgError, setImgError] = React.useState(false);
    const showFallback = !src || imgError;
    const isPlate = appearance === 'plate';
    const toneStyle = tone
      ? ({ '--avatar-background': tone.background, '--avatar-foreground': tone.foreground } as React.CSSProperties)
      : undefined;

    return (
      <span
        ref={ref}
        className={cn(
          'relative inline-flex shrink-0 align-middle select-none',
          sizeClasses[size],
          isPlate && 'ds-avatar--plate',
          className
        )}
        style={toneStyle ? { ...toneStyle, ...style } : style}
        {...props}
      >
        <span
          className={cn(
            'flex h-full w-full items-center justify-center overflow-hidden bg-muted text-muted-foreground font-medium',
            shape === 'circle' ? 'rounded-full' : 'rounded-md',
            tone && 'bg-[var(--avatar-background)] text-[var(--avatar-foreground)]'
          )}
        >
          {!showFallback ? (
            <img
              className="w-full h-full object-cover"
              src={src}
              alt={alt}
              onError={() => setImgError(true)}
            />
          ) : initials ? (
            <span className={isPlate ? 'ds-avatar__plate-initials uppercase' : 'uppercase tracking-tight'}>{initials}</span>
          ) : (
            <svg
              className="w-1/2 h-1/2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          )}
        </span>
        {status && status !== 'none' && (
          <span
            className={cn(
              'absolute -bottom-0.5 -right-0.5 z-[1] h-1/4 w-1/4 min-h-2 min-w-2 rounded-full border-2 border-background box-content',
              statusClasses[status]
            )}
          />
        )}
      </span>
    );
  }
);

AvatarRoot.displayName = 'Avatar';

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: AvatarProps['size'];
  children: React.ReactNode;
}

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max, size = 'md', children, className, ...props }, ref) => {
    const childArray = React.Children.toArray(children);
    const visible = max ? childArray.slice(0, max) : childArray;
    const overflow = max ? childArray.length - max : 0;

    return (
      <div
        ref={ref}
        className={cn('inline-flex items-center flex-row-reverse', className)}
        {...props}
      >
        {visible.map((child, i) =>
          React.isValidElement<AvatarProps>(child)
            ? React.cloneElement(child, {
                size,
                key: i,
                className: cn(
                  '-ml-2 transition-transform hover:z-10 hover:-translate-y-0.5 last:ml-0',
                  child.props.className
                ),
              })
            : child
        )}
        {overflow > 0 && (
          <span
            className={cn(
              'relative inline-flex items-center justify-center overflow-hidden shrink-0 bg-muted/50 border-2 border-border text-muted-foreground font-medium align-middle select-none rounded-full -ml-2 transition-transform hover:z-10 hover:-translate-y-0.5 text-[11px]',
              sizeClasses[size]
            )}
          >
            <span className="uppercase tracking-tight">+{overflow}</span>
          </span>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';

export const Avatar = Object.assign(AvatarRoot, {
  Group: AvatarGroup,
});
