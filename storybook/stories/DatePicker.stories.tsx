import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  DatePicker,
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  type DatePickerProps,
} from '@navanta-ai/design-system'

/** DatePicker is controlled; keep the picked date in local state so a pick shows. */
function StatefulDatePicker(props: DatePickerProps) {
  const [value, setValue] = useState<Date | null>(props.value ?? null)
  useEffect(() => setValue(props.value ?? null), [props.value])
  return (
    <DatePicker
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange?.(next)
      }}
    />
  )
}

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  args: {
    label: 'Requested ship date',
    placeholder: 'Pick a date',
    value: null,
    size: 'md',
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    error: { control: 'text' },
    value: { control: false },
    minDate: { control: false },
    maxDate: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 320, minHeight: 380 }}><Story /></div>],
  render: (args) => <StatefulDatePicker {...args} />,
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = { args: { value: new Date(2026, 11, 4) } }
export const WithHelperText: Story = { args: { helperText: 'The dealer is closed on weekends.' } }
export const WithError: Story = { args: { value: new Date(2026, 11, 25), error: 'The Dalton DC is closed on Dec 25.' } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const WithMinAndMax: Story = {
  args: {
    label: 'Credit effective date',
    value: new Date(2026, 10, 18),
    minDate: new Date(2026, 10, 10),
    maxDate: new Date(2026, 10, 30),
    helperText: 'Within the open November statement.',
  },
}
export const Disabled: Story = { args: { disabled: true, value: new Date(2026, 10, 18) } }

/**
 * In a window whose body scrolls: the calendar is portalled and fixed against the field, so the
 * window doesn't clip it. Escape closes the calendar and leaves the window open.
 */
export const InsideDialog: Story = {
  decorators: [(Story) => <Story />],
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open window</Button>
        <Dialog open={open} onClose={() => setOpen(false)} withinPortal>
          <DialogHeader>
            <DialogTitle>Change the ship date</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <StatefulDatePicker {...args} />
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
