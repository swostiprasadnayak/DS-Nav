"use client"
import * as React from 'react'
import { Copy, Check } from '@phosphor-icons/react'
import { cn } from '../utils/cn'

/** How long the tick shows after a copy (ms). */
const COPY_FEEDBACK_MS = 1500

/** Icon size per button size (px). */
const COPY_BUTTON_ICON_SIZE = { sm: 12, md: 14 } as const

export type CopyButtonSize = keyof typeof COPY_BUTTON_ICON_SIZE

export interface CopyButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children' | 'onCopy'> {
  /** The exact text put on the clipboard. */
  value: string
  /**
   * What the value is, in a few words ("order number"). The button is named
   * "Copy order number" and, once done, "Order number copied". Without it the
   * value itself is used ("Copy ORD-1847").
   */
  label?: string
  /** Icon size: `sm` 12px (table cells), `md` 14px (record fields). Default `sm`. */
  size?: CopyButtonSize
  /** Called after the value is on the clipboard. */
  onCopy?: (value: string) => void
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * CopyButton — a small icon button that puts a value on the clipboard and shows
 * a tick for 1.5 s. Its name says what it copies. A click does not reach the row
 * or card around it, so it can sit inside a clickable row.
 */
const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  ({ value, label, size = 'sm', onCopy, onClick, className, disabled, type = 'button', ...props }, ref) => {
    const [isCopied, setIsCopied] = React.useState(false)
    const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

    React.useEffect(
      () => () => {
        if (timerRef.current) clearTimeout(timerRef.current)
      },
      [],
    )

    const name = label?.trim() || value
    const copyLabel = `Copy ${name}`
    const copiedLabel = `${capitalise(name)} copied`
    const iconSize = COPY_BUTTON_ICON_SIZE[size]

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation()
      onClick?.(event)
      if (event.defaultPrevented || typeof navigator === 'undefined' || !navigator.clipboard) return
      navigator.clipboard.writeText(value).then(
        () => {
          setIsCopied(true)
          onCopy?.(value)
          if (timerRef.current) clearTimeout(timerRef.current)
          timerRef.current = setTimeout(() => setIsCopied(false), COPY_FEEDBACK_MS)
        },
        () => {},
      )
    }

    return (
      <>
        <button
          ref={ref}
          type={type}
          aria-label={isCopied ? copiedLabel : copyLabel}
          title={isCopied ? copiedLabel : copyLabel}
          disabled={disabled}
          onClick={handleClick}
          className={cn(
            'ds-copy-button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm p-1 -mx-1 transition-colors motion-reduce:transition-none',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'disabled:cursor-not-allowed disabled:opacity-50',
            isCopied ? 'text-[var(--success)]' : 'text-muted-foreground hover:text-foreground',
            className,
          )}
          {...props}
        >
          {isCopied ? (
            <Check size={iconSize} weight="bold" aria-hidden="true" />
          ) : (
            <Copy size={iconSize} weight="regular" aria-hidden="true" />
          )}
        </button>
        <span role="status" className="sr-only">
          {isCopied ? copiedLabel : ''}
        </span>
      </>
    )
  },
)
CopyButton.displayName = 'CopyButton'

export { CopyButton }
