import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChartColor, ChartReferenceCaption, ChartReferenceCaptionAlign } from '@navanta-ai/design-system/charts'

/** A caption above a reference area, e.g. "Forecast (8 wk)"; normally returned from a reference area's `renderLabel`. */
const meta = {
  title: 'Components/Charts/ChartReferenceCaption',
  component: ChartReferenceCaption,
  args: { viewBox: { x: 20, y: 40, width: 240, height: 100 }, text: 'Forecast (8 wk)', align: ChartReferenceCaptionAlign.Start },
  argTypes: {
    align: { control: 'inline-radio', options: Object.values(ChartReferenceCaptionAlign) },
    color: { control: 'color' },
  },
  decorators: [
    (Story) => (
      <svg width={280} height={150} role="img" aria-label="Reference caption">
        <rect x={20} y={40} width={240} height={100} style={{ fill: ChartColor.IrisWash }} />
        <Story />
      </svg>
    ),
  ],
} satisfies Meta<typeof ChartReferenceCaption>

export default meta
type Story = StoryObj<typeof meta>

export const Start: Story = {}
export const Middle: Story = { args: { align: ChartReferenceCaptionAlign.Middle } }
export const Coloured: Story = { args: { text: 'Actuals (12 wk)', color: ChartColor.IrisDark } }
