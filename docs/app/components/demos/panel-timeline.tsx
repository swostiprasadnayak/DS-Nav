'use client'

import React from 'react'
import { PanelTimeline, type TimelineActivity, type TimelineMilestone } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children, w = 260 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const ms = (id: string, label: string, status: TimelineMilestone['status'], date?: string, events: TimelineMilestone['events'] = []): TimelineMilestone => ({ id, label, status, date, events })
const BASE = [ms('o', 'Ordered', 'completed', '3 May'), ms('s', 'Shipped', 'active', '5 May'), ms('d', 'Delivered', 'pending', 'Due 9 May')]

const LOG: TimelineActivity[] = [
  { id: 'a1', day: 'Yesterday', at: '16:05', actor: 'Sam Rivera', actorKind: 'person', what: 'Raised the request', tag: 'New' },
  { id: 'a2', day: 'Yesterday', at: '16:06', actor: 'System', actorKind: 'system', what: 'Routed to buying' },
  { id: 'a3', day: 'Today', at: '09:12', actor: 'Atlas', actorKind: 'agent', what: 'Drafted the order', note: 'Cheaper quote picked' },
  { id: 'a4', day: 'Today', at: '09:40', actor: 'Alex Kim', actorKind: 'person', isYou: true, what: 'Approved the order', note: 'Within budget', ref: 'PO-1001' },
]
const LOG_FIRST = [{ ...LOG[0], note: 'For the new store' }, ...LOG.slice(1)]

export const panelTimelineDemos: ComponentDemos = {
  guide: [
    {
      do: <W><PanelTimeline title="Delivery" idPrefix="g1" milestones={BASE} /></W>,
      dont: <W><PanelTimeline title="Delivery" idPrefix="g2" milestones={BASE.map((m) => ({ ...m, date: undefined }))} /></W>,
    },
    {
      do: <W><PanelTimeline title="Activity" activity={LOG.slice(2).map(({ day, ...a }) => a)} /></W>,
      dont: <W><PanelTimeline title="Activity" idPrefix="g4" milestones={[ms('q', 'Atlas drafted the order', 'completed', 'Today · Cheaper quote picked'), ms('r', 'Alex approved the order', 'completed', 'Today · Within budget')]} /></W>,
    },
  ],
  a11y: [
    {
      do: <W><PanelTimeline title="Delivery" idPrefix="a1" milestones={[BASE[0], ms('s', 'Shipped', 'active', '5 May', [{ type: 'delay', date: '6 May', severity: 'warning', note: 'Late 2 days' }]), BASE[2]]} /></W>,
      dont: <W><PanelTimeline title="Delivery" idPrefix="a2" milestones={[BASE[0], ms('s', 'Shipped', 'active', '5 May', [{ type: 'delay', date: '6 May', severity: 'warning' }]), BASE[2]]} /></W>,
    },
    {
      do: <W><PanelTimeline title="Activity" activity={LOG.slice(2).map(({ day, ...a }) => a)} /></W>,
      dont: <W><PanelTimeline title="Activity" idPrefix="a4" milestones={[ms('q', 'Drafted the order', 'completed', '09:12'), ms('r', 'Approved the order', 'completed', '09:40')]} /></W>,
    },
  ],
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
    {
      height: 420,
      markers: [
        { target: '[data-anatomy] [role="group"] [role="group"]:first-child > span', side: 'right' },
        { target: '[data-anatomy] ol li:first-child > div:first-child > span:first-child', side: 'left' },
        { target: '[data-anatomy] ol li:first-child > div:nth-child(2) > span:first-child > span:first-child', side: 'top' },
        { target: '[data-anatomy] ol li:first-child > div:nth-child(2) > span:first-child > span.self-center', side: 'right' },
        { target: '[data-anatomy] ol li:first-child > div:nth-child(2) > span:nth-child(3)', side: 'bottom' },
      ],
      view: <div data-anatomy><W w={280}><PanelTimeline title="Activity" activity={LOG_FIRST} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><PanelTimeline title="Delivery" idPrefix="pv" milestones={BASE} /></W></div>,
}
