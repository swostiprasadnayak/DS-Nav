'use client'

import React from 'react'
import { PanelTimeline, type TimelineMilestone } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children, w = 260 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const ms = (id: string, label: string, status: TimelineMilestone['status'], date?: string, events: TimelineMilestone['events'] = []): TimelineMilestone => ({ id, label, status, date, events })
const BASE = [ms('o', 'Ordered', 'completed', '3 May'), ms('s', 'Shipped', 'active', '5 May'), ms('d', 'Delivered', 'pending', 'Due 9 May')]

export const panelTimelineDemos: ComponentDemos = {
  guide: [{
    do: <W><PanelTimeline title="Delivery" idPrefix="g1" milestones={BASE} /></W>,
    dont: <W><PanelTimeline title="Delivery" idPrefix="g2" milestones={BASE.map((m) => ({ ...m, date: undefined }))} /></W>,
  }],
  a11y: [{
    do: <W><PanelTimeline title="Delivery" idPrefix="a1" milestones={[BASE[0], ms('s', 'Shipped', 'active', '5 May', [{ type: 'delay', date: '6 May', severity: 'warning', note: 'Late 2 days' }]), BASE[2]]} /></W>,
    dont: <W><PanelTimeline title="Delivery" idPrefix="a2" milestones={[BASE[0], ms('s', 'Shipped', 'active', '5 May', [{ type: 'delay', date: '6 May', severity: 'warning' }]), BASE[2]]} /></W>,
  }],
  anatomy: [
    {
      height: 280,
      markers: [
        { target: '[data-anatomy] > div > div > div > div:nth-child(1) > div:first-child > div:first-child', side: 'left' },
        { target: '[data-anatomy] > div > div > div > div:nth-child(2) > div:first-child > div:first-child', side: 'left' },
        { target: '[data-anatomy] > div > div > div > div:nth-child(3) > div:first-child > div:first-child', side: 'left' },
        { target: '[data-anatomy] > div > div > div > div:nth-child(1) > div:first-child > div:nth-child(2)', side: 'right' },
      ],
      view: <div data-anatomy><W><PanelTimeline title="Delivery" idPrefix="an" milestones={BASE} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><PanelTimeline title="Delivery" idPrefix="pv" milestones={BASE} /></W></div>,
}
