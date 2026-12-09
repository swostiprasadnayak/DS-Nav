'use client'

import React from 'react'
import { Tabs } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function T({ tabs, size = 'sm' }: { tabs: { id: string; label: string; badge?: number }[]; size?: 'sm' | 'md' }) {
  const [a, setA] = React.useState(tabs[0].id)
  return <Tabs variant="underline" size={size} tabs={tabs} activeTab={a} onChange={setA} />
}

export const tabsDemos: ComponentDemos = {
  guide: [{
    do: <T tabs={[{ id: 'o', label: 'Open', badge: 12 }, { id: 'l', label: 'Late', badge: 3 }, { id: 'd', label: 'Done' }]} />,
    dont: <T tabs={[{ id: 'o', label: 'Open orders (12)' }, { id: 'l', label: 'Late orders (3)' }]} />,
  }],
  a11y: [{
    do: <T tabs={[{ id: 'o', label: 'Open', badge: 12 }, { id: 'd', label: 'Done' }]} />,
    dont: (
      <div className="flex gap-4 text-xs">
        <span className="font-medium text-[#0087ce]">Open</span>
        <span className="text-muted-foreground">Done</span>
      </div>
    ),
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=tab]:nth-child(2)', side: 'top' },
        { target: '[data-anatomy] [role=tab] span:last-child', side: 'top' },
        { target: '[data-anatomy] [class*="h-[2px]"]', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[1.6]"><T size="md" tabs={[{ id: 'o', label: 'Open', badge: 12 }, { id: 'l', label: 'Late' }, { id: 'd', label: 'Done' }]} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.85]"><T tabs={[{ id: 'o', label: 'Open', badge: 12 }, { id: 'd', label: 'Done' }]} /></div>,
}
