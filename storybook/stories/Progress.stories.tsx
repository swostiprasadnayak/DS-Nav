import type { Meta, StoryObj } from '@storybook/react-vite'
import { CircularProgress, Progress } from '@navanta-ai/design-system'

const VARIANTS = ['default', 'neutral', 'success', 'warning', 'error'] as const

const meta = {
  title: 'Components/Progress',
  component: Progress,
  args: { value: 66, max: 100, variant: 'default', size: 'md', showLabel: true, striped: false, indeterminate: false, disabled: false },
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  decorators: [(Story) => <div style={{ maxWidth: 384 }}><Story /></div>],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Neutral: Story = { args: { variant: 'neutral' } }
export const Success: Story = { args: { variant: 'success', value: 100 } }
export const Warning: Story = { args: { variant: 'warning', value: 82 } }
export const Error: Story = { args: { variant: 'error', value: 34 } }
export const Small: Story = { args: { size: 'sm', showLabel: false } }
export const Large: Story = { args: { size: 'lg' } }
export const Striped: Story = { args: { striped: true } }
export const Indeterminate: Story = { args: { indeterminate: true, showLabel: false } }
export const Disabled: Story = { args: { value: 45, disabled: true } }

/** Every semantic gradient, plus disabled. */
export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {VARIANTS.map((variant) => (
        <Progress key={variant} {...args} variant={variant} />
      ))}
      <Progress {...args} value={45} disabled />
    </div>
  ),
}

/** The circular form: `CircularProgress` takes the same variants, with `size` as a pixel diameter. */
export const Circular: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-6">
      {VARIANTS.map((variant) => (
        <CircularProgress key={variant} value={args.value} variant={variant} showLabel={args.showLabel} />
      ))}
      <CircularProgress value={45} disabled showLabel={args.showLabel} />
      <CircularProgress indeterminate size={64} />
    </div>
  ),
}
