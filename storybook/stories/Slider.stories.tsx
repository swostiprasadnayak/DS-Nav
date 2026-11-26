import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Slider } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Slider',
  component: Slider,
  args: {
    label: 'Safety stock (% of forecast)',
    defaultValue: [20],
    min: 0,
    max: 100,
    step: 1,
    showValue: true,
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    step: { control: 'select', options: [1, 5, 10, 25] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Range: Story = {
  args: { label: 'Order value ($k)', defaultValue: [20, 80], min: 0, max: 250 },
}
export const Stepped: Story = { args: { label: 'Fill rate target (%)', defaultValue: [90], min: 50, max: 100, step: 5 } }
export const WithoutValue: Story = { args: { showValue: false } }
export const WithoutLabel: Story = { args: { label: undefined } }
export const Disabled: Story = { args: { disabled: true } }
