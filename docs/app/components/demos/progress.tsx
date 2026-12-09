'use client'

import React from 'react'
import { Progress } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Named = () => (
  <div className="flex w-[240px] flex-col gap-1.5">
    <span className="text-xs text-muted-foreground">Budget used</span>
    <Progress value={82} size="sm" showLabel aria-label="Budget used" />
  </div>
)

export const progressDemos: ComponentDemos = {
  guide: [{ do: <Named />, dont: <div className="w-[240px]"><Progress value={82} size="sm" /></div> }],
  a11y: [{ do: <Named />, dont: <div className="w-[240px]"><Progress value={82} size="sm" variant="error" /></div> }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=progressbar] > div:first-child', side: 'left' },
        { target: '[data-anatomy] [role=progressbar] > div:first-child > div', side: 'top' },
        { target: '[data-anatomy] [role=progressbar] .font-mono', side: 'right' },
      ],
      view: <div data-anatomy className="w-[220px] scale-[1.6]"><Progress value={64} size="md" showLabel /></div>,
    },
  ],
  preview: <div className="w-[150px]"><Progress value={64} size="sm" /></div>,
}
