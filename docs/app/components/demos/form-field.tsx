'use client'

import React from 'react'
import { FormField, Select } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function TierSelect({ id }: { id?: string }) {
  return (
    <Select defaultValue="a">
      <Select.Trigger size="md" id={id} className="w-[180px]"><Select.Value /></Select.Trigger>
      <Select.Content><Select.Item value="a">Tier A</Select.Item><Select.Item value="b">Tier B</Select.Item></Select.Content>
    </Select>
  )
}
function Tied({ label, required }: { label: string; required?: boolean }) {
  const id = React.useId()
  return <FormField label={label} htmlFor={id} isRequired={required}><TierSelect id={id} /></FormField>
}

export const formFieldDemos: ComponentDemos = {
  guide: [{ do: <Tied label="Store tier" />, dont: <Tied label="Please select the store tier:" /> }],
  a11y: [
    {
      do: <Tied label="Store tier" />,
      dont: <div className="flex flex-col gap-1"><span className="text-xs text-muted-foreground">Store tier</span><TierSelect /></div>,
    },
  ],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] label', side: 'left' },
        { target: '[data-anatomy] .ds-form-field__required', side: 'top' },
        { target: '[data-anatomy] button', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[1.6]"><Tied label="Store tier" required /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.85]"><Tied label="Store tier" /></div>,
}
