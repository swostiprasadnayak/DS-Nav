import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelAlert } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Panel/PanelAlert',
  component: PanelAlert,
  args: { type: 'warning', title: 'Shipment delayed', description: 'The carrier reported a weather hold in transit for SO-10421.' },
  argTypes: { type: { control: 'inline-radio', options: ['danger', 'warning', 'info', 'success', 'cancelled'] } },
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
