import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Chip, TabPanel, Tabs, type TabItem, type TabsProps } from '@navanta-ai/design-system'
import { ClipboardText, Package, Receipt, Truck, Warning } from '@phosphor-icons/react'

const orderTabs: TabItem[] = [
  { id: 'open', label: 'Open', badge: 18 },
  { id: 'shipped', label: 'Shipped', badge: 42 },
  { id: 'on-hold', label: 'On hold', badge: 3 },
  { id: 'cancelled', label: 'Cancelled' },
]

const iconTabs: TabItem[] = [
  { id: 'summary', label: 'Summary', icon: ClipboardText },
  { id: 'lines', label: 'Line items', icon: Package, badge: 12 },
  { id: 'shipments', label: 'Shipments', icon: Truck },
  { id: 'invoices', label: 'Invoices', icon: Receipt },
  { id: 'exceptions', label: 'Exceptions', icon: Warning, tone: 'critical', badge: 2 },
]

const panelCopy: Record<string, string> = {
  open: '18 sales orders are awaiting allocation across 6 dealers.',
  shipped: '42 orders shipped in the last 7 days; 3 are still in transit.',
  'on-hold': '3 orders are on credit hold pending dealer payment.',
  cancelled: 'No cancelled orders this month.',
}

/** Owns the active tab so clicks move it, and shows the matching panel. */
function TabsWithPanels({ onChange, ...args }: TabsProps) {
  const [active, setActive] = useState(args.activeTab ?? args.tabs[0]?.id ?? '')
  return (
    <div className="w-full max-w-xl">
      <Tabs
        {...args}
        activeTab={active}
        onChange={(id) => {
          setActive(id)
          onChange?.(id)
        }}
      />
      {args.tabs.map((tab) => (
        <TabPanel key={tab.id} tabId={tab.id} activeTab={active} className="text-sm text-muted-foreground">
          {panelCopy[tab.id] ?? `${tab.label} for order SO-10421.`}
        </TabPanel>
      ))}
    </div>
  )
}

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  args: { tabs: orderTabs, variant: 'underline', size: 'md', fullWidth: false, onChange: fn() },
  argTypes: {
    variant: { control: 'select', options: ['underline', 'pills', 'bordered', 'underline-pill'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    activeTab: { control: false },
    rightSlot: { control: false },
  },
  render: (args) => <TabsWithPanels key={args.variant} {...args} />,
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Underline: Story = {}
export const Pills: Story = { args: { variant: 'pills' } }
export const Bordered: Story = { args: { variant: 'bordered' } }
export const UnderlinePill: Story = {
  args: {
    variant: 'underline-pill',
    rightSlot: (
      <div className="flex gap-2">
        <Chip variant="danger" count={2}>Critical</Chip>
        <Chip variant="warning" count={5}>High</Chip>
      </div>
    ),
  },
}
export const WithIcons: Story = { args: { tabs: iconTabs } }
export const Small: Story = { args: { variant: 'pills', size: 'sm' } }
export const Large: Story = { args: { variant: 'pills', size: 'lg' } }
export const FullWidth: Story = { args: { variant: 'pills', fullWidth: true } }
export const DisabledTab: Story = {
  args: { tabs: orderTabs.map((tab) => (tab.id === 'cancelled' ? { ...tab, disabled: true } : tab)) },
}
export const LoadingCounts: Story = {
  args: { tabs: orderTabs.map((tab) => (tab.badge === undefined ? tab : { ...tab, badge: undefined, isBadgeLoading: true })) },
}
