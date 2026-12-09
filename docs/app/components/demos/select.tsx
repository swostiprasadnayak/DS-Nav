'use client'

import React from 'react'
import { Button, FormField, SegmentedControl, Select } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const noop = () => {}
function Reason({ size, placeholder = 'Choose a reason', value, label = true, className }: { size?: 'sm' | 'md' | 'lg'; placeholder?: string; value?: string; label?: boolean; className?: string }) {
  const id = React.useId()
  const field = (
    <Select size={size} value={value} onValueChange={noop}>
      <Select.Trigger id={label ? id : undefined} className={className} tabIndex={-1}>
        <Select.Value placeholder={placeholder} />
      </Select.Trigger>
      <Select.Content>
        <Select.Item value="late">Supplier delay</Select.Item>
        <Select.Item value="price">Price change</Select.Item>
      </Select.Content>
    </Select>
  )
  return <div className="w-[200px]">{label ? <FormField label="Reason" htmlFor={id}>{field}</FormField> : field}</div>
}

export const selectDemos: ComponentDemos = {
  guide: [
    {
      do: <SegmentedControl aria-label="View" size="sm" value="list" onValueChange={noop} options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]} />,
      dont: (
        <div className="w-[120px]">
          <Select size="sm" value="list" onValueChange={noop}>
            <Select.Trigger aria-label="View" tabIndex={-1}><Select.Value /></Select.Trigger>
            <Select.Content><Select.Item value="list">List</Select.Item><Select.Item value="board">Board</Select.Item></Select.Content>
          </Select>
        </div>
      ),
    },
    { do: <Reason />, dont: <Reason placeholder="Select..." /> },
    {
      do: <div className="flex items-end gap-2"><Reason size="sm" label={false} /><Button size="sm">Apply</Button></div>,
      dont: <div className="flex items-end gap-2"><Reason size="lg" label={false} /><Button size="sm">Apply</Button></div>,
    },
  ],
  a11y: [
    { do: <Reason value="late" />, dont: <Reason value="late" label={false} /> },
    { do: <Reason className="!border-[var(--foreground)] ring-[3px] ring-ring/50" />, dont: <Reason /> },
  ],
  anatomy: [
    {
      markers: [
        { target: '[data-anatomy] [role="combobox"]', side: 'left' },
        { target: '[data-anatomy] [role="combobox"] > span', side: 'top' },
        { target: '[data-anatomy] [role="combobox"] > svg', side: 'right' },
      ],
      view: (
        <div data-anatomy className="w-[200px] scale-[1.6]">
          <Select value="late" onValueChange={noop}>
            <Select.Trigger aria-label="Reason" tabIndex={-1}><Select.Value /></Select.Trigger>
            <Select.Content><Select.Item value="late">Supplier delay</Select.Item></Select.Content>
          </Select>
        </div>
      ),
    },
    {
      markers: [1, 2, 3].map((n) => ({ target: `[data-anatomy] > div:nth-child(${n}) [role="combobox"]`, side: 'left' as const })),
      view: (
        <div data-anatomy className="flex w-[200px] scale-[1.3] flex-col items-start gap-4">
          {(['field', 'heading', 'quiet'] as const).map((look) => (
            <div key={look} className={look === 'field' ? 'w-full' : undefined}>
              <Select value="late" onValueChange={noop}>
                <Select.Trigger appearance={look} aria-label="Reason" tabIndex={-1}><Select.Value /></Select.Trigger>
                <Select.Content><Select.Item value="late">Supplier delay</Select.Item></Select.Content>
              </Select>
            </div>
          ))}
        </div>
      ),
    },
  ],
  preview: (
    <div className="w-[160px]">
      <Select size="sm" value="late" onValueChange={noop}>
        <Select.Trigger aria-label="Reason" tabIndex={-1}><Select.Value /></Select.Trigger>
        <Select.Content><Select.Item value="late">Supplier delay</Select.Item></Select.Content>
      </Select>
    </div>
  ),
}
