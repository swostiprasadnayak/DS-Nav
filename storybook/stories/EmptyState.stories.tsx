import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, EmptyState } from '@navanta-ai/design-system'
import { MagnifyingGlass, Package, Star } from '@phosphor-icons/react'

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  args: {
    icon: <Package weight="duotone" />,
    title: 'No orders yet',
    description: 'When dealers place orders, they’ll appear here.',
    action: <Button size="sm" onClick={fn()}>New order</Button>,
    size: 'md',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: false },
    action: { control: false },
  },
  decorators: [(Story) => <div className="rounded-xl border border-border" style={{ maxWidth: 480 }}><Story /></div>],
} satisfies Meta<typeof EmptyState>

export default meta
type Story = StoryObj<typeof meta>

/** First-time empty: offer a primary action. */
export const Default: Story = {}

/** No results: offer a way to clear. */
export const NoResults: Story = {
  args: {
    icon: <MagnifyingGlass weight="duotone" />,
    title: 'No matching orders',
    description: 'Try adjusting your search or filters.',
    action: <Button variant="outline" size="sm" onClick={fn()}>Clear filters</Button>,
  },
}

/** An inline link directly under the description, instead of a button. */
export const WithLink: Story = {
  args: {
    icon: <Star weight="duotone" />,
    title: 'Your watchlist is empty',
    description: 'Star an order to track it here for quick access.',
    action: undefined,
    link: { label: 'Search the order you want to track.', onClick: fn() },
  },
}

export const Small: Story = { args: { size: 'sm' } }

export const TitleOnly: Story = { args: { icon: undefined, description: undefined, action: undefined, title: 'No statements this cycle' } }
