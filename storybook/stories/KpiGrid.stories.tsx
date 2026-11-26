import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiBreakdownCard, KpiGrid, KpiProgressCard, KpiStatCard } from '@navanta-ai/design-system'

const factCardBorder = 'var(--color-iris-200, #DECDFF)'

const meta = {
  title: 'Components/KPI/KpiGrid',
  component: KpiGrid,
  args: { columns: 4, responsive: true, gap: 'default' },
  argTypes: {
    columns: { control: { type: 'number', min: 1, max: 8 } },
    gap: { control: 'inline-radio', options: ['default', 'compact'] },
  },
  render: (args) => (
    <KpiGrid {...args}>
      <KpiStatCard title="Open orders" value="18" change="+3 vs last month" trend="up" info="Sales orders not yet allocated" />
      <KpiStatCard title="Orders on hold" value="3" change="-2 vs last month" trend="down" />
      <KpiProgressCard title="Credit used" value="$785k" subtitle="78.5% of $1M credit limit used" progress={78.5} />
      <KpiBreakdownCard title="Days of supply" value="47" subtitle="32 DOS · 12 SS · 3 service level" />
    </KpiGrid>
  ),
} satisfies Meta<typeof KpiGrid>

export default meta
type Story = StoryObj<typeof meta>

export const FourColumns: Story = {}
export const ThreeColumns: Story = { args: { columns: 3 } }

export const ColumnsPerBreakpoint: Story = {
  args: { columns: { base: 1, sm: 2, xl: 5 } },
  render: (args) => (
    <KpiGrid {...args}>
      <KpiBreakdownCard title="Open orders" value="18" subtitle="Plain figure (default)" />
      <KpiBreakdownCard title="Stores waiting" value="5" valueUnit="stores" subtitle="Approved, not yet shipped" />
      <KpiBreakdownCard title="Tiers covered" value="3" valueUnit="of 4" />
      <KpiBreakdownCard title="Lines short" value="42" valueUnit="lines" />
      <KpiBreakdownCard title="Units short" value="1,206" valueUnit="units" />
    </KpiGrid>
  ),
}

export const CompactFixedRow: Story = {
  args: { columns: 5, responsive: false, gap: 'compact' },
  decorators: [(Story) => <div className="max-w-[760px]"><Story /></div>],
  render: (args) => (
    <KpiGrid {...args}>
      <KpiBreakdownCard density="compact" borderColor={factCardBorder} title="Net requirement" value="1,240 units" />
      <KpiBreakdownCard density="compact" borderColor={factCardBorder} title="To send" value="960" valueNext="1,240" />
      <KpiBreakdownCard density="compact" borderColor={factCardBorder} title="Target WOS" value="6.0 wks" subtitle="SS 2 + LT 3 + RP 1" />
      <KpiBreakdownCard density="compact" borderColor={factCardBorder} title="Open PO" value="PO-2041" onValueClick={() => undefined} />
      <KpiBreakdownCard density="compact" borderColor={factCardBorder} title="DC available" value="3,400 units" isLoading />
    </KpiGrid>
  ),
}
