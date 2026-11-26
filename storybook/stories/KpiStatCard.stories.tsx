import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiGrid, KpiStatCard } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/KPI/KpiStatCard',
  component: KpiStatCard,
  args: { title: 'Statements evaluated', value: '1,284', subtitle: 'This cycle', change: '+12%', trend: 'up' },
  argTypes: {
    trend: { control: 'inline-radio', options: ['up', 'down', 'neutral'] },
    density: { control: 'inline-radio', options: ['default', 'compact'] },
    layout: { control: 'inline-radio', options: ['auto', 'default', 'compact'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof KpiStatCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Falling: Story = { args: { title: 'Open findings', value: '37', change: '-8%', trend: 'down' } }
export const Compact: Story = { args: { density: 'compact', title: 'Stores', value: '12', valueNext: '14' } }
export const Loading: Story = { args: { isLoading: true } }

export const InAGrid: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 960 }}><Story /></div>],
  render: () => (
    <KpiGrid columns={{ base: 1, md: 3 }}>
      <KpiStatCard title="Statements evaluated" value="1,284" change="+12%" trend="up" />
      <KpiStatCard title="Open findings" value="37" change="-8%" trend="down" />
      <KpiStatCard title="Exposure" value="$48.2k" subtitle="Across 9 plants" />
    </KpiGrid>
  ),
}
