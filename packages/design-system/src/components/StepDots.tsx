"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/** Gap between two dots (px). */
const STEP_DOTS_GAP = 3
/** Outline width of a step still ahead (px). */
const AHEAD_DOT_OUTLINE_WIDTH = 1.5

/**
 * The current step's colour: `success` (green, like the steps before it) or
 * `danger` (red, the user must act on it).
 */
export type StepDotsCurrentTone = 'success' | 'danger'

/** Fill of a reached step, and of the current one per tone. */
const REACHED_DOT_FILL = 'var(--step-dots-reached-color, var(--icon-success))'
const CURRENT_DOT_FILL: Readonly<Record<StepDotsCurrentTone, string>> = {
  success: REACHED_DOT_FILL,
  danger: 'var(--step-dots-danger-color, var(--destructive))',
}

export interface StepDotsProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** How many steps the run has — one dot each. */
  count: number
  /**
   * Index of the step reached. Every step up to and including it is a filled dot;
   * every step after it is an outline. `-1` when none is reached yet.
   */
  reached: number
  /** Dot diameter (px). Default 8. */
  size?: number
  /**
   * Colour of the current step (the one at `reached`). `'danger'` turns it red
   * where the user must act; the steps before it stay green. Say so in `label`
   * or the caption too, since the colour alone doesn't. Default `'success'`.
   */
  currentTone?: StepDotsCurrentTone
  /**
   * Accessible description of the progress, e.g. "Shipped, step 3 of 5". With a
   * label the dots read as one image; without one they are decorative
   * (`aria-hidden`) and the caller's caption carries the meaning.
   */
  label?: string
}

/**
 * How far along a run of steps is, as a row of dots: every step reached (the
 * current one included) is a filled success dot, every step still ahead an
 * outline. Colour is never the only signal — the filled/outlined shape carries it.
 *
 * Theme hooks: `--step-dots-reached-color` (default the `--icon-success`
 * token, #008234 in light), `--step-dots-danger-color` (default `--destructive`,
 * for `currentTone="danger"`) and `--step-dots-ahead-color` (default the
 * secondary text colour).
 */
const StepDots = React.forwardRef<HTMLSpanElement, StepDotsProps>(
  ({ count, reached, size = 8, currentTone = 'success', label, className, style, ...props }, ref) => {
    const dotCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0
    const accessibility = label
      ? ({ role: 'img', 'aria-label': label } as const)
      : ({ 'aria-hidden': true } as const)
    return (
      <span
        ref={ref}
        className={cn('flex items-center', className)}
        style={{ gap: STEP_DOTS_GAP, ...style }}
        {...accessibility}
        {...props}
      >
        {Array.from({ length: dotCount }, (_, stepIndex) => (
          <span
            key={stepIndex}
            className="shrink-0 rounded-full"
            style={
              stepIndex <= reached
                ? {
                    width: size,
                    height: size,
                    background: stepIndex === reached ? CURRENT_DOT_FILL[currentTone] : REACHED_DOT_FILL,
                  }
                : {
                    width: size,
                    height: size,
                    boxSizing: 'border-box',
                    border: `${AHEAD_DOT_OUTLINE_WIDTH}px solid var(--step-dots-ahead-color, var(--text-secondary))`,
                    background: 'transparent',
                  }
            }
          />
        ))}
      </span>
    )
  },
)
StepDots.displayName = 'StepDots'

export { StepDots }
