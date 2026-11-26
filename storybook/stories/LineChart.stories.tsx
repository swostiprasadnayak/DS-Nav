import type { Meta, StoryObj } from '@storybook/react-vite'
import { LineChart } from '@navanta-ai/design-system'

/** The SVG line chart from the main entry (no recharts). */
const meta = {
  title: 'Components/Charts/LineChart',
  component: LineChart,
  args: {
    data: [
      { label: 'Jan', value: 62 },
      { label: 'Feb', value: 68 },
      { label: 'Mar', value: 74 },
      { label: 'Apr', value: 70 },
      { label: 'May', value: 84 },
      { label: 'Jun', value: 92 },
    ],
    lineColor: 'var(--chart-3)',
    areaColor: 'var(--chart-3)',
    showGrid: true,
    showArea: true,
    smooth: true,
    showPoints: true,
    showXAxisLabels: true,
    showYAxisLabels: true,
  },
  argTypes: {
    lineColor: { control: 'select', options: ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'] },
    areaColor: { control: 'select', options: ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'] },
    height: { control: { type: 'number' } },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 768, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof LineChart>

export default meta
type Story = StoryObj<typeof meta>

/** Dealer orders per month. */
export const Default: Story = {}

/** Open rules flagged per day this week. */
export const Weekly: Story = {
  args: {
    data: [
      { label: 'Mon', value: 12 },
      { label: 'Tue', value: 18 },
      { label: 'Wed', value: 16 },
      { label: 'Thu', value: 24 },
      { label: 'Fri', value: 28 },
      { label: 'Sat', value: 22 },
      { label: 'Sun', value: 26 },
    ],
  },
}

export const LineOnly: Story = { args: { showArea: false } }
export const Straight: Story = { args: { smooth: false, showPoints: false } }
export const Minimal: Story = { args: { showGrid: false, showYAxisLabels: false, showPoints: false } }
