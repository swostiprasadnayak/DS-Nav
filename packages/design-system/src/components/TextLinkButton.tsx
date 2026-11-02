"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * How keyboard focus shows on a text link button.
 *   underline — the link underlines, as on hover; no outline ring.
 *   outline   — the browser's own focus outline, and no underline.
 */
export type TextLinkButtonFocusIndicator = 'underline' | 'outline'

/** Default font size (px). */
const DEFAULT_TEXT_LINK_BUTTON_SIZE = 14
/** Default font weight. */
const DEFAULT_TEXT_LINK_BUTTON_WEIGHT = 500

export interface TextLinkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Font size (px). Default 14. */
  size?: number
  /** Font weight. Default 500. */
  weight?: React.CSSProperties['fontWeight']
  /** Cut the text with "…" when it does not fit (one line). Default true. */
  isTruncated?: boolean
  /** How keyboard focus shows. Default 'underline'. */
  focusIndicator?: TextLinkButtonFocusIndicator
}

/**
 * A button that reads as a link: text in the link colour (`--text-link`) with no
 * box, underlined on hover. For an action that opens what it names — a row's
 * name opening its detail window — where a real `<a href>` does not apply.
 * Truncated by default; pass `title` to show the whole text on hover.
 */
const TextLinkButton = React.forwardRef<HTMLButtonElement, TextLinkButtonProps>(
  (
    {
      size = DEFAULT_TEXT_LINK_BUTTON_SIZE,
      weight = DEFAULT_TEXT_LINK_BUTTON_WEIGHT,
      isTruncated = true,
      focusIndicator = 'underline',
      type = 'button',
      className,
      style,
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        'ds-text-link-button',
        isTruncated && 'ds-text-link-button--truncated',
        focusIndicator === 'underline' && 'ds-text-link-button--focus-underline',
        className,
      )}
      style={{ fontSize: size, fontWeight: weight, ...style }}
      {...props}
    />
  ),
)
TextLinkButton.displayName = 'TextLinkButton'

export { TextLinkButton }
