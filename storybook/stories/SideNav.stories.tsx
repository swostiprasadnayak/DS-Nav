import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SideNav, type SideNavProps, type SideNavSection } from '@navanta-ai/design-system'
import { Briefcase, Cardholder, ChatsCircle, ClipboardText, Gift, Package, SquaresFour, Tag } from '@phosphor-icons/react'

const sections: SideNavSection[] = [
  {
    label: 'Core Operations',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: SquaresFour },
      { key: 'orders', label: 'Order Tracking', icon: Package },
      { key: 'inventory', label: 'Price & Inventory', icon: Tag },
    ],
  },
  {
    label: 'Service & Finance',
    items: [
      { key: 'claims', label: 'Claims & RMA', icon: ClipboardText },
      { key: 'cases', label: 'Case Management', icon: ChatsCircle },
      { key: 'credit', label: 'Credit', icon: Cardholder },
    ],
  },
  {
    label: 'Value-Add',
    items: [
      { key: 'loyalty', label: 'Loyalty Program', icon: Gift },
      { key: 'parts', label: 'Parts & Lookup', icon: Briefcase },
    ],
  },
]

const sectionsWithWords: SideNavSection[] = [
  {
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: SquaresFour, railWord: 'Home' },
      { key: 'orders', label: 'Order Tracking', icon: Package, railWord: 'Orders', badge: 7 },
      { key: 'inventory', label: 'Price & Inventory', icon: Tag, railWord: 'Inventory' },
    ],
  },
  {
    items: [
      { key: 'claims', label: 'Claims & RMA', icon: ClipboardText, railWord: 'Claims' },
      { key: 'cases', label: 'Case Management', icon: ChatsCircle, railWord: 'Cases', badge: 0 },
    ],
  },
]

const user = { name: 'John Smith', description: 'Portal Admin', initials: 'JS', color: '#2b58a1' }

/** Stand-ins for the brand assets, which this Storybook does not serve. */
const logo = <span className="px-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]">Navanta</span>
const monogram = (
  <span className="grid size-7 place-items-center rounded-md bg-[var(--primary)] text-sm font-semibold text-[var(--primary-foreground)]">N</span>
)

/** Owns the active item so clicks move it; the box keeps the overlay panel inside the canvas. */
function NavFrame({ onNavigate, ...args }: SideNavProps) {
  const [activeKey, setActiveKey] = useState(args.activeKey)
  return (
    <div className="relative flex h-[560px] w-full overflow-hidden rounded-lg border border-border bg-[var(--surface-base)]">
      <SideNav
        {...args}
        activeKey={activeKey}
        onNavigate={(item) => {
          setActiveKey(item.key)
          onNavigate?.(item)
        }}
      />
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        Dealer portal content
      </div>
    </div>
  )
}

const meta = {
  title: 'Components/SideNav',
  component: SideNav,
  parameters: { layout: 'fullscreen' },
  args: {
    sections,
    activeKey: 'dashboard',
    logo,
    logoCollapsed: monogram,
    user,
    overlayIn: 'container',
    railLabels: 'none',
    defaultExpanded: false,
    onNavigate: fn(),
    onUserClick: fn(),
    onSettingsClick: fn(),
    onExpandedChange: fn(),
  },
  argTypes: {
    railLabels: { control: 'inline-radio', options: ['none', 'words'] },
    overlayIn: { control: 'inline-radio', options: ['viewport', 'container'] },
    sections: { control: false },
    logo: { control: false },
    logoCollapsed: { control: false },
  },
  render: (args) => <NavFrame key={`${args.defaultExpanded}-${args.railLabels}`} {...args} />,
} satisfies Meta<typeof SideNav>

export default meta
type Story = StoryObj<typeof meta>

export const Rail: Story = {}
export const Expanded: Story = { args: { defaultExpanded: true } }
export const RailWordsAndBadges: Story = { args: { sections: sectionsWithWords, railLabels: 'words', activeKey: 'orders' } }
export const WithoutUserOrSettings: Story = { args: { user: undefined, onSettingsClick: undefined } }
