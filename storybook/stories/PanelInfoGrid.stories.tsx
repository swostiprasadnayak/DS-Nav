import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelInfoGrid, Pill } from '@navanta-ai/design-system'
import { Buildings, CalendarBlank, CurrencyDollar, Envelope, Hash, MapPin, Package, Truck } from '@phosphor-icons/react'
import { fn } from 'storybook/test'

const meta = {
  title: 'Components/Panel/PanelInfoGrid',
  component: PanelInfoGrid,
  args: {
    title: 'Order details',
    rows: [
      { label: 'Order', value: 'ORD-1847', icon: Package },
      { label: 'Carrier', value: 'FedEx', icon: Truck },
      { label: 'Destination', value: 'Austin, TX', icon: MapPin },
      { label: 'Total', value: '$4,980.00', icon: CurrencyDollar },
      { label: 'Tracking', value: 'Open tracking', icon: Truck, link: true, href: '#' },
    ],
  },
  decorators: [(Story) => <div className="max-w-[400px]"><Story /></div>],
} satisfies Meta<typeof PanelInfoGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutIcons: Story = {
  args: {
    title: 'Statement',
    rows: [
      { label: 'Statement', value: 'ST-2026-03-118' },
      { label: 'Period', value: 'March 2026' },
      { label: 'Plant', value: 'Dalton #2' },
    ],
  },
}

export const RichValues: Story = {
  args: {
    title: 'Dealer account',
    rows: [
      { label: 'Dealer', value: 'Floor & More, Dalton', icon: Buildings },
      { label: 'Status', value: <Pill variant="warning">Credit hold</Pill>, icon: CurrencyDollar },
      { label: 'Last order', value: 'Mar 18, 2026', icon: CalendarBlank },
      { label: 'Account page', value: 'View in CRM', link: true, href: '#' },
    ],
  },
}

/** Label over value, two to a row, with a copy button, a link that opens the fact, a source line and a danger value. */
export const Stacked: Story = {
  args: {
    layout: 'stacked',
    columns: 2,
    title: 'Order',
    rows: [
      { label: 'Order number', value: 'ORD-1847', icon: Hash, copyValue: 'ORD-1847' },
      { label: 'Supplier', value: 'Globex', icon: Buildings, onSelect: fn() },
      { label: 'Ship to', value: 'Austin, TX', icon: MapPin, source: 'From the order' },
      { label: 'Due', value: 'Mar 12, 2026', icon: CalendarBlank, tone: 'danger', source: 'From the supplier' },
    ],
  },
  decorators: [(Story) => <div className="max-w-[560px]"><Story /></div>],
}

export const StackedFourColumns: Story = {
  args: {
    layout: 'stacked',
    columns: 4,
    title: 'Shipment',
    rows: [
      { label: 'Carrier', value: 'Northline Freight', icon: Truck },
      { label: 'Tracking', value: 'TRK-55012', icon: Hash, copyValue: 'TRK-55012' },
      { label: 'Shipped', value: 'Mar 3, 2026', icon: CalendarBlank },
      { label: 'Arrives', value: 'Mar 12, 2026', icon: CalendarBlank, tone: 'danger' },
    ],
  },
  decorators: [(Story) => <div className="max-w-[880px]"><Story /></div>],
}

/** Long values wrap inside their own column; the copy button stays at the top of the value. */
export const StackedLongText: Story = {
  args: {
    layout: 'stacked',
    columns: 2,
    title: 'Delivery',
    rows: [
      { label: 'Ship to', value: '1200 Harbor Way, Receiving Dock 4, North Industrial Park, Riverside', icon: MapPin, copyValue: '1200 Harbor Way, Receiving Dock 4, North Industrial Park, Riverside' },
      { label: 'Contact', value: 'receiving.desk.north-industrial-park@example.com', icon: Envelope, copyValue: 'receiving.desk.north-industrial-park@example.com' },
      { label: 'Notes', value: 'Call the desk 30 minutes before arrival; the gate closes at 4 pm and trucks over 40 ft use the side entrance.', source: 'From the buyer’s email of Mar 2, sent to the whole receiving team' },
    ],
  },
  decorators: [(Story) => <div className="max-w-[480px]"><Story /></div>],
}

/** The new row options also work in the default side-by-side layout. */
export const InlineWithCopyAndSource: Story = {
  args: {
    title: 'Order details',
    rows: [
      { label: 'Order', value: 'ORD-1847', icon: Package, copyValue: 'ORD-1847' },
      { label: 'Total', value: '$4,980.00', icon: CurrencyDollar, source: 'From the invoice' },
      { label: 'Due', value: 'Mar 12, 2026', icon: CalendarBlank, tone: 'danger' },
    ],
  },
}
