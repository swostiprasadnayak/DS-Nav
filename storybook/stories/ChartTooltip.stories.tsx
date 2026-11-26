import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColor, ChartTooltipCard, ChartTooltipVariant } from '@navanta-ai/design-system/charts'

/** The tooltip's shell, as a custom `tooltip.renderContent` wraps its lines in it. */
const meta = {
  title: 'Components/Charts/ChartTooltip',
  component: ChartTooltipCard,
  args: {
    variant: ChartTooltipVariant.Light,
    children: (
      <>
        <span style={{ fontWeight: 600, color: ChartColor.TextStrong }}>Class A</span>
        <span style={{ color: ChartColor.AxisText }}>412 positions</span>
        <span style={{ color: ChartColor.TextStrong }}>Inventory 71.4% · turnover 79.6%</span>
      </>
    ),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: Object.values(ChartTooltipVariant) },
    children: { control: false },
  },
  decorators: [(Story) => <div style={{ display: 'inline-block', padding: 16 }}><Story /></div>],
} satisfies Meta<typeof ChartTooltipCard>

export default meta
type Story = StoryObj<typeof meta>

export const Light: Story = {}

export const Dark: Story = {
  args: {
    variant: ChartTooltipVariant.Dark,
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, color: '#fff' }}>
        <span style={{ fontWeight: 600 }}>Wk of 21 Nov</span>
        <span>Forecast demand: 176</span>
        <span>Projected inventory: 0</span>
      </div>
    ),
  },
}
