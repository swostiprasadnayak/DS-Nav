import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Switch } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { label: 'Email me when a rule fires', onCheckedChange: fn() },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}
export const On: Story = { args: { defaultChecked: true } }
export const WithHelperText: Story = { args: { helperText: 'Sent to the rule owner only.' } }
export const Disabled: Story = { args: { disabled: true } }
