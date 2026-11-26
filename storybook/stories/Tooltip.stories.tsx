import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Tooltip } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Recalculate the forecast for all 12 stores',
    children: <Button variant="secondary">Recalculate</Button>,
    variant: 'default',
    side: 'top',
    align: 'center',
    delay: 0,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'inverse'] },
    side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    children: { control: false },
  },
  decorators: [(Story) => <div className="flex items-center justify-center p-20"><Story /></div>],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Inverse: Story = { args: { variant: 'inverse', content: 'Order tracking' } }
export const Bottom: Story = { args: { side: 'bottom' } }
export const Right: Story = { args: { side: 'right', content: 'Dealer statements' } }
export const AlignStart: Story = { args: { side: 'bottom', align: 'start' } }
export const WithDelay: Story = { args: { delay: 300 } }

/** The inverse (portal / side-rail) style: the pointer follows the side. */
export const InverseAllSides: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center justify-center gap-6">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side} {...args} content="Order tracking" variant="inverse" side={side}>
          <Button variant="secondary">{side}</Button>
        </Tooltip>
      ))}
    </div>
  ),
}
