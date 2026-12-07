import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentExplainPopover, Card } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/AI chat/AgentExplainPopover',
  component: AgentExplainPopover,
  args: {
    agentName: 'Atlas',
    subject: 'Open purchase orders',
    answer: 'Open purchase orders: 3 need a decision, all lead-time moves.',
    onFollowUp: fn(),
  },
  render: (args) => (
    <div style={{ minHeight: 280, maxWidth: 360 }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
          <strong>Open purchase orders</strong>
          <AgentExplainPopover {...args} />
        </div>
      </Card>
    </div>
  ),
} satisfies Meta<typeof AgentExplainPopover>

export default meta
type Story = StoryObj<typeof meta>

/** Thinks for a moment ("Looking at …"), then answers. */
export const Default: Story = {}
export const Instant: Story = { args: { thinkMs: 0 } }
export const LongText: Story = {
  args: { thinkMs: 0, answer: 'Open purchase orders: 3 need a decision. All three are lead-time moves on the same supplier, and the largest rests on paper we already hold, so approving it costs nothing extra this month.' },
}
