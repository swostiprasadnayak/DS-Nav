import type { Meta, StoryObj } from '@storybook/react-vite'
import { Iconography, SIZES, WEIGHTS } from '../pages/Iconography'

const meta = {
  title: 'Foundations/Iconography',
  component: Iconography,
  // One page, no generated Docs page: the catalogue is the documentation.
  tags: ['!autodocs'],
  parameters: { layout: 'padded', controls: { include: ['weight', 'size'] } },
  args: { weight: 'regular', size: 20 },
  argTypes: {
    weight: { control: 'inline-radio', options: WEIGHTS },
    size: { control: 'inline-radio', options: SIZES.map(Number) },
  },
} satisfies Meta<typeof Iconography>

export default meta
type Story = StoryObj<typeof meta>

export const Catalogue: Story = {}

/** Every Phosphor icon, not only the ones the design system uses. */
export const AllIcons: Story = { name: 'All icons', args: { initialScope: 'all' } }
