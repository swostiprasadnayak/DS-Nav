import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelTimeline, type TimelineMilestone } from '@navanta-ai/design-system'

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
