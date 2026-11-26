import { Fragment, useEffect, useState } from 'react'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from './ds'
import { defaultsOf } from './spec'
import spec from './Select.props.json'

export interface SelectOption {
  value: string
  label: string
  group?: string
}

export interface SelectBlockProps {
  value?: string
  options?: SelectOption[]
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  searchable?: boolean
  disabled?: boolean
  /** UnifyApps: updateData({ value }) then emitOnChange. */
  onChange?: (value: string) => void
}

/** Options in their given order, gathered under their group headings (ungrouped ones first). */
function groupOptions(options: SelectOption[]): Array<{ group: string | null; options: SelectOption[] }> {
  const groups = new Map<string | null, SelectOption[]>()
  for (const option of options) {
    const key = option.group ?? null
    groups.set(key, [...(groups.get(key) ?? []), option])
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === null ? -1 : b === null ? 1 : 0))
    .map(([group, list]) => ({ group, options: list }))
}

export default function SelectBlock(props: SelectBlockProps) {
  const { value, options, placeholder, size, searchable, disabled, onChange } = { ...defaultsOf(spec), ...props } as SelectBlockProps
  const [selected, setSelected] = useState(value ?? '')
  useEffect(() => setSelected(value ?? ''), [value])

  const groups = groupOptions(Array.isArray(options) ? options : [])

  return (
    <Select
      value={selected}
      size={size}
      searchable={searchable}
      disabled={disabled}
      onValueChange={(next: string) => {
        setSelected(next)
        onChange?.(next)
      }}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {groups.map(({ group, options: list }, index) => (
          <Fragment key={group ?? '__ungrouped'}>
            {index > 0 && <SelectSeparator />}
            <SelectGroup>
              {group && <SelectLabel>{group}</SelectLabel>}
              {list.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </Fragment>
        ))}
      </SelectContent>
    </Select>
  )
}
