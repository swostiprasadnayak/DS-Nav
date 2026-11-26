import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { DateRangePicker, type DateRangePickerProps } from '@navanta-ai/design-system'

/** DateRangePicker is controlled; keep the committed range in local state so Done shows it. */
function StatefulDateRangePicker(props: DateRangePickerProps) {
  const [range, setRange] = useState({ start: props.startDate, end: props.endDate })
  useEffect(() => setRange({ start: props.startDate, end: props.endDate }), [props.startDate, props.endDate])
  return (
    <DateRangePicker
      {...props}
      startDate={range.start}
      endDate={range.end}
      onChange={(start, end) => {
        setRange({ start, end })
        props.onChange(start, end)
      }}
    />
  )
}

const meta = {
  title: 'Components/DateRangePicker',
  component: DateRangePicker,
  args: {
    startDate: '',
    endDate: '',
    onChange: fn(),
    label: 'Promotion window',
    disabled: false,
    startLocked: false,
    align: 'start',
    yearsAhead: 5,
  },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'end'] },
    minDate: { control: false },
    maxDate: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360, minHeight: 460 }}><Story /></div>],
  render: (args) => <StatefulDateRangePicker {...args} />,
} satisfies Meta<typeof DateRangePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}
export const WithRange: Story = { args: { startDate: '2026-12-01', endDate: '2026-12-24' } }
export const WithPlaceholder: Story = { args: { placeholder: 'Any date' } }
/** A promotion already running: its start is fixed, only the end can move. */
export const StartLocked: Story = { args: { startDate: '2026-11-15', endDate: '2026-12-15', startLocked: true } }
export const WithMinDate: Story = { args: { minDate: new Date(2026, 0, 1) } }
export const WithMinAndMaxDate: Story = {
  args: { startDate: '2026-11-02', endDate: '2026-11-08', minDate: new Date(2026, 10, 1), maxDate: new Date(2026, 11, 31) },
}
export const AlignEnd: Story = {
  args: { startDate: '2026-12-01', endDate: '2026-12-24', align: 'end' },
  decorators: [(Story) => <div style={{ display: 'flex', justifyContent: 'flex-end', maxWidth: 720 }}><Story /></div>],
}
export const Disabled: Story = { args: { startDate: '2026-12-01', endDate: '2026-12-24', disabled: true } }
