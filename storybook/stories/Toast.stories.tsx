import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, Toast, ToastProvider, Toaster, useToast, type ToastPosition } from '@navanta-ai/design-system'

const POSITIONS: ToastPosition[] = ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center']

const meta = {
  title: 'Components/Toast',
  component: Toast,
  // duration 0 keeps the toast on screen; with a duration it fades out once the time is up.
  args: {
    type: 'info',
    title: 'Statement imported',
    message: 'ST-2025-118 from Floor & More, Dalton is ready for review.',
    duration: 0,
    position: 'bottom-right',
    onClose: fn(),
  },
  argTypes: {
    type: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    position: { control: 'select', options: POSITIONS },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<typeof Toast>

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Success: Story = { args: { type: 'success', title: 'Order shipped', message: 'SO-10422 left the Dalton DC with 12 cartons.' } }
export const Warning: Story = { args: { type: 'warning', title: 'Low stock', message: 'Store 18 · Dallas runs out of oak plank in 5 days.' } }
export const Error: Story = { args: { type: 'error', title: 'Sync failed', message: 'Dealer prices could not be saved. Try again in a minute.' } }
export const MessageOnly: Story = { args: { title: undefined, message: 'Rule “Freight over $500” saved.' } }
export const WithoutCloseButton: Story = { args: { onClose: undefined } }

function ToastButtons({ position }: { position: ToastPosition }) {
  const { addToast } = useToast()
  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => addToast('SO-10422 left the Dalton DC with 12 cartons.', { type: 'success', title: 'Order shipped', position })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => addToast('ST-2025-118 is ready for review.', { type: 'info', title: 'Statement imported', position })}>
        Info
      </Button>
      <Button variant="outline" onClick={() => addToast('Store 18 · Dallas runs out of oak plank in 5 days.', { type: 'warning', title: 'Low stock', position })}>
        Warning
      </Button>
      <Button variant="destructive" onClick={() => addToast('Dealer prices could not be saved.', { type: 'error', title: 'Sync failed', position })}>
        Error
      </Button>
    </div>
  )
}

/** How an app uses toasts: `ToastProvider` + `Toaster` once at the root, `useToast().addToast(...)` anywhere. */
export const WithToaster: Story = {
  decorators: [(Story) => <ToastProvider><Story /><Toaster /></ToastProvider>],
  render: (args) => <ToastButtons position={args.position ?? 'bottom-right'} />,
}
