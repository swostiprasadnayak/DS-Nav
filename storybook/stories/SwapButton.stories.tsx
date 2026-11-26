import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SwapButton, type SwapButtonProps } from '@navanta-ai/design-system'

const SWAP_LABEL = 'Swap the list and the table'
const DISABLED_REASON = 'Swap needs SKUs in the table'

/** Two cards with the edge swap button on the first; a click trades their places. */
function SwapPair(props: SwapButtonProps) {
  const [isSwapped, setIsSwapped] = useState(false)
  const cards = isSwapped ? ['Stores', 'SKUs'] : ['SKUs', 'Stores']
  return (
    <div className="flex items-start" style={{ gap: 16 }}>
      {cards.map((cardName, index) => (
        <div
          key={cardName}
          className="relative rounded-xl bg-[var(--surface-base)] p-4 text-sm font-semibold"
          style={{ width: 200, height: 96, boxShadow: '0 0 1px rgba(0,0,0,0.25), 0 1px 4px rgba(0,0,0,0.06)' }}
        >
          {cardName}
          {index === 0 && (
            <SwapButton
              {...props}
              placement="edge"
              onSwap={() => {
                setIsSwapped((current) => !current)
                props.onSwap()
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

const meta = {
  title: 'Components/SwapButton',
  component: SwapButton,
  args: {
    canSwap: true,
    onSwap: fn(),
    label: SWAP_LABEL,
    disabledReason: DISABLED_REASON,
    placement: 'inline',
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['edge', 'inline'] },
  },
} satisfies Meta<typeof SwapButton>

export default meta
type Story = StoryObj<typeof meta>

export const Inline: Story = {}
/** Disabled, it stays in place as a solid grey control; hover for the reason. */
export const Disabled: Story = { args: { canSwap: false } }
export const InlineBeforeAHeading: Story = {
  render: (args) => (
    <span className="flex items-center gap-2 text-sm font-semibold">
      <SwapButton {...args} placement="inline" />
      Stores
    </span>
  ),
}
/** On the right edge of the first card (hidden under 1100px wide). */
export const EdgeBetweenCards: Story = {
  args: { placement: 'edge' },
  render: (args) => <SwapPair {...args} />,
}
export const EdgeDisabled: Story = {
  args: { placement: 'edge', canSwap: false },
  render: (args) => <SwapPair {...args} />,
}
