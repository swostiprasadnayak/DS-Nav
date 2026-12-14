'use client'

import React from 'react'
import { StepDots } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Row = ({ caption }: { caption?: boolean }) => (
  <span className="flex items-center gap-2 text-xs text-muted-foreground">
    <StepDots count={5} reached={2} />
    {caption && 'Shipped · 3 of 5'}
  </span>
)

const NeedsAction = ({ words }: { words?: boolean }) => (
  <span className="flex items-center gap-2 text-xs text-muted-foreground">
    <StepDots count={5} reached={2} currentTone="danger" />
    {words ? 'Shipped · needs action' : 'Shipped'}
  </span>
)

export const stepDotsDemos: ComponentDemos = {
  guide: [
    { do: <Row caption />, dont: <Row /> },
    { do: <NeedsAction words />, dont: <NeedsAction /> },
  ],
  a11y: [{ do: <StepDots count={5} reached={2} label="Shipped, step 3 of 5" />, dont: <span className="flex gap-1">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={`size-2 rounded-full ${i < 3 ? 'bg-[#008234]' : 'bg-[#d4d4d8]'}`} />)}</span> }],
  anatomy: [
    {
      height: 180,
      markers: [
        { target: '[data-anatomy] span > span:nth-child(2)', side: 'top' },
        { target: '[data-anatomy] span > span:nth-child(3)', side: 'bottom' },
        { target: '[data-anatomy] span > span:nth-child(4)', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[3]"><StepDots count={5} reached={2} currentTone="danger" label="Shipped, step 3 of 5, needs action" /></div>,
    },
  ],
  preview: <Row caption />,
}
