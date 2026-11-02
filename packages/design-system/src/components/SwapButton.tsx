"use client"
import * as React from 'react'
import { ArrowsLeftRight } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Tooltip } from './Tooltip'

/**
 * Where the swap button sits.
 *   edge   — absolutely placed over the right edge of the card that holds it
 *            (13px down, its centre 8px past the edge — the middle of a 16px gap
 *            between two cards). Hidden under 1100px and while a TwoPaneLayout's
 *            list is folded away.
 *   inline — in the flow, e.g. before a heading.
 */
export type SwapButtonPlacement = 'edge' | 'inline'

/** The class that runs the swirl. */
const SWIRLING_CLASS_NAME = 'ds-swap-button--swirling'
/** A little past the 480ms turn, so the class is gone before the next click needs it again. */
const SWIRL_DURATION_MS = 520
/** Glyph size (px). */
const SWAP_ICON_SIZE = 14

export interface SwapButtonProps {
  /** Whether the swap is possible now. Off, the button stays in place, disabled, and its tooltip gives `disabledReason`. */
  canSwap: boolean
  /** Runs the swap, two frames after the swirl starts so the re-render does not stall it. */
  onSwap: () => void
  /** The button's accessible name and its tooltip while enabled: "Swap the list and the table". */
  label: string
  /** The tooltip while disabled: why the swap is off. */
  disabledReason: string
  /** Default 'edge'. */
  placement?: SwapButtonPlacement
  /** Extra class on the button. */
  className?: string
}

/**
 * A 30px round white button whose two arrows turn half a turn on a click while
 * the two things it names trade places. Disabled, it reads as a solid grey
 * control (not a faded one) and its tooltip says why. The turn does not run
 * under `prefers-reduced-motion`; the swap still does.
 */
function SwapButton({
  canSwap,
  onSwap,
  label,
  disabledReason,
  placement = 'edge',
  className,
}: SwapButtonProps) {
  /* The turn restarts on every click; the swap runs two frames on, once the turn
     is running on the compositor. */
  const swirlAndSwap = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    button.classList.remove(SWIRLING_CLASS_NAME)
    // Reading the layout restarts the CSS animation when the class goes straight back on.
    void button.offsetWidth
    button.classList.add(SWIRLING_CLASS_NAME)
    window.setTimeout(() => button.classList.remove(SWIRLING_CLASS_NAME), SWIRL_DURATION_MS)
    requestAnimationFrame(() => requestAnimationFrame(() => onSwap()))
  }

  const button = (
    <Tooltip content={canSwap ? label : disabledReason}>
      <button
        type="button"
        className={cn('ds-swap-button', className)}
        aria-label={label}
        disabled={!canSwap}
        onClick={swirlAndSwap}
      >
        <ArrowsLeftRight size={SWAP_ICON_SIZE} weight="bold" />
      </button>
    </Tooltip>
  )
  return placement === 'edge' ? <span className="ds-swap-button-edge">{button}</span> : button
}

export { SwapButton }
