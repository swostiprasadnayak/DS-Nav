import type { Meta, StoryObj } from '@storybook/react-vite'
import { AGENT_PROFILES, AgentMark, type AgentKey } from '@navanta-ai/design-system'

const AGENTS = Object.keys(AGENT_PROFILES) as AgentKey[]

const meta = {
  title: 'Components/AI chat/AgentMark',
  component: AgentMark,
  args: { agent: 'iris', size: 'md' },
  argTypes: {
    agent: { control: 'select', options: [undefined, ...AGENTS] },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
  },
} satisfies Meta<typeof AgentMark>

export default meta
type Story = StoryObj<typeof meta>

/** The agent's logo, by key (served from `/brand/agents/`). */
export const Default: Story = {}

/** Every agent, at lg. */
export const AllAgents: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {AGENTS.map((key) => (
        <AgentMark key={key} {...args} agent={key} size="lg" label={AGENT_PROFILES[key].name} />
      ))}
    </div>
  ),
}

/** xs 16 · sm 20 · md 24 · lg 32 · xl 48. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <AgentMark key={size} {...args} size={size} />
      ))}
    </div>
  ),
}

/** The mascot's face. */
export const Mascot: Story = { args: { agent: undefined, mascot: 'atlas', mascotAssetBase: '/mascot', size: 'xl' } }

/** No agent: the AI star in its orb. */
export const Empty: Story = { args: { agent: undefined, size: 'xl' } }

/** A logo that fails to load falls back to the orb. */
export const BrokenLogo: Story = { args: { agent: undefined, logoSrc: '/brand/agents/missing.png', size: 'xl' } }
