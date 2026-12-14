import type { Meta, StoryObj } from '@storybook/react-vite'
import { StepDots } from '@navanta-ai/design-system'

const deliverySteps = ['Open', 'Picked', 'Shipped', 'Received', 'Delivered'] as const

const meta = {
  title: 'Components/StepDots',
  component: StepDots,
  args: { count: 5, reached: 2, size: 8, label: 'Shipped, step 3 of 5' },
  argTypes: {
    reached: { control: { type: 'range', min: -1, max: 4, step: 1 } },
    currentTone: { control: 'inline-radio', options: ['success', 'danger'] },
    size: { control: { type: 'range', min: 4, max: 16, step: 1 } },
  },
} satisfies Meta<typeof StepDots>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const NotStarted: Story = { args: { reached: -1, label: 'Not started, step 0 of 5' } }
export const Complete: Story = { args: { reached: 4, label: 'Delivered, step 5 of 5' } }
export const Large: Story = { args: { size: 12 } }

export const WithCaptions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {deliverySteps.map((stepLabel, stepIndex) => (
        <span key={stepLabel} className="flex flex-col items-start gap-1">
          <StepDots count={deliverySteps.length} reached={stepIndex} />
          <span className="text-xs text-[var(--text-secondary)]">{stepLabel}</span>
        </span>
      ))}
    </div>
  ),
}

/** The current step needs the user: its dot turns red, the steps before it stay green. The label says so. */
export const CurrentNeedsAction: Story = {
  args: { currentTone: 'danger', label: 'Shipped, step 3 of 5, needs action' },
}

/** Red only marks the step to act on; the caption carries the same words. */
export const NeedsActionWithCaption: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      <span className="flex flex-col items-start gap-1">
        <StepDots count={5} reached={1} />
        <span className="text-xs text-muted-foreground">Picked</span>
      </span>
      <span className="flex flex-col items-start gap-1">
        <StepDots count={5} reached={2} currentTone="danger" />
        <span className="text-xs text-muted-foreground">Shipped · needs action</span>
      </span>
    </div>
  ),
}
