import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColor, ChartLegend, ChartLegendDirection, ChartLegendShape, ChartPattern } from '@navanta-ai/design-system/charts'

const meta = {
  title: 'Components/Charts/ChartLegend',
  component: ChartLegend,
  args: {
    swatchSize: 10,
    itemGap: 14,
    justify: 'flex-start',
    items: [
      { key: 'recent', label: 'Last 4 weeks · Wk 40–Wk 43', fill: ChartColor.Blue },
      { key: 'earlier', label: 'Earlier weeks · Wk 31–Wk 39', fill: ChartColor.BlueLight },
    ],
  },
  argTypes: {
    justify: { control: 'inline-radio', options: ['flex-start', 'flex-end', 'center'] },
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    swatchSize: { control: { type: 'number' } },
    itemGap: { control: { type: 'number' } },
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
} satisfies Meta<typeof ChartLegend>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Line swatches for lines and thresholds next to square swatches for bars. */
export const MixedShapes: Story = {
  args: {
    swatchSize: 12,
    itemGap: 16,
    items: [
      { key: 'actual', label: 'Actual demand', fill: ChartColor.IrisDark },
      { key: 'forecast', label: 'Forecast demand', fill: ChartColor.IrisLight },
      { key: 'projected', label: 'Projected inventory', fill: ChartColor.Orange, shape: ChartLegendShape.Line },
      { key: 'reorderPoint', label: 'ROP', fill: ChartColor.Red, shape: ChartLegendShape.Line },
      { key: 'safetyStock', label: 'Safety Stock', fill: ChartColor.Amber, shape: ChartLegendShape.Line },
    ],
  },
}

/** A hatched fill draws its texture in the swatch too. */
export const PatternFill: Story = {
  args: {
    items: [
      { key: 'inventory', label: 'Share of inventory $', fill: ChartColor.Iris },
      { key: 'turnover', label: 'Share of turnover', fill: { pattern: ChartPattern.DiagonalHatch, color: ChartColor.IrisLight } },
    ],
  },
}

export const AlignedEnd: Story = { args: { justify: 'flex-end' } }
export const Centered: Story = { args: { justify: 'center' } }

/** Each part's figure after its label, one per line, figures at the line's end (a donut's legend). */
export const ValuesInAColumn: Story = {
  args: {
    direction: ChartLegendDirection.Column,
    swatchSize: 8,
    itemGap: 10,
    items: [
      { key: 'done', label: 'Done', fill: ChartColor.Blue, shape: ChartLegendShape.Dot, value: '18' },
      { key: 'waiting', label: 'Waiting', fill: ChartColor.Sky, shape: ChartLegendShape.Dot, value: '12' },
      { key: 'returned', label: 'Returned', fill: ChartColor.Orange, shape: ChartLegendShape.Dot, value: '10' },
    ],
  },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
}

/** Figures right after their labels, side by side. */
export const ValuesInARow: Story = {
  args: {
    swatchSize: 8,
    items: [
      { key: 'done', label: 'Done', fill: ChartColor.Blue, shape: ChartLegendShape.Dot, value: '45%' },
      { key: 'waiting', label: 'Waiting', fill: ChartColor.Sky, shape: ChartLegendShape.Dot, value: '30%' },
      { key: 'returned', label: 'Returned', fill: ChartColor.Orange, shape: ChartLegendShape.Dot, value: '25%' },
    ],
  },
}
