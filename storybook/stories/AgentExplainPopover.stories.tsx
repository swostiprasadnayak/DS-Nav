import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentExplainPopover } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/AI chat/AgentExplainPopover',
  component: AgentExplainPopover,
  args: {
    agentName: 'Atlas',
    subject: 'Fill rate',
    text: 'Fill rate fell 3 points this week because two suppliers shipped late. Both orders land on Thursday.',
    onFollowUp: fn(),
    isThinking: false,
  },
  render: (args) => (
    <div style={{ minHeight: 260 }}>
      <AgentExplainPopover {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentExplainPopover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const OpenByDefault: Story = { args: { open: true } }
export const Loading: Story = { args: { open: true, isThinking: true } }
/** No follow-up action. */
export const Empty: Story = { args: { open: true, onFollowUp: undefined, text: 'No change since yesterday.' } }
export const LongText: Story = {
  args: {
    open: true,
    text: 'Fill rate fell 3 points this week. Two suppliers shipped late, one carrier missed a pickup on Tuesday, and demand for the top ten lines ran 12% over forecast. The late orders land on Thursday; the carrier has rebooked for Friday morning.',
  },
}
export const AlignEnd: Story = {
  args: { open: true, align: 'end' },
  render: (args) => (
    <div style={{ minHeight: 260, display: 'flex', justifyContent: 'flex-end' }}>
      <AgentExplainPopover {...args} />
    </div>
  ),
}
