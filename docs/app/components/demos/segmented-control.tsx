'use client'

import React from 'react'
import { SegmentedControl } from '@navanta-ai/design-system'
import { List, SquaresFour } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const o = (...l: string[]) => l.map((x) => ({ value: x, label: x }))

export const segmentedControlDemos: ComponentDemos = {
  guide: [
    {
      do: <SegmentedControl aria-label="Time range" size="sm" options={o('Week', 'Month', 'Quarter')} defaultValue="Week" />,
      dont: <SegmentedControl aria-label="Status" size="sm" options={o('Open', 'Awaiting approval', 'Approved', 'Shipped', 'Closed', 'All')} defaultValue="Open" />,
    },
    {
      do: <SegmentedControl aria-label="Show" size="sm" options={o('Units', 'Value')} defaultValue="Units" />,
      dont: <SegmentedControl aria-label="Page" size="sm" options={o('Overview', 'Orders', 'Settings')} defaultValue="Overview" />,
    },
  ],
  a11y: [
    {
      do: <SegmentedControl aria-label="Layout" size="sm" options={o('List', 'Grid')} defaultValue="List" />,
      dont: (
        <SegmentedControl
          size="sm"
          options={[{ value: 'list', label: <List size={14} /> }, { value: 'grid', label: <SquaresFour size={14} /> }]}
          defaultValue="list"
        />
      ),
    },
  ],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=radiogroup]', side: 'left' },
        { target: '[data-anatomy] [role=radio][aria-checked=true]', side: 'top' },
        { target: '[data-anatomy] [role=radio]:last-of-type', side: 'right' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <SegmentedControl aria-label="Time range" options={o('Week', 'Month', 'Quarter')} defaultValue="Week" />
        </div>
      ),
    },
  ],
  preview: <SegmentedControl aria-label="Time range" size="sm" options={o('Week', 'Month')} defaultValue="Week" />,
}
