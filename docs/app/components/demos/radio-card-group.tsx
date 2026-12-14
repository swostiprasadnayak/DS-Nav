'use client'

import React, { useState } from 'react'
import { AiStar, RadioCardGroup, type RadioCardGroupProps, type RadioCardOption } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const SHIPPING: RadioCardOption[] = [
  { value: 'air', label: 'Ship by air', detail: 'Arrives Tue. $1,240 more.' },
  { value: 'sea', label: 'Ship by sea', detail: 'Arrives in 3 weeks.' },
]
const BARE: RadioCardOption[] = [
  { value: 'air', label: 'Air' },
  { value: 'sea', label: 'Sea' },
]
const AGENT: RadioCardOption[] = [
  { value: 'move', label: 'Move stock', detail: 'Covers 2 weeks.', badge: <AiStar size={14} variant="small" title="The agent’s pick" /> },
  { value: 'order', label: 'Rush order', detail: '$3,400 more.' },
]

/** A group that keeps its own pick, for the static pages. */
function Group({ initial = 'sea', ...props }: Omit<RadioCardGroupProps, 'value' | 'onChange'> & { initial?: string | null }) {
  const [value, setValue] = useState<string | null>(initial)
  return <RadioCardGroup {...props} value={value} onChange={setValue} />
}

export const radioCardGroupDemos: ComponentDemos = {
  guide: [
    {
      do: <div className="w-[260px]"><Group label="How to ship" options={SHIPPING} /></div>,
      dont: <div className="w-[260px]"><Group label="How to ship" options={BARE} /></div>,
    },
    {
      do: <div className="w-[260px]"><Group label="How to ship" options={SHIPPING} /></div>,
      dont: <div className="w-[260px]"><Group label="How to ship" options={SHIPPING} tone="ai" /></div>,
    },
  ],
  a11y: [
    {
      do: <div className="w-[260px]"><Group label="How to ship" options={SHIPPING} /></div>,
      dont: <div className="w-[260px]"><Group label="How to ship" options={SHIPPING} isLabelHidden /></div>,
    },
  ],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] .ds-form-field__label', side: 'left' },
        { target: '[data-anatomy] [role="radio"]', side: 'right' },
        { target: '[data-anatomy] [role="radio"] svg', side: 'left' },
        { target: '[data-anatomy] [role="radio"] .font-medium', side: 'top' },
        { target: '[data-anatomy] [role="radio"] .text-xs', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="w-[240px] scale-[1.5]">
          <Group label="How to ship" options={[SHIPPING[1]]} />
        </div>
      ),
    },
  ],
  preview: (
    <div className="w-[240px]">
      <Group label="Cover the gap" options={AGENT} initial="move" tone="ai" />
    </div>
  ),
}
