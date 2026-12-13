import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ChartColor,
  ChartDonut,
  ChartDonutLegendPosition,
  ChartDonutLegendValue,
  type ChartDonutSlice,
} from '@navanta-ai/design-system/charts'

/* Cases by state: one colour per part, named, so a colour means the same on every card. */
const CASES: ChartDonutSlice[] = [
  { key: 'done', label: 'Done', value: 18, fill: ChartColor.Blue },
  { key: 'waiting', label: 'Waiting', value: 12, fill: ChartColor.Sky },
  { key: 'returned', label: 'Returned', value: 10, fill: ChartColor.Orange },
]

const meta = {
  title: 'Components/Charts/ChartDonut',
  component: ChartDonut,
  args: {
    title: 'Cases by state',
    slices: CASES,
    centerLabel: 'cases',
    size: 168,
    thickness: 18,
    arc: 1,
    showLegend: true,
    isLoading: false,
    isAnimated: false,
    legendPosition: ChartDonutLegendPosition.Bottom,
    legendValue: ChartDonutLegendValue.Value,
  },
  argTypes: {
    legendPosition: { control: 'inline-radio', options: Object.values(ChartDonutLegendPosition) },
    legendValue: { control: 'inline-radio', options: Object.values(ChartDonutLegendValue) },
    arc: { control: { type: 'range', min: 0.25, max: 1, step: 0.05 } },
    size: { control: { type: 'number' } },
    thickness: { control: { type: 'number' } },
    slices: { control: false },
  },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof ChartDonut>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Loading: Story = { args: { isLoading: true } }

/** Nothing counted yet: a grey ring, a 0 in the middle and zeros in the legend. */
export const Empty: Story = { args: { slices: CASES.map((slice) => ({ ...slice, value: 0 })) } }

/** The parts don't fill the whole: the rest of the ring is the grey track. */
export const PartsBelowTheWhole: Story = { args: { total: 60, legendValue: ChartDonutLegendValue.OfTotal } }

/** Negative values count as 0: the slice is left out of the ring and reads 0 in the legend. */
export const NegativeValue: Story = {
  args: { slices: [CASES[0], { ...CASES[1], value: -4 }, CASES[2]] },
}

export const ShareInTheLegend: Story = { args: { legendValue: ChartDonutLegendValue.Share } }
export const LegendOnTheRight: Story = { args: { legendPosition: ChartDonutLegendPosition.Right, size: 148, thickness: 14 } }
export const LegendOnTheLeft: Story = {
  args: { legendPosition: ChartDonutLegendPosition.Left, size: 148, thickness: 14, legendValue: ChartDonutLegendValue.OfTotal },
}

/** Three quarters of a circle, open at the upper left. */
export const OpenRing: Story = { args: { arc: 0.75, legendPosition: ChartDonutLegendPosition.Left, size: 148, thickness: 14 } }

/** The legend is off; the parts are still read to screen readers. */
export const NoLegend: Story = { args: { showLegend: false } }

/** A rate in the middle instead of the whole. */
export const RateInTheCenter: Story = { args: { centerValue: '45%', centerLabel: 'done' } }

export const LongText: Story = {
  args: {
    title: 'Purchase requests by where they are in the approval process this quarter',
    centerLabel: 'purchase requests across every region',
    legendPosition: ChartDonutLegendPosition.Right,
    slices: [
      { key: 'done', label: 'Approved and sent to the supplier', value: 1_284, fill: ChartColor.Blue },
      { key: 'waiting', label: 'Waiting for a second approver in finance', value: 906, fill: ChartColor.Sky },
      { key: 'returned', label: 'Returned to the requester with questions', value: 412, fill: ChartColor.Orange },
      { key: 'held', label: 'On hold', value: 57, fill: ChartColor.Amber },
    ],
  },
  decorators: [(Story) => <div style={{ width: 420 }}><Story /></div>],
}
