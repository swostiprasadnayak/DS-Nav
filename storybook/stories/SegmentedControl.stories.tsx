import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Kanban, List, CalendarBlank } from '@phosphor-icons/react'
import { SegmentedControl, type SegmentedControlOption } from '@navanta-ai/design-system'

const VIEW_OPTIONS: SegmentedControlOption[] = [
  { value: 'list', label: 'List' },
  { value: 'board', label: 'Board' },
  { value: 'calendar', label: 'Calendar' },
]

const SIZES = ['sm', 'md', 'lg'] as const
const RADII = ['full', 'lg', 'md', 'sm', 'none'] as const

const meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControl,
  args: {
    'aria-label': 'Orders view',
    options: VIEW_OPTIONS,
    defaultValue: 'list',
    size: 'md',
    radius: 'lg',
    fullWidth: false,
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: SIZES },
    radius: { control: 'inline-radio', options: RADII },
  },
} satisfies Meta<typeof SegmentedControl>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Pill: Story = { args: { radius: 'full' } }
export const Square: Story = { args: { radius: 'none' } }
export const FullWidth: Story = {
  args: { fullWidth: true },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
}
export const Disabled: Story = { args: { disabled: true } }
export const WithDisabledOption: Story = {
  args: {
    'aria-label': 'Statement period',
    defaultValue: 'month',
    options: [
      { value: 'week', label: 'Week' },
      { value: 'month', label: 'Month' },
      { value: 'quarter', label: 'Quarter', disabled: true },
    ],
  },
}
export const WithIcons: Story = {
  args: {
    options: [
      { value: 'list', label: <span className="inline-flex items-center gap-1.5"><List size={14} />List</span> },
      { value: 'board', label: <span className="inline-flex items-center gap-1.5"><Kanban size={14} />Board</span> },
      { value: 'calendar', label: <span className="inline-flex items-center gap-1.5"><CalendarBlank size={14} />Calendar</span> },
    ],
  },
}

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
      {SIZES.map((size) => (
        <SegmentedControl key={size} {...args} size={size} aria-label={`Orders view, size ${size}`} />
      ))}
    </div>
  ),
}

export const AllRadii: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
      {RADII.map((radius) => (
        <SegmentedControl key={radius} {...args} radius={radius} aria-label={`Orders view, radius ${radius}`} />
      ))}
    </div>
  ),
}
