'use client'

import React from 'react'
import { Select } from '@navanta-ai/design-system'
import { TierPick } from '../../(docs)/components/[slug]/demos/pick-select-demo'
import type { ComponentDemos } from './types'

export const pickSelectDemos: ComponentDemos = {
  guide: [
    {
      do: <TierPick initiallyPicked={[]} />,
      dont: (
        <Select>
          <Select.Trigger size="md" aria-label="Store tier" className="w-[140px]"><Select.Value placeholder="Select…" /></Select.Trigger>
          <Select.Content><Select.Item value="a">Tier A</Select.Item></Select.Content>
        </Select>
      ),
    },
  ],
  a11y: [
    {
      do: <TierPick initiallyPicked={[]} />,
      dont: (
        <Select defaultValue="all">
          <Select.Trigger size="md" className="w-[140px]"><Select.Value /></Select.Trigger>
          <Select.Content><Select.Item value="all">All tiers</Select.Item></Select.Content>
        </Select>
      ),
    },
  ],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=combobox]', side: 'left' },
        { target: '[data-anatomy] [role=combobox] span', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[2]"><TierPick initiallyPicked={['A', 'C']} /></div>,
    },
  ],
  preview: <TierPick initiallyPicked={[]} />,
}
