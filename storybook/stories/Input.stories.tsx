import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Input } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Input',
  component: Input,
  args: { label: 'Store number', placeholder: 'e.g. 1042', size: 'md', onChange: fn() },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHelperText: Story = { args: { helperText: 'Four digits, from the store master list.' } }
export const WithError: Story = { args: { defaultValue: '10x', error: 'Use digits only.' } }
export const Clearable: Story = { args: { defaultValue: '1042', clearable: true } }
export const Disabled: Story = { args: { disabled: true, defaultValue: '1042' } }
