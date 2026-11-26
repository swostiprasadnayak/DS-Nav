import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import SelectBlock from './Select'
import { argTypesOf, defaultsOf } from './spec'
import spec from './Select.props.json'

const regions = [
  { value: 'us-east', label: 'US East', group: 'North America' },
  { value: 'us-west', label: 'US West', group: 'North America' },
  { value: 'uk', label: 'United Kingdom', group: 'Europe' },
  { value: 'de', label: 'Germany', group: 'Europe' },
]

const meta = {
  title: 'UnifyApps/Select',
  component: SelectBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), options: regions, placeholder: 'Choose a region', onChange: fn() },
  argTypes: argTypesOf(spec),
  decorators: [(Story) => <div style={{ width: 240 }}><Story /></div>],
} satisfies Meta<typeof SelectBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = { args: { value: 'uk' } }
