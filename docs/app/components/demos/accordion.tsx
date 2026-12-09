'use client'

import React from 'react'
import { Accordion } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="w-[280px]">{children}</div>
const T = (t: string) => <span className="text-sm text-muted-foreground">{t}</span>

export const accordionDemos: ComponentDemos = {
  guide: [{
    do: <W><Accordion variant="separated" items={[{ title: 'Price history', content: T('Up 4% since March.') }, { title: 'Terms', content: T('Net 30.') }]} /></W>,
    dont: <W><Accordion variant="separated" items={[{ title: 'More', content: T('Up 4% since March.') }, { title: 'Details', content: T('Net 30.') }]} /></W>,
  }],
  a11y: [{
    do: <W><Accordion variant="separated" items={[{ title: 'Price history', content: T('Up 4% since March.') }]} /></W>,
    dont: <W><Accordion variant="separated" items={[{ title: 'Click to expand', content: T('Up 4% since March.') }]} /></W>,
  }],
  anatomy: [
    {
      height: 280,
      markers: [
        { target: '[data-anatomy] button span, [data-anatomy] button', side: 'left' },
        { target: '[data-anatomy] button svg', side: 'right' },
        { target: '[data-anatomy] [role=region]', side: 'left' },
      ],
      view: <div data-anatomy className="w-[320px]"><Accordion variant="separated" defaultOpen={[0]} items={[{ title: 'Price history', content: T('Up 4% since March. Last change 2 May.') }, { title: 'Terms', content: T('Net 30.') }]} /></div>,
    },
  ],
  preview: <div className="w-[200px] origin-center scale-[0.8]"><Accordion variant="separated" items={[{ title: 'Price history', content: '' }]} /></div>,
}
