import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColor, ChartTwoLineTick } from '@navanta-ai/design-system/charts'

/** A category tick in two lines, drawn as SVG; normally returned from `categoryAxis.renderTick`. */
const meta = {
  title: 'Components/Charts/ChartTwoLineTick',
  component: ChartTwoLineTick,
  args: { x: 60, y: 8, primaryLabel: 'A', secondaryLabel: 'Top 80%' },
  argTypes: {
    primaryColor: { control: 'color' },
    secondaryColor: { control: 'color' },
  },
  decorators: [
    (Story) => (
      <svg width={120} height={56} role="img" aria-label="Category tick">
        <Story />
      </svg>
    ),
  ],
} satisfies Meta<typeof ChartTwoLineTick>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const PrimaryOnly: Story = { args: { primaryLabel: 'Wk 43', secondaryLabel: undefined } }
export const CustomColors: Story = { args: { primaryLabel: 'C', secondaryLabel: 'Tail 5%', primaryColor: ChartColor.Red, secondaryColor: ChartColor.Amber } }
