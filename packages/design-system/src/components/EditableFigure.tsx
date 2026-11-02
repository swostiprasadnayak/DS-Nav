"use client"
import * as React from 'react'
import { PencilSimple } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'
import { Input } from './Input'
import { NumberStepper } from './NumberStepper'
import { Select } from './Select'
import { Popover, type PopoverViewportPosition } from './ui/Popover'

/** Window event an editor sends as it opens, so the one open before it closes. */
const EDITOR_OPEN_EVENT = 'ds-editable-figure-open'
/** Card width (px). */
const CARD_WIDTH = 280
/** The card's gap under the figure, and the room it keeps from the window's right edge (px). */
const CARD_OFFSET_BELOW = 6
const CARD_RIGHT_ROOM = CARD_WIDTH + 16
/** The card's layer: over a window it opens from. */
const CARD_Z_INDEX = 110
const CARD_RADIUS = 10
/** The stepper in the card: 32px tall, a 64px field, 12px glyphs. */
const STEPPER_HEIGHT = 32
const STEPPER_INPUT_WIDTH = 64
const STEPPER_GLYPH_SIZE = 12
/** A press in a nested Select's portalled options stays inside the editor; one anywhere else (a window it sits in included) closes it. */
const DISMISS_EXEMPT_SELECTOR = '[role="listbox"]'
const DEFAULT_OTHER_REASON = 'Other'
const DEFAULT_BACK_TO_ORIGINAL_REASON = 'Back to the original'

/** How a figure is set and read. */
export interface EditableFigureSpec {
  /** The figure's own name, in the editor's words: "trend", "forecast". */
  figureName: string
  /** Decimal places the value is set to. */
  decimalPlaces: number
  minimum: number
  maximum: number
  /** How a value reads: "×1.07", "3,406". */
  formatValue: (value: number) => string
  /** What − and + move it by; one unit of the last decimal place when not given. Presses land on its multiples. */
  step?: number
  /** A rule past the range (at least the MOQ, whole cartons): its words where a value breaks it, else null. */
  validate?: (value: number) => string | null
}

export interface EditableFigureProps {
  /** What the figure belongs to: "ES4701". The card's heading reads "<label> <figureName>". */
  label: string
  /** The figure in effect. */
  value: number
  /** The original it was set from; returning to it needs no reason. */
  originalValue: number
  /** The line under the figure: "Original ×0.91". */
  note: React.ReactNode
  /** Under the card's fields while the value is valid: words, or words for the value tried. */
  hint: string | ((value: number) => string)
  spec: EditableFigureSpec
  /** Why the figure is overridden; the reason that asks for a note (`otherReason`) goes last. */
  reasons: readonly string[]
  /** The reason that asks for a note in the planner's words. Default "Other". */
  otherReason?: string
  /** The reason sent with a return to the original when none is picked. Default "Back to the original". */
  backToOriginalReason?: string
  /** The value set (null: back to the original) and why — the reason picked, or the note for `otherReason`. */
  onApply: (value: number | null, reason: string) => void
  /** The figure in the danger colour (a figure flagged against plan). Default false. */
  isDanger?: boolean
  /** A question asked with the value, drawn above the reason. */
  fieldBeforeReason?: React.ReactNode
  /** Called as the card opens (to start a `fieldBeforeReason` draft afresh). */
  onOpen?: () => void
  /** Extra class on the wrapper (the figure and its note). */
  className?: string
}

/** The card's place: under the figure, its left edge on the figure's but never past the window's right edge. */
function cardPositionUnder(figure: HTMLElement): PopoverViewportPosition {
  const box = figure.getBoundingClientRect()
  return { top: box.bottom + CARD_OFFSET_BELOW, left: Math.min(box.left, window.innerWidth - CARD_RIGHT_ROOM) }
}

/**
 * A figure the planner can change with a reason. The value and a pencil open a
 * 280px card under it in three parts: the heading with the original; a stepper
 * (with "Use original" once moved), any extra field, the reason (a note for
 * "Other") and a hint or the range it must keep to; then Cancel · Apply. Apply
 * needs a valid, changed value and a reason, unless it goes back to the
 * original. The card closes on Cancel, Apply, Escape, a second press on the
 * figure, another editor opening, or a press elsewhere; on scroll or resize it
 * follows its figure.
 */
function EditableFigure({
  label,
  value,
  originalValue,
  note,
  hint,
  spec,
  reasons,
  otherReason = DEFAULT_OTHER_REASON,
  backToOriginalReason = DEFAULT_BACK_TO_ORIGINAL_REASON,
  onApply,
  isDanger = false,
  fieldBeforeReason,
  onOpen,
  className,
}: EditableFigureProps) {
  const [cardPosition, setCardPosition] = React.useState<PopoverViewportPosition | null>(null)
  const [draft, setDraft] = React.useState('')
  const [reason, setReason] = React.useState('')
  const [otherNote, setOtherNote] = React.useState('')
  const figureRef = React.useRef<HTMLButtonElement>(null)
  const isOpen = cardPosition !== null
  const close = React.useCallback(() => setCardPosition(null), [])

  /* One editor open at a time; on scroll or resize the card follows its figure. */
  React.useEffect(() => {
    if (!isOpen) return
    const token = {}
    window.dispatchEvent(new CustomEvent(EDITOR_OPEN_EVENT, { detail: token }))
    const closeForAnother = (event: Event) => {
      if ((event as CustomEvent).detail !== token) close()
    }
    let frame = 0
    const followFigure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (figureRef.current) setCardPosition(cardPositionUnder(figureRef.current))
      })
    }
    window.addEventListener(EDITOR_OPEN_EVENT, closeForAnother)
    window.addEventListener('scroll', followFigure, true)
    window.addEventListener('resize', followFigure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener(EDITOR_OPEN_EVENT, closeForAnother)
      window.removeEventListener('scroll', followFigure, true)
      window.removeEventListener('resize', followFigure)
    }
  }, [isOpen, close])

  const { figureName, decimalPlaces, formatValue } = spec
  const scale = 10 ** decimalPlaces
  const halfUnit = 0.5 / scale
  const lowest = Math.ceil(spec.minimum * scale) / scale
  const highest = Math.floor(spec.maximum * scale) / scale
  const step = Math.max(1, Math.round((spec.step ?? 1 / scale) * scale)) / scale
  const original = Math.round(originalValue * scale) / scale
  const tried = Math.round(Number(draft) * scale) / scale
  const isInRange = draft.trim() !== '' && tried >= lowest && tried <= highest
  const brokenRule = isInRange ? (spec.validate?.(tried) ?? null) : null
  const isValid = isInRange && !brokenRule
  const isBackToOriginal = Math.abs(tried - original) < halfUnit
  const givenReason = reason === otherReason ? otherNote.trim() : reason
  const isReasoned = isBackToOriginal || (reason !== '' && (reason !== otherReason || otherNote.trim() !== ''))
  const canApply = isValid && Math.abs(tried - value) >= halfUnit && isReasoned
  const isAdjusted = Math.abs(value - originalValue) >= halfUnit

  const apply = () => {
    if (!canApply) return
    close()
    onApply(isBackToOriginal ? null : tried, isBackToOriginal ? givenReason || backToOriginalReason : givenReason)
  }
  const toggleCard = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    setDraft((Math.round(value * scale) / scale).toFixed(decimalPlaces))
    setReason('')
    setOtherNote('')
    if (isOpen) return close()
    onOpen?.()
    setCardPosition(cardPositionUnder(event.currentTarget))
  }
  const hintText = typeof hint === 'function' ? hint(tried) : hint

  return (
    <span className={cn('ds-editable-figure', className)}>
      <button
        ref={figureRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Edit ${label} ${figureName}, now ${formatValue(value)}`}
        className={cn(
          'ds-editable-figure__value',
          (isAdjusted || isDanger) && 'ds-editable-figure__value--emphasized',
          isDanger && 'ds-editable-figure__value--danger',
        )}
        onClick={toggleCard}
      >
        {formatValue(value)}
        <PencilSimple size={13} className="ds-editable-figure__pencil" />
      </button>
      <span className="ds-editable-figure__note">{note}</span>
      <Popover
        open={isOpen}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) close()
        }}
        anchorRef={figureRef}
        viewportPosition={cardPosition ?? undefined}
        withinPortal
        width={CARD_WIDTH}
        radius={CARD_RADIUS}
        padding={0}
        zIndex={CARD_Z_INDEX}
        shadow="dropdown"
        borderColor="var(--border)"
        initialFocus="none"
        dismissExemptSelector={DISMISS_EXEMPT_SELECTOR}
        label={`${label} ${figureName}`}
        panelClassName="ds-editable-figure__card"
        // The panel is portalled; the wrapper left in place must not become a flex item under the note.
        className="contents"
      >
        {/* A press inside stays inside: the figure sits in rows and cells that open on a click. */}
        <div className="ds-editable-figure__parts" onClick={(event) => event.stopPropagation()}>
          <span className="ds-editable-figure__heading">
            <span className="ds-editable-figure__title">{`${label} ${figureName}`}</span>
            <span className="ds-editable-figure__original">
              {isAdjusted
                ? `Adjusted ${formatValue(value)} · original ${formatValue(original)}`
                : `Original ${formatValue(original)} · not adjusted`}
            </span>
          </span>
          <span className="ds-editable-figure__fields">
            <span className="ds-editable-figure__value-row">
              <NumberStepper
                value={draft}
                onChange={setDraft}
                step={step}
                minimum={lowest}
                maximum={highest}
                startValue={value}
                isSnappedToStep
                isValueAccepted={isValid}
                decimalPlaces={decimalPlaces}
                label={`${label} ${figureName}`}
                decreaseLabel={`Lower the ${figureName} by ${step}`}
                increaseLabel={`Raise the ${figureName} by ${step}`}
                height={STEPPER_HEIGHT}
                inputWidth={STEPPER_INPUT_WIDTH}
                stepGlyphSize={STEPPER_GLYPH_SIZE}
                autoFocus
                onFieldKeyDown={(event) => {
                  if (event.key === 'Enter') apply()
                }}
              />
              {!isBackToOriginal && (
                <button type="button" className="ds-editable-figure__use-original" onClick={() => setDraft(original.toFixed(decimalPlaces))}>
                  {`Use original ${formatValue(original)}`}
                </button>
              )}
            </span>
            {fieldBeforeReason}
            {!isBackToOriginal && (
              <span className="ds-editable-figure__reason">
                <span className="ds-editable-figure__reason-label">Reason</span>
                <Select value={reason} onValueChange={setReason}>
                  <Select.Trigger size="md" aria-label="Reason">
                    <Select.Value placeholder="Choose a reason" />
                  </Select.Trigger>
                  <Select.Content>
                    {reasons.map((reasonOption) => (
                      <Select.Item key={reasonOption} value={reasonOption}>
                        {reasonOption}
                      </Select.Item>
                    ))}
                  </Select.Content>
                </Select>
                {reason === otherReason && (
                  <Input size="md" value={otherNote} onChange={(event) => setOtherNote(event.target.value)} placeholder="Say why" aria-label="Note" />
                )}
              </span>
            )}
            <span className={cn('ds-editable-figure__hint', !isValid && 'ds-editable-figure__hint--invalid')}>
              {isValid ? hintText : (brokenRule ?? `Between ${formatValue(lowest)} and ${formatValue(highest)}`)}
            </span>
          </span>
          <span className="ds-editable-figure__actions">
            <Button size="sm" variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" disabled={!canApply} onClick={apply}>
              Apply
            </Button>
          </span>
        </div>
      </Popover>
    </span>
  )
}

export { EditableFigure }
