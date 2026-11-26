import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiTrendBadge } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/KPI/KpiTrendBadge',
  component: KpiTrendBadge,
  args: { direction: 'up', children: '+12% vs last month' },
  argTypes: { direction: { control: 'inline-radio', options: ['up', 'down', 'neutral'] } },
} satisfies Meta<typeof KpiTrendBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Up: Story = {}
export const Down: Story = { args: { direction: 'down', children: '-8% vs last month' } }
export const Neutral: Story = { args: { direction: 'neutral', children: '0 vs last month' } }
