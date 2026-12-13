import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  DateRangePicker,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  type DateRangePickerProps,
} from '@navanta-ai/design-system'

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
    unit: { control: 'inline-radio', options: ['day', 'week'] },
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

/** Week mode: a click on any day takes its week, Monday to Sunday. The first click starts the span, the second ends it. */
export const WeekSpan: Story = { args: { label: 'Weeks to compare', unit: 'week', startDate: '2026-06-22', endDate: '2026-07-26' } }
export const WeekSpanEmpty: Story = { args: { label: 'Weeks to compare', unit: 'week' } }
/** Week mode with a fixed start: a click moves only the end, to that week's Sunday. */
export const WeekSpanStartLocked: Story = {
  args: { label: 'Weeks to compare', unit: 'week', startDate: '2026-06-01', endDate: '2026-06-14', startLocked: true },
}
/** Data from Wed Jun 3 to Fri Jul 31: the first and last weeks stop at those days. */
export const WeekSpanCutByMinAndMax: Story = {
  args: {
    label: 'Weeks to compare',
    unit: 'week',
    startDate: '2026-06-03',
    endDate: '2026-06-14',
    minDate: new Date(2026, 5, 3),
    maxDate: new Date(2026, 6, 31),
  },
}

/**
 * In a window whose body scrolls: the panel is portalled and fixed against the field, so the
 * window doesn't clip its Done row. Escape closes the panel and leaves the window open.
 */
export const InsideDialog: Story = {
  decorators: [(Story) => <Story />],
  args: { startDate: '2026-12-01', endDate: '2026-12-24' },
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open window</Button>
        <Dialog open={open} onClose={() => setOpen(false)} withinPortal>
          <DialogHeader>
            <DialogTitle>Change the window</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <StatefulDateRangePicker {...args} />
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </DialogFooter>
        </Dialog>
      </>
    )
  },
}
