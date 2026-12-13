import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import { Button, PanelAlert } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Panel/PanelAlert',
  component: PanelAlert,
  args: { type: 'warning', title: 'Shipment delayed', description: 'The carrier reported a weather hold in transit for SO-10421.' },
  argTypes: { type: { control: 'inline-radio', options: ['danger', 'warning', 'info', 'success', 'cancelled', 'neutral'] }, action: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>],
} satisfies Meta<typeof PanelAlert>

export default meta
type Story = StoryObj<typeof meta>

export const Warning: Story = {}
export const Danger: Story = { args: { type: 'danger', title: 'Payment failed', description: 'The dealer’s card on file was declined during capture.' } }
export const Info: Story = { args: { type: 'info', title: 'Tracking enabled', description: 'Live tracking updates will appear here as they arrive.' } }
export const Success: Story = { args: { type: 'success', title: 'Delivered on time', description: 'The order arrived at Store 12 · Austin within the promised window.' } }
export const Cancelled: Story = { args: { type: 'cancelled', title: 'Order cancelled', description: 'SO-10423 was cancelled before fulfilment.' } }
export const WithBoldText: Story = { args: { boldText: 'New delivery date: Friday, 5 December' } }

/** A calm grey note (`type="neutral"`). */
export const Neutral: Story = { args: { type: 'neutral', title: 'Prices held until Friday', description: 'Quotes after that need a new review.' } }

/** A done bar: no description, an Undo at the end. */
export const DoneWithUndo: Story = {
  args: {
    type: 'success',
    title: 'Approved',
    description: undefined,
    action: <Button variant="outline" size="sm" iconLeft={<ArrowCounterClockwise size={14} />} onClick={fn()}>Undo</Button>,
  },
}

/** A closed record with a way back. */
export const NoteWithReopen: Story = {
  args: {
    type: 'neutral',
    title: 'Closed',
    description: 'No action needed.',
    action: <Button variant="outline" size="sm" onClick={fn()}>Reopen</Button>,
  },
}

export const TitleOnly: Story = { args: { type: 'info', title: 'Tracking enabled', description: undefined } }

export const LongText: Story = {
  args: {
    type: 'warning',
    title: 'Two suppliers have not confirmed the ship week for the next three orders',
    description: 'Ask both for a firm week before Friday, or move the orders to the backup supplier, which can ship from stock.',
    action: <Button variant="outline" size="sm" onClick={fn()}>Remind</Button>,
  },
}
