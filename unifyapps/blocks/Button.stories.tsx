import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import ButtonBlock from './Button'
import { argTypesOf, defaultsOf } from './spec'
import spec from './Button.props.json'

// tags: ['unifyapps'] puts this block in the UnifyApps build (scripts/generate.mjs).
const meta = {
  title: 'UnifyApps/Button',
  component: ButtonBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), onClick: fn() },
  argTypes: argTypesOf(spec),
} satisfies Meta<typeof ButtonBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Outline: Story = { args: { variant: 'outline', label: 'Cancel' } }
export const Destructive: Story = { args: { variant: 'destructive', label: 'Delete rule' } }
