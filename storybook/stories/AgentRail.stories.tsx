import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentRail } from '@navanta-ai/design-system'
import mascot from './assets/agent-mascot.webp'

const meta = {
  title: 'Components/AI chat/AgentRail',
  component: AgentRail,
  args: { agentName: 'Atlas', mascotSrc: mascot, onOpen: fn(), isOpen: false, isDisabled: false },
  render: (args) => (
    <div style={{ height: 420, display: 'flex', justifyContent: 'flex-end', border: '1px dashed #d4d4d8' }}>
      <AgentRail {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentRail>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
/** No mascot image: the AI star. */
export const Empty: Story = { args: { mascotSrc: undefined } }
export const Open: Story = { args: { isOpen: true } }
export const Disabled: Story = { args: { isDisabled: true } }
/** A long name is cut at 160px. */
export const LongText: Story = { args: { agentName: 'Replenishment planning assistant' } }
