import { useEffect, useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  DetailPanelShell,
  PanelAlert,
  PanelInfoGrid,
  PanelTimeline,
  Pill,
  Tabs,
  useTabParam,
  useUrlPanel,
  type TimelineMilestone,
} from '@navanta-ai/design-system'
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

const URL_ORDERS = ['ORD-1847', 'ORD-1852', 'ORD-1860']
const URL_PANEL_TABS = [
  { id: 'summary', label: 'Summary' },
  { id: 'history', label: 'History' },
]

/** `useUrlPanel` keeps the open order in `?panel=`, `useTabParam` its tab in `?tab=`. */
function OpenFromTheAddressExample(args: DetailPanelShellProps) {
  const panel = useUrlPanel({ clearOnClose: ['tab'] })
  const [tab, setTab] = useTabParam('summary')
  // `panel.id` is null as soon as it closes; keep the last one so the title stays while it slides out.
  const [lastOpenId, setLastOpenId] = useState(panel.id ?? '')
  useEffect(() => {
    if (panel.id) setLastOpenId(panel.id)
  }, [panel.id])
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {URL_ORDERS.map((id) => (
          <Button key={id} variant="outline" onClick={() => panel.open(id)}>
            {id}
          </Button>
        ))}
      </div>
      {/* The canvas iframe hides its address, so the query string is printed here. */}
      <code className="text-[13px]">Address: {window.location.search || '(no query)'}</code>
      <DetailPanelShell
        {...args}
        open={panel.isOpen}
        onClose={panel.close}
        title={lastOpenId}
        statusRow={<Tabs tabs={URL_PANEL_TABS} activeTab={tab} onChange={setTab} />}
        footer={undefined}
      >
        {tab === 'summary' ? (
          <PanelInfoGrid
            title="Order details"
            rows={[
              { label: 'Order', value: lastOpenId, icon: Package },
              { label: 'Carrier', value: 'FedEx', icon: Truck },
            ]}
          />
        ) : (
          <PanelTimeline title="Delivery progress" milestones={milestones} idPrefix={`url-${lastOpenId || 'none'}`} />
        )}
      </DetailPanelShell>
    </div>
  )
}

/**
 * Open a panel from the address: click an order, then use the browser's Back (or the panel's close).
 * A reload keeps the panel and its tab open.
 */
export const OpenFromTheAddress: Story = {
  args: { actions: undefined, externalHref: undefined },
  render: (args) => <OpenFromTheAddressExample {...args} />,
  tags: ['!autodocs'],
}
