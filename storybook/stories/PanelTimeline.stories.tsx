import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelTimeline, type TimelineActivity, type TimelineMilestone } from '@navanta-ai/design-system'

const inTransit: TimelineMilestone[] = [
  { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
  { id: 'processing', label: 'Processing', status: 'completed', date: 'May 5', events: [{ type: 'Picked & packed', date: 'May 5', severity: 'info' }] },
  { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 7', events: [{ type: 'In transit', date: 'May 7', severity: 'warning', note: 'Weather delay in transit hub' }] },
  { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
]

const meta = {
  title: 'Components/Panel/PanelTimeline',
  component: PanelTimeline,
  args: { title: 'Delivery progress', milestones: inTransit, idPrefix: 'ord-1847' },
  decorators: [(Story) => <div className="max-w-[400px]"><Story /></div>],
} satisfies Meta<typeof PanelTimeline>

export default meta
type Story = StoryObj<typeof meta>

export const WarningInTransit: Story = {}

export const OnTrack: Story = {
  args: {
    idPrefix: 'ord-1852',
    milestones: [
      { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
      { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 6', events: [{ type: 'Departed DC', date: 'May 6', severity: 'info' }] },
      { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
    ],
  },
}

export const Critical: Story = {
  args: {
    idPrefix: 'ord-1860',
    milestones: [
      { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 2', events: [{ type: 'PO issued', date: 'May 2', severity: 'info' }] },
      { id: 'shipped', label: 'Shipped', status: 'completed', date: 'May 4', events: [{ type: 'Damaged in transit', date: 'May 5', severity: 'critical', note: '3 of 12 cartons crushed' }] },
      { id: 'delivered', label: 'Delivered', status: 'active', date: 'May 8', events: [{ type: 'Claim opened', date: 'May 8', severity: 'warning' }] },
    ],
  },
}

export const Delivered: Story = {
  args: {
    title: 'Delivery Status',
    idPrefix: 'ord-1801',
    milestones: [
      { id: 'ordered', label: 'Ordered', status: 'completed', date: 'Apr 21', events: [{ type: 'PO issued', date: 'Apr 21', severity: 'info' }] },
      { id: 'shipped', label: 'Shipped', status: 'completed', date: 'Apr 23', events: [{ type: 'In transit', date: 'Apr 23', severity: 'warning', note: 'Held at hub', resolved: true }] },
      { id: 'delivered', label: 'Delivered', status: 'completed', date: 'Apr 25', events: [{ type: 'Signed by dealer', date: 'Apr 25', severity: 'info' }] },
    ],
  },
}

/* ── Activity log (opt-in `activity`) ─────────────────────────────────────── */

const activity: TimelineActivity[] = [
  { id: 'a1', day: 'Yesterday', at: '16:05', actor: 'Sam Rivera', actorKind: 'person', what: 'Raised the request', ref: 'REQ-0042' },
  { id: 'a2', day: 'Yesterday', at: '16:06', actor: 'System', actorKind: 'system', what: 'Routed to buying' },
  { id: 'a3', day: 'Today', at: '09:12', actor: 'Atlas', actorKind: 'agent', what: 'Drafted the order', note: 'Two quotes compared; cheaper one picked', tag: 'Auto' },
  { id: 'a4', day: 'Today', at: '09:40', actor: 'Alex Kim', actorKind: 'person', isYou: true, what: 'Approved the order', note: 'Within budget', ref: 'PO-1001' },
]

/** Who did what, when: actor ring (person, agent, system), "You" for your own rows, a note, a record and a tag. */
export const ActivityLog: Story = {
  args: { title: 'Activity', milestones: undefined, activity: activity.map(({ day, ...a }) => a) },
}

/** Rows with a `day` are grouped under one heading per day. */
export const ActivityByDay: Story = { args: { title: 'Activity', milestones: undefined, activity } }

export const ActivityNewestFirst: Story = { args: { title: 'Activity', milestones: undefined, activity, newestFirst: true } }

export const ActivityEmpty: Story = { args: { title: 'Activity', milestones: undefined, activity: [] } }

export const ActivityLongText: Story = {
  args: {
    title: 'Activity',
    milestones: undefined,
    activity: [
      {
        id: 'l1',
        at: '11 Aug 02:14',
        actor: 'Procurement review board, regional',
        actorKind: 'person',
        what: 'Sent the order back for a second quote because the first supplier could not confirm the ship week',
        note: 'Ask for a firm ship week and a price held for thirty days before this comes back for approval',
        ref: 'PO-1001',
        tag: 'Needs a reply',
      },
      { id: 'l2', at: '11 Aug 02:20', actor: 'Atlas', actorKind: 'agent', what: 'Asked two more suppliers for quotes' },
    ],
  },
}

/** `note` on a milestone shows on any row, not only for issues. */
export const MilestoneNote: Story = {
  args: {
    idPrefix: 'ord-note',
    milestones: [
      { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', note: 'Placed by phone', events: [] },
      { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 6', note: 'Two boxes', events: [] },
      { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
    ],
  },
}
