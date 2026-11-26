import type { Meta, StoryObj } from '@storybook/react-vite'
import { BarChart } from '@navanta-ai/design-system'

/** The SVG bar chart from the main entry (no recharts). */
const meta = {
  title: 'Components/Charts/BarChart',
  component: BarChart,
  args: {
    data: [
      { label: 'Mon', value: 24 },
      { label: 'Tue', value: 18 },
      { label: 'Wed', value: 32 },
      { label: 'Thu', value: 28 },
      { label: 'Fri', value: 40 },
      { label: 'Sat', value: 22 },
      { label: 'Sun', value: 16 },
    ],
    color: 'var(--chart-2)',
    accessibilityMode: 'default',
    showGrid: true,
    showXAxisLabels: true,
    showYAxisLabels: true,
    showValueLabels: false,
  },
  argTypes: {
    accessibilityMode: { control: 'inline-radio', options: ['default', 'colorblind-safe'] },
    color: { control: 'select', options: ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'] },
    height: { control: { type: 'number' } },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 768, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof BarChart>

export default meta
type Story = StoryObj<typeof meta>

/** Orders received per day this week. */
export const Default: Story = {}

/** Statements processed per month. */
export const Monthly: Story = {
  args: {
    data: [
      { label: 'Jan', value: 120 },
      { label: 'Feb', value: 98 },
      { label: 'Mar', value: 136 },
      { label: 'Apr', value: 144 },
      { label: 'May', value: 126 },
      { label: 'Jun', value: 168 },
    ],
  },
}

export const ValueLabels: Story = { args: { showValueLabels: true } }
/** Pattern overlays and stronger outlines; value labels on. */
export const ColorblindSafe: Story = { args: { accessibilityMode: 'colorblind-safe', showValueLabels: true } }
export const Minimal: Story = { args: { showGrid: false, showYAxisLabels: false } }
export const CurrencyValues: Story = {
  args: {
    data: [
      { label: 'Dalton', value: 18240 },
      { label: 'Reno', value: 6420 },
      { label: 'Joliet', value: 2310 },
      { label: 'Tracy', value: 40975 },
    ],
    showValueLabels: true,
    formatValue: (value) => `$${(value / 1000).toFixed(1)}k`,
  },
}
