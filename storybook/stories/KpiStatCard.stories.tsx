import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { KpiGrid, KpiStatCard } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/KPI/KpiStatCard',
  component: KpiStatCard,
  args: { title: 'Statements evaluated', value: '1,284', subtitle: 'This cycle', change: '+12%', trend: 'up' },
  argTypes: {
    trend: { control: 'inline-radio', options: ['up', 'down', 'neutral'] },
    density: { control: 'inline-radio', options: ['default', 'compact'] },
    layout: { control: 'inline-radio', options: ['auto', 'default', 'compact'] },
    infoPlacement: { control: 'inline-radio', options: ['title', 'value'] },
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

/* ─── The whole card opens (onOpen / href), info beside the value, AI-attributed figures ─── */

export const OpensOnClick: Story = { args: { onOpen: fn() } }
export const AsLink: Story = { args: { href: '#statements', onOpen: fn() } }
export const OpensWithInfoTooltip: Story = { args: { info: 'Statements read this cycle', onOpen: fn() } }
export const OpensWhileLoading: Story = { args: { onOpen: fn(), isLoading: true } }
export const InfoBesideValue: Story = { args: { info: 'Statements read this cycle', infoPlacement: 'value' } }
export const AiAttributed: Story = { args: { title: 'Auto-approved', value: '412', change: '+6%', trend: 'up', subtitle: 'Last 30 days', isAiAttributed: true } }
export const AiAttributedOpens: Story = {
  args: { title: 'Auto-approved', value: '412', change: '+6%', trend: 'up', subtitle: 'Last 30 days', isAiAttributed: true, onOpen: fn() },
}
export const CompactOpens: Story = { args: { density: 'compact', title: 'Open findings', value: '37', change: '-8%', trend: 'down', onOpen: fn() } }

export const OpensInAGrid: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 960 }}><Story /></div>],
  render: () => (
    <KpiGrid columns={4}>
      <KpiStatCard title="Need review" value="24" change="+3 vs last week" trend="down" onOpen={fn()} />
      <KpiStatCard title="Auto-approved" value="412" change="+6%" trend="up" isAiAttributed onOpen={fn()} />
      <KpiStatCard title="Returned" value="7" subtitle="4 waiting · 3 ready" href="#returned" />
    </KpiGrid>
  ),
}
