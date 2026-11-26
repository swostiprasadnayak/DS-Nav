import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import SwitchBlock from './Switch'
import { argTypesOf, defaultsOf } from './spec'
import spec from './Switch.props.json'

const meta = {
  title: 'UnifyApps/Switch',
  component: SwitchBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), label: 'Email me when a rule fires', onChange: fn() },
  argTypes: argTypesOf(spec),
} satisfies Meta<typeof SwitchBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}
export const On: Story = { args: { value: true } }
