import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColor, ChartReferencePill } from '@navanta-ai/design-system/charts'

/** A pill on a dashed stem above a vertical reference line; normally returned from a reference line's `renderLabel`. */
const meta = {
  title: 'Components/Charts/ChartReferencePill',
  component: ChartReferencePill,
  args: { viewBox: { x: 120, y: 40, width: 0, height: 100 }, text: 'Now · 31 Oct', width: 82 },
  argTypes: { width: { control: { type: 'number' } } },
  decorators: [
    (Story) => (
      <svg width={240} height={150} role="img" aria-label="Reference pill">
        <line x1={120} x2={120} y1={40} y2={140} strokeDasharray="4 4" style={{ stroke: ChartColor.AxisLine }} />
        <Story />
      </svg>
    ),
  ],
} satisfies Meta<typeof ChartReferencePill>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Wide: Story = { args: { text: 'Order lands · 7 Nov', width: 120 } }
