import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Radio } from '@navanta-ai/design-system'

const SHIPPING_OPTIONS = [
  { value: 'standard', label: 'Standard freight', helperText: 'Arrives in 3–5 business days', badge: 'Free' },
  { value: 'express', label: 'Express freight', helperText: 'Arrives in 1–2 business days', badge: '$120' },
  { value: 'will-call', label: 'Will call', helperText: 'Dealer picks up at the Dalton DC', badge: '$0' },
]

const PRIORITY_OPTIONS = ['Ship complete', 'Ship as available', 'Hold for review']

function PriorityGroup({ error, disabled }: { error?: string; disabled?: boolean }) {
  const [picked, setPicked] = useState(PRIORITY_OPTIONS[0])
  return (
    <div role="radiogroup" aria-label="Fulfilment" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {PRIORITY_OPTIONS.map((option, index) => (
        <Radio
          key={option}
          name="fulfilment"
          label={option}
          checked={picked === option}
          onChange={() => setPicked(option)}
          error={index === 0 ? error : undefined}
          disabled={disabled}
        />
      ))}
    </div>
  )
}

function ShippingCards({ error, disabled }: { error?: string; disabled?: boolean }) {
  const [picked, setPicked] = useState('express')
  return (
    <div role="radiogroup" aria-label="Shipping" style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 380 }}>
      {SHIPPING_OPTIONS.map((option, index) => (
        <Radio
          key={option.value}
          card
          name="shipping"
          label={option.label}
          helperText={option.helperText}
          badge={<span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">{option.badge}</span>}
          checked={picked === option.value}
          onChange={() => setPicked(option.value)}
          error={index === 0 ? error : undefined}
          disabled={disabled}
        />
      ))}
    </div>
  )
}

const meta = {
  title: 'Components/Radio',
  component: Radio,
  args: { name: 'fulfilment-single', label: 'Ship complete', card: false, disabled: false, onChange: fn() },
  argTypes: {
    card: { control: 'boolean' },
    error: { control: 'text' },
  },
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const WithHelperText: Story = { args: { helperText: 'The order waits until every line is in stock.' } }
export const WithError: Story = { args: { error: 'Pick how the order ships.' } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }
export const Card: Story = {
  args: {
    card: true,
    defaultChecked: true,
    label: 'Express freight',
    helperText: 'Arrives in 1–2 business days',
    badge: <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">$120</span>,
  },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
}

export const Group: Story = { render: () => <PriorityGroup /> }
export const GroupWithError: Story = { render: () => <PriorityGroup error="Pick how the order ships." /> }
export const GroupDisabled: Story = { render: () => <PriorityGroup disabled /> }
export const CardGroup: Story = { render: () => <ShippingCards /> }
export const CardGroupWithError: Story = { render: () => <ShippingCards error="Express is not available for this dealer." /> }
export const CardGroupDisabled: Story = { render: () => <ShippingCards disabled /> }
