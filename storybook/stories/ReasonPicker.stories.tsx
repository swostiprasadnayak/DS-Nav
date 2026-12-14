import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, ReasonPicker, getPickedReason, type ReasonPickerProps } from '@navanta-ai/design-system'

/** ReasonPicker is controlled; keep the reason and the note in local state so the stories can be used. */
function StatefulReasonPicker(props: ReasonPickerProps) {
  const [value, setValue] = useState(props.value)
  const [note, setNote] = useState(props.note ?? '')
  useEffect(() => setValue(props.value), [props.value])
  useEffect(() => setNote(props.note ?? ''), [props.note])
  return (
    <ReasonPicker
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
      note={note}
      onNoteChange={(next) => {
        setNote(next)
        props.onNoteChange?.(next)
      }}
    />
  )
}

const REJECT_REASONS = ['Price too high', 'Supplier can’t meet the date', 'Already covered', 'Other']

const meta = {
  title: 'Components/ReasonPicker',
  component: ReasonPicker,
  args: {
    reasons: REJECT_REASONS,
    value: '',
    onChange: fn(),
    note: '',
    onNoteChange: fn(),
    isRequired: false,
    disabled: false,
  },
  render: (args) => (
    <div className="w-[320px]">
      <StatefulReasonPicker {...args} />
    </div>
  ),
} satisfies Meta<typeof ReasonPicker>

export default meta
type Story = StoryObj<typeof meta>

/** Nothing picked yet. */
export const Default: Story = {}
export const Picked: Story = { args: { value: 'Already covered' } }
/** "Other" asks for a note. */
export const OtherWithNote: Story = { args: { value: 'Other', note: 'Buyer asked to wait a week' } }
export const OtherNoNote: Story = { args: { value: 'Other' } }
export const Required: Story = { args: { isRequired: true } }
/** The red edge goes on the part still missing: here the list. */
export const Error: Story = { args: { isRequired: true, error: 'Pick a reason' } }
/** "Other" with no note: the note gets the red edge. */
export const ErrorOnNote: Story = { args: { value: 'Other', isRequired: true, error: 'Say why' } }
export const Disabled: Story = { args: { value: 'Already covered', disabled: true } }
export const LongText: Story = {
  args: {
    label: 'Why this order is parked',
    reasons: [
      'Waiting for the supplier to confirm a new delivery date for every late line',
      'Customer asked to hold until their new site opens',
      'Other',
    ],
    value: 'Waiting for the supplier to confirm a new delivery date for every late line',
  },
}

/** In a park step: Park stays off until the reason is complete (a note for "Other"). */
export const WithConfirm: Story = {
  render: (args) => {
    const [reason, setReason] = useState('')
    const [note, setNote] = useState('')
    const picked = getPickedReason(reason, note)
    return (
      <div className="flex w-[320px] flex-col gap-3">
        <ReasonPicker {...args} value={reason} onChange={setReason} note={note} onNoteChange={setNote} isRequired />
        <span className="flex justify-end gap-2">
          <Button size="sm" variant="outline">
            Cancel
          </Button>
          <Button size="sm" disabled={picked === ''}>
            Park
          </Button>
        </span>
      </div>
    )
  },
}
