import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentRail } from '@navanta-ai/design-system'
import { ASSETS } from './agentSamples'

const meta = {
  title: 'Components/AI chat/AgentRail',
  component: AgentRail,
  args: { agentName: 'Tova', logoSrc: ASSETS.tovaLogo, onOpen: fn() },
  render: (args) => (
    <div style={{ height: 420, display: 'flex', justifyContent: 'flex-end' }}>
      <AgentRail {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentRail>

export default meta
type Story = StoryObj<typeof meta>

/** Tova: her red infinity mark. */
export const Tova: Story = {}
/** Atlas: his mascot's face. */
export const Atlas: Story = { args: { agentName: 'Atlas', logoSrc: undefined, mascot: 'atlas' } }
/** No mark given: the AI orb. */
export const Empty: Story = { args: { logoSrc: undefined } }
export const LongText: Story = { args: { agentName: 'Replenishment planner' } }
