'use client'

import React from 'react'
import { Checkbox } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const checkboxDemos: ComponentDemos = {
  guide: [
    {
      do: <Checkbox label="Notify the plant supervisor" defaultChecked />,
      dont: <Checkbox label="Notification" defaultChecked />,
    },
    {
      do: (
        <div className="flex flex-col gap-3">
          <Checkbox label="Rincon" defaultChecked />
          <Checkbox label="Calhoun" />
          <Checkbox label="York" />
        </div>
      ),
      dont: (
        <div className="flex gap-2">
          <Checkbox label="Rincon" defaultChecked />
          <Checkbox label="Calhoun" />
          <Checkbox label="York" />
        </div>
      ),
    },
  ],
  a11y: [
    {
      do: <Checkbox label="Show runs that already ran" />,
      dont: <Checkbox aria-label="Show runs that already ran" />,
    },
    {
      do: (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs text-muted-foreground">Plants</legend>
          <Checkbox label="Rincon" defaultChecked />
          <Checkbox label="Calhoun" />
        </fieldset>
      ),
      dont: (
        <div className="flex flex-col gap-2">
          <Checkbox label="Rincon" defaultChecked />
          <Checkbox label="Calhoun" />
        </div>
      ),
    },
  ],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] input', side: 'left' },
        { target: '[data-anatomy] svg', side: 'top' },
        { target: '[data-anatomy] label', side: 'right' },
        { target: '[data-anatomy] p', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Checkbox label="Notify the supervisor" helperText="By email" defaultChecked tabIndex={-1} />
        </div>
      ),
    },
    {
      height: 200,
      markers: [1, 2, 3, 4].map((n) => ({ target: `[data-anatomy] > div:nth-child(${n}) input`, side: 'top' as const })),
      view: (
        <div data-anatomy className="flex scale-[2] gap-6">
          <Checkbox aria-label="Not checked" tabIndex={-1} />
          <Checkbox aria-label="Checked" defaultChecked tabIndex={-1} />
          <Checkbox aria-label="Mixed" indeterminate tabIndex={-1} />
          <Checkbox aria-label="Disabled" defaultChecked disabled />
        </div>
      ),
    },
  ],
  preview: (
    <div className="flex flex-col gap-2">
      <Checkbox label="Rincon" defaultChecked tabIndex={-1} />
      <Checkbox label="York" tabIndex={-1} />
    </div>
  ),
}
