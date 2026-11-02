"use client"
import * as React from 'react'
import { Select } from './Select'

/** The select's own values for "every option" and for a pick of several made elsewhere. */
const EVERY_OPTION_VALUE = '__pick-select-every-option__'
const SEVERAL_PICKED_VALUE = '__pick-select-several-picked__'

export interface PickSelectOption<Value extends string> {
  value: Value
  label: string
  /** Optional glyph before the label in the menu. */
  icon?: React.ReactNode
}

export interface PickSelectProps<Value extends string> {
  /** The select's accessible name. */
  label: string
  /** The first option, which clears the pick: "All tiers". */
  everyOptionLabel: string
  /** What the trigger shows while several are picked (elsewhere, e.g. a column's filter menu): "3 tiers". */
  severalPickedLabel: (pickedCount: number) => string
  options: ReadonlyArray<PickSelectOption<Value>>
  /** The values picked. Empty means every option. */
  picked: readonly Value[]
  /** Called with the new pick: one value, or empty for "every option". */
  onPickedChange: (picked: Value[]) => void
  /** The trigger's minimum width (px); it grows with its text. */
  minWidth?: number
}

/**
 * A single-pick dropdown over a multi-value filter: it shows "All …" when
 * nothing is picked, the one value when one is, and "N …" when several were
 * picked elsewhere (that row is shown, disabled, while it applies). Choosing an
 * option picks it alone; the first option clears the pick.
 */
function PickSelect<Value extends string>({
  label,
  everyOptionLabel,
  severalPickedLabel,
  options,
  picked,
  onPickedChange,
  minWidth,
}: PickSelectProps<Value>) {
  const selectValue =
    picked.length === 0 ? EVERY_OPTION_VALUE : picked.length === 1 ? picked[0] : SEVERAL_PICKED_VALUE
  const handleValueChange = (nextValue: string) => {
    if (nextValue === SEVERAL_PICKED_VALUE) return
    const pickedOption = options.find((option) => option.value === nextValue)
    onPickedChange(pickedOption ? [pickedOption.value] : [])
  }
  return (
    <Select value={selectValue} onValueChange={handleValueChange}>
      <Select.Trigger size="md" aria-label={label} className="w-auto" style={{ minWidth }}>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        <Select.Item value={EVERY_OPTION_VALUE}>{everyOptionLabel}</Select.Item>
        {picked.length > 1 && (
          <Select.Item value={SEVERAL_PICKED_VALUE} disabled>
            {severalPickedLabel(picked.length)}
          </Select.Item>
        )}
        {options.map((option) => (
          <Select.Item key={option.value} value={option.value}>
            {option.icon ? (
              <span className="inline-flex items-center" style={{ gap: 6 }}>
                {option.icon}
                {option.label}
              </span>
            ) : (
              option.label
            )}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  )
}

export { PickSelect }
