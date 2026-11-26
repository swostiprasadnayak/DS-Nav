import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Breadcrumbs } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  args: {
    items: [
      { label: 'Dealers', href: '#' },
      { label: 'Floor & More, Dalton', href: '#' },
      { label: 'Order SO-10421' },
    ],
  },
} satisfies Meta<typeof Breadcrumbs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Collapsed: Story = {
  args: {
    maxItems: 3,
    items: [
      { label: 'Home', href: '#' },
      { label: 'Planning', href: '#' },
      { label: 'Stores', href: '#' },
      { label: 'Store 0142 · Houston', href: '#' },
      { label: 'Replenishment rules' },
    ],
  },
}

export const ButtonItems: Story = {
  args: {
    items: [
      { label: 'Statements', onClick: fn() },
      { label: 'March 2026', onClick: fn() },
      { label: 'Finding #37' },
    ],
  },
}

export const CustomSeparator: Story = { args: { separator: <span>/</span> } }
