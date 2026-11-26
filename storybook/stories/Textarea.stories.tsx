import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Textarea } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: { label: 'Note to the dealer', placeholder: 'What changed on this order and why', disabled: false, onChange: fn() },
  argTypes: { error: { control: 'text' } },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithValue: Story = {
  args: {
    defaultValue:
      'SO-10421 is split: 18 cartons of FS5380 ship today from Dalton, the remaining 6 follow on Friday from the Reno DC. Freight is on us for the second leg.',
  },
}
export const WithHelperText: Story = { args: { helperText: 'Shown on the dealer statement. 500 characters at most.' } }
export const WithError: Story = { args: { error: 'Add a note before you put the order on hold.' } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'Order shipped on Nov 18 — notes are locked.' } }
