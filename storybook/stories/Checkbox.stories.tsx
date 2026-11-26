import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Checkbox } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'Include closed stores', labelWeight: 'regular', disabled: false, onChange: fn() },
  argTypes: {
    labelWeight: { control: 'inline-radio', options: ['regular', 'medium'] },
    indeterminate: { control: 'boolean' },
    error: { control: 'text' },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Indeterminate: Story = { args: { label: 'Select all 24 orders', indeterminate: true } }
export const MediumLabel: Story = { args: { labelWeight: 'medium', label: 'Notify the dealer on shipment' } }
export const WithHelperText: Story = {
  args: { label: 'Auto-approve credits under $500', helperText: 'Larger credits still go to the regional manager.' },
}
export const WithError: Story = { args: { label: 'I have reviewed the statement', error: 'Confirm before you submit.' } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } }
export const DisabledIndeterminate: Story = { args: { disabled: true, indeterminate: true, label: 'Select all 24 orders' } }

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', columnGap: 40, rowGap: 12 }}>
      <Checkbox label="Enabled — unchecked" />
      <Checkbox label="Enabled — checked" defaultChecked />
      <Checkbox label="Enabled — indeterminate" indeterminate />
      <Checkbox label="Error" error="Required" />
      <Checkbox label="Disabled — unchecked" disabled />
      <Checkbox label="Disabled — checked" defaultChecked disabled />
      <Checkbox label="Disabled — indeterminate" indeterminate disabled />
    </div>
  ),
}
