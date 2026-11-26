import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, DetailPanelShell, PanelAlert, PanelInfoGrid, PanelTimeline, Pill, type TimelineMilestone } from '@navanta-ai/design-system'
import { CurrencyDollar, MapPin, Package, Truck } from '@phosphor-icons/react'

const milestones: TimelineMilestone[] = [
  { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
  { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 7', events: [{ type: 'In transit', date: 'May 7', severity: 'warning', note: 'Weather delay' }] },
  { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
]

type DetailPanelShellProps = ComponentProps<typeof DetailPanelShell>

/** A trigger button and the panel it opens; closing (X, backdrop, footer) puts it away. */
function PanelWithTrigger({ open: initiallyOpen, onClose, ...args }: DetailPanelShellProps) {
  const [open, setOpen] = useState(initiallyOpen)
  const close = () => {
    setOpen(false)
    onClose()
  }
  return (
    <>
      <Button onClick={() => setOpen(true)}>View order</Button>
      <DetailPanelShell
        {...args}
        open={open}
        onClose={close}
        footer={
          args.footer === undefined ? undefined : (
            <Button fullWidth onClick={close}>
              Close panel
            </Button>
          )
        }
      />
    </>
  )
}

const meta = {
  title: 'Components/Panel/DetailPanelShell',
  component: DetailPanelShell,
  args: {
    open: false,
    onClose: fn(),
    title: 'ORD-1847',
    subtitle: 'Delivery Tracking · $4,980.00',
    externalHref: '#',
    width: 400,
    footer: 'close',
    actions: (
      <div className="flex gap-2">
        <Button size="sm">Expedite</Button>
        <Button variant="secondary" size="sm">Contact carrier</Button>
      </div>
    ),
    children: (
      <div className="flex flex-col gap-4">
        <PanelAlert type="warning" title="Shipment delayed" description="Carrier reported a weather hold in transit." />
        <PanelInfoGrid
          title="Order details"
          rows={[
            { label: 'Order', value: 'ORD-1847', icon: Package },
            { label: 'Carrier', value: 'FedEx', icon: Truck },
            { label: 'Destination', value: 'Austin, TX', icon: MapPin },
            { label: 'Total', value: '$4,980.00', icon: CurrencyDollar },
          ]}
        />
        <PanelTimeline title="Delivery progress" milestones={milestones} idPrefix="ord-1847" />
      </div>
    ),
  },
  argTypes: {
    width: { control: { type: 'range', min: 320, max: 560, step: 10 } },
    actions: { control: false },
    statusRow: { control: false },
    children: { control: false },
    footer: { control: false },
  },
  render: (args) => <PanelWithTrigger key={String(args.open)} {...args} />,
} satisfies Meta<typeof DetailPanelShell>

export default meta
type Story = StoryObj<typeof meta>

/** Click "View order" to slide the panel in. */
export const Default: Story = {}

/** Opens on load. Kept out of the Docs page, where an open fixed panel would cover it. */
export const Open: Story = { args: { open: true }, tags: ['!autodocs'] }

export const WithStatusRow: Story = {
  args: {
    actions: undefined,
    statusRow: (
      <div className="flex gap-2">
        <Pill variant="warning">Delayed</Pill>
        <Pill variant="neutral">FedEx Ground</Pill>
      </div>
    ),
  },
}

export const Minimal: Story = {
  args: { subtitle: undefined, externalHref: undefined, actions: undefined, footer: undefined, width: 360 },
}
