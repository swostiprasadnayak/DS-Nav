"use client"
import * as React from 'react'
import { Minus, Plus } from '@phosphor-icons/react'
import { cn } from '../utils/cn'

/** Control height (px). */
const NUMBER_STEPPER_HEIGHT = 28
/** Width of the value field (px). */
const NUMBER_STEPPER_INPUT_WIDTH = 56
/** Size of the − and + glyphs (px). */
const NUMBER_STEPPER_GLYPH_SIZE = 11
/** Gap between the control and its unit suffix (px). */
const UNIT_SUFFIX_GAP = 6

export interface NumberStepperProps {
  /**
   * The field's text. Kept as the person typed it; an empty string means no
   * value (a broader rule may decide the figure).
   */
  value: string
  /** Every change — typed text, or a button/arrow-key step formatted to the step's decimals. */
  onChange: (value: string) => void
  /** How far one press (or one arrow key) moves the value. A step under 1 formats to one decimal. */
  step: number
  /** The lowest value a press can reach; the minus button disables there. */
  minimum: number
  /** The highest value a press can reach; the plus button disables there. */
  maximum: number
  /** Unit shown after the control, e.g. "wks". */
  unitSuffix?: string
  /** The field's accessible name; the buttons read "Less · <label>" and "More · <label>". */
  label: string
  /** Where a press on an empty field starts. Default `minimum`. */
  startValue?: number
  isDisabled?: boolean
  /** Extra class on the outer wrapper. */
  className?: string
  /** Text before the value inside the field, e.g. "×" for a multiplier; the value then reads left-aligned after it. */
  valuePrefix?: string
  /** Width of the value field in px. Default 56. */
  inputWidth?: number
  /** Control height in px. Default 28. */
  height?: number
  /** Size of the − and + glyphs in px. Default 11. */
  stepGlyphSize?: number
  /** Decimal places a step formats to. Default: 1 for a step under 1, else 0. */
  decimalPlaces?: number
  /** Accessible name of the minus button. Default "Less · <label>". */
  decreaseLabel?: string
  /** Accessible name of the plus button. Default "More · <label>". */
  increaseLabel?: string
  /**
   * Called on every key in the field before the stepper's own ArrowUp / ArrowDown
   * handling (Enter to apply, Escape to discard). Call `preventDefault()` to skip it.
   */
  onFieldKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
  /**
   * Called when the field loses focus, e.g. to settle a typed value onto the caller's grid (whole cartons) once the person
   * leaves it. Not called for a press on − or +, which keep focus in the field.
   */
  onFieldBlur?: (event: React.FocusEvent<HTMLInputElement>) => void
  /** Marks the field `aria-invalid` and draws the control's edge in the danger red. Default false. */
  isInvalid?: boolean
  /** Focus the field on mount. Default false. */
  autoFocus?: boolean
  /**
   * Let the control shrink to its container: the field gives way first (to 36px),
   * the − and + always stay in view. Default false.
   */
  isFittingContainer?: boolean
  /**
   * A press (or arrow key) moves to the next multiple of `step` in its direction
   * rather than by `step` from the value, so a value off the grid lands back on
   * it (a quantity in whole cartons). Default false.
   */
  isSnappedToStep?: boolean
  /**
   * Whether the caller accepts the typed value. When given, the − and + disable
   * at a bound only while it is `true`, so a value typed past a bound (or one a
   * caller's rule rejects) can still be stepped back. Default: not given, and the
   * buttons disable at a bound whatever the caller thinks of the value.
   */
  isValueAccepted?: boolean
}

/**
 * The next multiple of `step` past `value` in `direction`, counted in units of
 * `decimalPlaces` so binary fractions cannot push it off the grid.
 */
function nextMultipleOfStep(value: number, step: number, direction: 1 | -1, decimalPlaces: number): number {
  const scale = 10 ** decimalPlaces
  const scaledValue = Math.round(value * scale)
  const scaledStep = Math.max(1, Math.round(step * scale))
  const stepCount =
    direction === 1 ? Math.floor(scaledValue / scaledStep) + 1 : Math.ceil(scaledValue / scaledStep) - 1
  return (stepCount * scaledStep) / scale
}

const STEP_KEY_DIRECTION: Readonly<Record<string, 1 | -1>> = {
  ArrowUp: 1,
  ArrowDown: -1,
}

/**
 * A minus · value · plus stepper. The text stays the person's own while they
 * type; the buttons (and ArrowUp / ArrowDown in the field) move it by a step,
 * held to the bounds. A press on an empty field starts from `startValue`.
 *
 * The field is a `spinbutton` with `aria-valuemin`/`aria-valuemax` (and
 * `aria-valuenow` when it holds a number). The buttons keep focus in the field
 * (they don't take it on mouse-down), and the whole control shows one focus
 * ring while the field is focused.
 */
function NumberStepper({
  value,
  onChange,
  step,
  minimum,
  maximum,
  unitSuffix,
  label,
  startValue,
  isDisabled = false,
  className,
  valuePrefix,
  inputWidth = NUMBER_STEPPER_INPUT_WIDTH,
  height = NUMBER_STEPPER_HEIGHT,
  stepGlyphSize = NUMBER_STEPPER_GLYPH_SIZE,
  decimalPlaces = step < 1 ? 1 : 0,
  decreaseLabel = `Less · ${label}`,
  increaseLabel = `More · ${label}`,
  onFieldKeyDown,
  onFieldBlur,
  isInvalid = false,
  autoFocus,
  isFittingContainer = false,
  isSnappedToStep = false,
  isValueAccepted,
}: NumberStepperProps) {
  const parsedValue = Number(value)
  const hasValue = value.trim() !== '' && Number.isFinite(parsedValue)
  const isBoundEnforced = hasValue && isValueAccepted !== false
  const isAtMinimum = isBoundEnforced && parsedValue <= minimum
  const isAtMaximum = isBoundEnforced && parsedValue >= maximum

  const stepBy = (direction: 1 | -1) => {
    const steppedValue = isSnappedToStep
      ? nextMultipleOfStep(parsedValue, step, direction, decimalPlaces)
      : parsedValue + direction * step
    const unclampedValue = hasValue ? steppedValue : (startValue ?? minimum)
    const clampedValue = Math.min(maximum, Math.max(minimum, unclampedValue))
    onChange(clampedValue.toFixed(decimalPlaces))
  }

  const keepFocusInField = (event: React.MouseEvent) => event.preventDefault()

  const handleFieldKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onFieldKeyDown?.(event)
    if (event.defaultPrevented) return
    const direction = STEP_KEY_DIRECTION[event.key]
    if (direction === undefined) return
    event.preventDefault()
    if ((direction === 1 && isAtMaximum) || (direction === -1 && isAtMinimum)) return
    stepBy(direction)
  }

  const hasValuePrefix = valuePrefix != null && valuePrefix !== ''

  return (
    <span
      className={cn('inline-flex items-center', isFittingContainer && 'min-w-0 max-w-full', className)}
      style={{ gap: UNIT_SUFFIX_GAP }}
    >
      <span
        className={cn(
          'ds-number-stepper',
          hasValuePrefix && 'ds-number-stepper--prefixed',
          isFittingContainer && 'ds-number-stepper--fitting'
        )}
        style={{ height }}
      >
        <button
          type="button"
          aria-label={decreaseLabel}
          disabled={isDisabled || isAtMinimum}
          onMouseDown={keepFocusInField}
          onClick={() => stepBy(-1)}
        >
          <Minus size={stepGlyphSize} weight="bold" aria-hidden="true" />
        </button>
        {hasValuePrefix && (
          <span className="ds-number-stepper__prefix" aria-hidden="true">
            {valuePrefix}
          </span>
        )}
        <input
          type="text"
          role="spinbutton"
          inputMode="decimal"
          value={value}
          placeholder="–"
          aria-label={label}
          aria-valuemin={minimum}
          aria-valuemax={maximum}
          aria-valuenow={hasValue ? parsedValue : undefined}
          aria-invalid={isInvalid || undefined}
          disabled={isDisabled}
          autoFocus={autoFocus}
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleFieldKeyDown}
          onBlur={onFieldBlur}
          style={{ width: inputWidth }}
        />
        <button
          type="button"
          aria-label={increaseLabel}
          disabled={isDisabled || isAtMaximum}
          onMouseDown={keepFocusInField}
          onClick={() => stepBy(1)}
        >
          <Plus size={stepGlyphSize} weight="bold" aria-hidden="true" />
        </button>
      </span>
      {unitSuffix && <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{unitSuffix}</span>}
    </span>
  )
}

export { NumberStepper }
