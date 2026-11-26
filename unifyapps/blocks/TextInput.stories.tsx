import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import TextInputBlock from './TextInput'
import { argTypesOf, defaultsOf } from './spec'
import spec from './TextInput.props.json'

const meta = {
  title: 'UnifyApps/TextInput',
  component: TextInputBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), label: 'Store number', placeholder: 'e.g. 1042', onChange: fn() },
  argTypes: argTypesOf(spec),
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof TextInputBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithError: Story = { args: { value: '10x', error: 'Use digits only.' } }
