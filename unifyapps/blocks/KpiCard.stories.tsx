import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import KpiCardBlock from './KpiCard'
import { argTypesOf, defaultsOf } from './spec'
import spec from './KpiCard.props.json'

const meta = {
  title: 'UnifyApps/KpiCard',
  component: KpiCardBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), title: 'Statements evaluated', value: '1,284', change: '+12%', trend: 'up', onClick: fn() },
  argTypes: argTypesOf(spec),
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof KpiCardBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const Loading: Story = { args: { isLoading: true } }
