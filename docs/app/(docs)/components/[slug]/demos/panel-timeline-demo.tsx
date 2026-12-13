'use client'

import { PanelTimeline, type TimelineActivity } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const MILESTONES = [
  {
    id: 'ordered',
    label: 'Ordered',
    status: 'completed' as const,
    date: 'May 3',
    events: [{ type: 'PO issued', date: 'May 3', severity: 'info' as const }],
  },
  {
    id: 'processing',
    label: 'Processing',
    status: 'completed' as const,
    date: 'May 5',
    events: [{ type: 'Picked & packed', date: 'May 5', severity: 'info' as const }],
  },
  {
    id: 'shipped',
    label: 'Shipped',
    status: 'active' as const,
    date: 'May 7',
    events: [{ type: 'In transit', date: 'May 7', severity: 'warning' as const, note: 'Weather delay in transit hub' }],
  },
  {
    id: 'delivered',
    label: 'Delivered',
    status: 'pending' as const,
    events: [],
  },
]

const ACTIVITY: TimelineActivity[] = [
  { id: 'a1', day: 'Yesterday', at: '16:05', actor: 'Sam Rivera', actorKind: 'person', what: 'Raised the request', ref: 'REQ-0042' },
  { id: 'a2', day: 'Yesterday', at: '16:06', actor: 'System', actorKind: 'system', what: 'Routed to buying' },
  { id: 'a3', day: 'Today', at: '09:12', actor: 'Atlas', actorKind: 'agent', what: 'Drafted the order', note: 'Cheaper quote picked', tag: 'Auto' },
  { id: 'a4', day: 'Today', at: '09:40', actor: 'Alex Kim', actorKind: 'person', isYou: true, what: 'Approved the order', note: 'Within budget', ref: 'PO-1001' },
]

export function PanelTimelineDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      codeTemplate={() => `import { PanelTimeline, type TimelineActivity } from '@navanta-ai/design-system'

const milestones = [
  { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
  { id: 'processing', label: 'Processing', status: 'completed', date: 'May 5', events: [{ type: 'Picked & packed', date: 'May 5', severity: 'info' }] },
  { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 7', events: [{ type: 'In transit', date: 'May 7', severity: 'warning', note: 'Weather delay in transit hub' }] },
  { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
]

export default function Example() {
  return <PanelTimeline title="Delivery progress" milestones={milestones} idPrefix="order-1847" />
}

// Activity log: who did what, when. Rows with a day are grouped.
const activity = [
  { id: 'a1', day: 'Yesterday', at: '16:05', actor: 'Sam Rivera', actorKind: 'person', what: 'Raised the request', ref: 'REQ-0042' },
  { id: 'a2', day: 'Yesterday', at: '16:06', actor: 'System', actorKind: 'system', what: 'Routed to buying' },
  { id: 'a3', day: 'Today', at: '09:12', actor: 'Atlas', actorKind: 'agent', what: 'Drafted the order', note: 'Cheaper quote picked', tag: 'Auto' },
  { id: 'a4', day: 'Today', at: '09:40', actor: 'Alex Kim', actorKind: 'person', isYou: true, what: 'Approved the order', note: 'Within budget', ref: 'PO-1001' },
]

export function ActivityExample() {
  return <PanelTimeline title="Activity" activity={activity} />
}`}
      renderPreview={() => (
        <div className="grid w-full max-w-[760px] gap-8 sm:grid-cols-2">
          <PanelTimeline title="Delivery progress" milestones={MILESTONES} idPrefix="demo" />
          <PanelTimeline title="Activity" activity={ACTIVITY} />
        </div>
      )}
    />
  )
}
