import type { Meta, StoryObj } from '@storybook/react-vite'
import { StackedBarChart } from '@navanta-ai/design-system'

/** The SVG stacked bar chart from the main entry (no recharts). */
const meta = {
  title: 'Components/Charts/StackedBarChart',
  component: StackedBarChart,
  args: {
    data: [
      {
        label: 'Claims Requested',
        segments: [
          { label: 'Damage', value: 3, color: 'var(--chart-1)' },
          { label: 'Warranty', value: 4, color: 'var(--chart-2)' },
          { label: 'Missing Items', value: 6, color: 'var(--chart-3)' },
        ],
      },
      {
        label: 'Claims Approved',
        segments: [
          { label: 'Damage', value: 2, color: 'var(--chart-1)' },
          { label: 'Warranty', value: 3, color: 'var(--chart-2)' },
          { label: 'Missing Items', value: 4, color: 'var(--chart-3)' },
        ],
      },
      {
        label: 'Claims Closed',
        segments: [
          { label: 'Damage', value: 1, color: 'var(--chart-1)' },
          { label: 'Warranty', value: 2, color: 'var(--chart-2)' },
          { label: 'Missing Items', value: 3, color: 'var(--chart-3)' },
        ],
      },
    ],
    showLegend: true,
    showTotals: true,
    showGrid: true,
    showXAxisLabels: true,
    showYAxisLabels: true,
    accessibilityMode: 'default',
  },
  argTypes: {
    accessibilityMode: { control: 'inline-radio', options: ['default', 'colorblind-safe'] },
    height: { control: { type: 'number' } },
  },
  decorators: [(Story) => <div style={{ width: '100%', maxWidth: 768, minHeight: 320 }}><Story /></div>],
} satisfies Meta<typeof StackedBarChart>

export default meta
type Story = StoryObj<typeof meta>

/** Dealer claims by reason. */
export const Default: Story = {}

/** Support tickets by queue. */
export const Operations: Story = {
  args: {
    data: [
      {
        label: 'Tickets',
        segments: [
          { label: 'Billing', value: 18, color: 'var(--chart-1)' },
          { label: 'Technical', value: 32, color: 'var(--chart-2)' },
          { label: 'Delivery', value: 14, color: 'var(--chart-5)' },
        ],
      },
      {
        label: 'Resolved',
        segments: [
          { label: 'Billing', value: 16, color: 'var(--chart-1)' },
          { label: 'Technical', value: 24, color: 'var(--chart-2)' },
          { label: 'Delivery', value: 11, color: 'var(--chart-5)' },
        ],
      },
      {
        label: 'Escalated',
        segments: [
          { label: 'Billing', value: 4, color: 'var(--chart-1)' },
          { label: 'Technical', value: 9, color: 'var(--chart-2)' },
          { label: 'Delivery', value: 5, color: 'var(--chart-5)' },
        ],
      },
    ],
  },
}

/** Pattern overlays and outlines on each segment. */
export const ColorblindSafe: Story = { args: { accessibilityMode: 'colorblind-safe' } }
export const NoLegendOrTotals: Story = { args: { showLegend: false, showTotals: false } }
export const Minimal: Story = { args: { showGrid: false, showYAxisLabels: false } }
