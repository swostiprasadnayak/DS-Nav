import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelInfoGrid, Pill } from '@navanta-ai/design-system'
import { Buildings, CalendarBlank, CurrencyDollar, MapPin, Package, Truck } from '@phosphor-icons/react'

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
