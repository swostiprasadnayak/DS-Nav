'use client'

import React from 'react'
import { Button, Switch } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const switchDemos: ComponentDemos = {
  guide: [
    {
      do: <Switch label="Auto-approve" defaultChecked />,
      dont: <Switch label="On" defaultChecked />,
    },
    {
      do: <Switch label="Round to case pack" defaultChecked />,
      dont: (
        <div className="flex items-center gap-4">
          <Switch label="Round to case pack" defaultChecked />
          <Button size="sm">Save</Button>
        </div>
      ),
    },
  ],
  a11y: [
    {
      do: <Switch label="Auto-approve" defaultChecked />,
      dont: <Switch defaultChecked />,
    },
  ],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] button', side: 'left' },
        { target: '[data-anatomy] button > span', side: 'top' },
        { target: '[data-anatomy] label', side: 'right' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Switch label="Auto-approve" defaultChecked tabIndex={-1} />
        </div>
      ),
    },
  ],
  preview: <Switch label="Auto-approve" defaultChecked tabIndex={-1} />,
}
