import type { Meta, StoryObj } from '@storybook/react-vite'
import { AGENT_PROFILES, AgentNameTag, type AgentKey } from '@navanta-ai/design-system'

const AGENTS = Object.keys(AGENT_PROFILES) as AgentKey[]

const meta = {
  title: 'Components/AI chat/AgentNameTag',
  component: AgentNameTag,
  args: { agent: 'mercer', mark: 'star', appearance: 'pill' },
  argTypes: {
    agent: { control: 'select', options: [undefined, ...AGENTS] },
    mark: { control: 'select', options: ['star', 'logo', 'none'] },
    appearance: { control: 'select', options: ['pill', 'plain'] },
  },
} satisfies Meta<typeof AgentNameTag>

export default meta
type Story = StoryObj<typeof meta>

/** In the agent's own colour. */
export const Default: Story = {}

/** Every agent's tint. Sawyer has none, so he takes the AI ink. */
export const AllAgents: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {AGENTS.map((key) => (
        <AgentNameTag key={key} {...args} agent={key} />
      ))}
    </div>
  ),
}

/** The agent's logo before the name. */
export const WithLogo: Story = { args: { mark: 'logo' } }

/** No agent: the name in the AI ink. */
export const Empty: Story = { args: { agent: undefined, name: 'Agent' } }

/** The line over an answer, with no wash. */
export const Plain: Story = { args: { appearance: 'plain' } }

/** Cut off with an ellipsis in a narrow space. */
export const LongText: Story = {
  args: { agent: undefined, name: 'Replenishment and allocation planner' },
  decorators: [(Story) => <div style={{ width: 160 }}><Story /></div>],
}
