import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusStepper, type StatusStepperStep } from '@navanta-ai/design-system'
import { Package, Receipt } from '@phosphor-icons/react'

const orderStages = ['Placed', 'Packed', 'Shipped', 'Delivered to account'] as const
const stageDates = ['2 Sep', '3 Sep', '5 Sep', '8 Sep'] as const

/** Every stage before `current` completed, that one `status`, the rest pending. */
function stepsUpTo(current: number, status: 'active' | 'error', withDates = true): StatusStepperStep[] {
  return orderStages.map((label, index) => {
    const date = withDates ? stageDates[index] : undefined
    if (index < current) return { label, status: 'completed', date }
    if (index === current) return { label, status, count: 4, date }
    return { label, status: 'pending' }
  })
}

const meta = {
  title: 'Components/StatusStepper',
  component: StatusStepper,
  args: { title: 'Order Status', icon: Package, totalItems: 4, steps: stepsUpTo(1, 'active') },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div className="w-full max-w-[640px] bg-[var(--surface-grey)] p-6"><Story /></div>],
} satisfies Meta<typeof StatusStepper>

export default meta
type Story = StoryObj<typeof meta>

export const InProgress: Story = {}
export const NeedsAttention: Story = { args: { steps: stepsUpTo(2, 'error') } }
export const NotStarted: Story = { args: { steps: stepsUpTo(-1, 'active') } }
export const Completed: Story = { args: { steps: orderStages.map((label, i) => ({ label, status: 'completed', date: stageDates[i] })) } }
export const WithoutDates: Story = { args: { steps: stepsUpTo(2, 'active', false) } }

export const WithFooter: Story = {
  args: {
    title: 'PO Status',
    icon: Receipt,
    totalItems: 1,
    steps: [
      { label: 'Surfaced', status: 'completed' },
      { label: 'Accepted', status: 'completed' },
      { label: 'Committed', status: 'pending' },
    ],
    children: (
      <p className="m-0 w-full px-4 pb-4 text-[13px] text-[var(--text-secondary)]">
        PO-2041 from Northwind Foods is waiting on buyer commitment before Friday's cut-off.
      </p>
    ),
  },
}
