import { useEffect, useState } from 'react'
import { Switch } from './ds'
import { defaultsOf } from './spec'
import spec from './Switch.props.json'

export interface SwitchBlockProps {
  value?: boolean
  label?: string
  helperText?: string
  disabled?: boolean
  /** UnifyApps: updateData({ value }) then emitOnChange. */
  onChange?: (value: boolean) => void
}

export default function SwitchBlock(props: SwitchBlockProps) {
  const { value, label, helperText, disabled, onChange } = { ...defaultsOf(spec), ...props } as SwitchBlockProps
  const [checked, setChecked] = useState(Boolean(value))
  useEffect(() => setChecked(Boolean(value)), [value])

  return (
    <Switch
      checked={checked}
      label={label || undefined}
      helperText={helperText || undefined}
      disabled={disabled}
      onCheckedChange={(next) => {
        setChecked(next)
        onChange?.(next)
      }}
    />
  )
}
