import { useEffect, useState } from 'react'
import { Input } from './ds'
import { defaultsOf } from './spec'
import spec from './TextInput.props.json'

export interface TextInputBlockProps {
  value?: string
  label?: string
  placeholder?: string
  helperText?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  clearable?: boolean
  disabled?: boolean
  /** UnifyApps: updateData({ value }) then emitOnChange, on every edit. */
  onChange?: (value: string) => void
}

export default function TextInputBlock(props: TextInputBlockProps) {
  const { value, label, placeholder, helperText, error, size, clearable, disabled, onChange } = {
    ...defaultsOf(spec),
    ...props,
  } as TextInputBlockProps

  // Typed text is held locally so the field keeps up with the keyboard, and follows `value` when the
  // app sets it.
  const [text, setText] = useState(value ?? '')
  useEffect(() => setText(value ?? ''), [value])

  const change = (next: string) => {
    setText(next)
    onChange?.(next)
  }

  return (
    <Input
      value={text}
      label={label || undefined}
      placeholder={placeholder || undefined}
      helperText={helperText || undefined}
      error={error || undefined}
      size={size}
      clearable={clearable}
      disabled={disabled}
      onChange={(event) => change(event.target.value)}
      onClear={() => change('')}
    />
  )
}
