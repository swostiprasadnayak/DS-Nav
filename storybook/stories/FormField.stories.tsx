import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormField, Input, NumberStepper, Select } from '@navanta-ai/design-system'

const REASONS = ['Promotion', 'Fixture change', 'Local event'] as const

function ReasonSelect({ size = 'md', width }: { size?: 'sm' | 'md'; width?: number }) {
  const [reason, setReason] = useState<string>(REASONS[0])
  return (
    <Select value={reason} onValueChange={setReason}>
      <Select.Trigger size={size} aria-label="Reason" style={width ? { width } : undefined}>
        <Select.Value />
      </Select.Trigger>
      <Select.Content>
        {REASONS.map((option) => (
          <Select.Item key={option} value={option}>
            {option}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  )
}

function PriorityStepper() {
  const [priority, setPriority] = useState('3')
  return <NumberStepper value={priority} onChange={setPriority} step={1} minimum={1} maximum={9} label="Priority" />
}

const meta = {
  title: 'Components/FormField',
  component: FormField,
  args: {
    label: 'Rule name',
    orientation: 'vertical',
    isRequired: false,
    children: <Input size="md" aria-label="Rule name" placeholder="e.g. Holiday gifting uplift" />,
  },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    children: { control: false },
  },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Vertical: Story = {}
export const Horizontal: Story = { args: { orientation: 'horizontal' } }
export const Required: Story = { args: { isRequired: true } }
export const WithHtmlFor: Story = {
  args: {
    label: 'Note (optional)',
    htmlFor: 'form-field-story-note',
    children: <Input id="form-field-story-note" size="md" placeholder="The event, the fixture, what you know" />,
  },
}
export const OverASelect: Story = { args: { label: 'Reason', isLabelWrapper: false, children: <ReasonSelect /> } }
export const OverANumberStepper: Story = { args: { label: 'Priority', isLabelWrapper: false, children: <PriorityStepper /> } }
export const HorizontalRequiredSelect: Story = {
  args: { label: 'Reason', orientation: 'horizontal', isRequired: true, children: <ReasonSelect size="sm" width={200} /> },
}

export const FormRow: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr) auto' }}>
        <FormField label="Rule name" isRequired>
          <Input size="md" aria-label="Rule name" placeholder="e.g. Holiday gifting uplift" />
        </FormField>
        <FormField label="Reason" isLabelWrapper={false}>
          <ReasonSelect />
        </FormField>
        <FormField label="Priority" isLabelWrapper={false}>
          <PriorityStepper />
        </FormField>
      </div>
      <FormField label="Note (optional)" htmlFor="form-field-story-row-note">
        <Input id="form-field-story-row-note" size="md" placeholder="The event, the fixture, what you know" />
      </FormField>
    </div>
  ),
}
