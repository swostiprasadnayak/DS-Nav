"use client"
import * as React from 'react'
import { cn } from '../utils/cn'
import { Input } from './Input'
import { Select } from './Select'

const DEFAULT_LABEL = 'Reason'
const DEFAULT_OTHER_REASON = 'Other'
const DEFAULT_PLACEHOLDER = 'Choose a reason'
const DEFAULT_NOTE_PLACEHOLDER = 'Say why'
const DEFAULT_NOTE_LABEL = 'Note'

export interface ReasonPickerProps {
  /** The short list to pick from. Put `otherReason` last. */
  reasons: readonly string[]
  /** The reason picked, or '' for none yet. */
  value: string
  /** Called with the reason picked. */
  onChange: (reason: string) => void
  /** The note, shown once `otherReason` is picked. Omit to let the field keep its own. */
  note?: string
  /** Called as the note is typed (also to read it when `note` is omitted). */
  onNoteChange?: (note: string) => void
  /** The reason that asks for a note. Default "Other". */
  otherReason?: string
  /** The field's name, over the list. Default "Reason". */
  label?: string
  /** In the empty list. Default "Choose a reason". */
  placeholder?: string
  /** In the empty note. Default "Say why". */
  notePlaceholder?: string
  /** The note's accessible name. Default "Note". */
  noteLabel?: string
  /** A red "*" after the label. Default false. */
  isRequired?: boolean
  /**
   * A message under the field, or `true` for the red edge alone. The edge goes
   * on the part still missing: the note once `otherReason` is picked with no
   * note, else the list.
   */
  error?: string | boolean
  /** Neither the list nor the note can change. Default false. */
  disabled?: boolean
  /** Extra class on the wrapper. */
  className?: string
}

/**
 * The reason to record for a pick: the note for `otherReason`, else the
 * reason itself. '' while the pick isn't complete (nothing picked, or
 * `otherReason` with no note), so a host can hold its confirm until it isn't.
 */
function getPickedReason(reason: string, note = '', otherReason = DEFAULT_OTHER_REASON): string {
  return reason === otherReason ? note.trim() : reason
}

/**
 * Why a person rejects, parks or overrides something: a reason from a short
 * list, and a note when the reason is "Other". The field only, under a 12px
 * label; the host owns the buttons. Hold `value`; hold `note` too, or let
 * the field keep it and read it from `onNoteChange`.
 */
function ReasonPicker({
  reasons,
  value,
  onChange,
  note: noteProp,
  onNoteChange,
  otherReason = DEFAULT_OTHER_REASON,
  label = DEFAULT_LABEL,
  placeholder = DEFAULT_PLACEHOLDER,
  notePlaceholder = DEFAULT_NOTE_PLACEHOLDER,
  noteLabel = DEFAULT_NOTE_LABEL,
  isRequired = false,
  error,
  disabled = false,
  className,
}: ReasonPickerProps) {
  const errorId = `${React.useId()}-error`
  const [ownNote, setOwnNote] = React.useState('')
  const note = noteProp ?? ownNote
  const hasError = Boolean(error)
  const errorMessage = typeof error === 'string' && error !== '' ? error : undefined
  const isNoteShown = value !== '' && value === otherReason
  const isNoteMissing = isNoteShown && note.trim() === ''
  const isListInvalid = hasError && !isNoteMissing
  const isNoteInvalid = hasError && isNoteMissing

  return (
    <span className={cn('ds-reason-picker', className)}>
      <span className={cn('ds-reason-picker__label', isRequired && 'ds-form-field__label--required')}>
        {label}
        {isRequired && <span className="ds-form-field__required">*</span>}
      </span>
      <Select value={value} onValueChange={onChange} disabled={disabled}>
        <Select.Trigger
          size="md"
          aria-label={label}
          aria-required={isRequired || undefined}
          aria-invalid={isListInvalid || undefined}
          aria-describedby={isListInvalid && errorMessage ? errorId : undefined}
          className={cn(isListInvalid && 'border-destructive')}
        >
          <Select.Value placeholder={placeholder} />
        </Select.Trigger>
        <Select.Content>
          {reasons.map((reasonOption) => (
            <Select.Item key={reasonOption} value={reasonOption}>
              {reasonOption}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      {isNoteShown && (
        <Input
          size="md"
          value={note}
          onChange={(event) => {
            if (noteProp === undefined) setOwnNote(event.target.value)
            onNoteChange?.(event.target.value)
          }}
          placeholder={notePlaceholder}
          aria-label={noteLabel}
          aria-describedby={isNoteInvalid && errorMessage ? errorId : undefined}
          error={isNoteInvalid || undefined}
          disabled={disabled}
        />
      )}
      {errorMessage && (
        <span id={errorId} className="ds-reason-picker__error">
          {errorMessage}
        </span>
      )}
    </span>
  )
}

export { ReasonPicker, getPickedReason }
