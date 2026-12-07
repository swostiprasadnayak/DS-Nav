import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentAskBar, type AgentAskBarPlacement, type AgentAskBarProps } from '@navanta-ai/design-system'
import mascot from './assets/agent-mascot.webp'

function StatefulAskBar(props: AgentAskBarProps) {
  const [placement, setPlacement] = useState<AgentAskBarPlacement>(props.placement ?? 'center')
  const [listening, setListening] = useState(props.isListening ?? false)
  return (
    <AgentAskBar
      {...props}
      placement={placement}
      onPlacementChange={(p) => {
        setPlacement(p)
        props.onPlacementChange?.(p)
      }}
      isListening={listening}
      onMicToggle={() => setListening((v) => !v)}
    />
  )
}

const meta = {
  title: 'Components/AI chat/AgentAskBar',
  component: AgentAskBar,
  parameters: { layout: 'fullscreen' },
  args: {
    agentName: 'Atlas',
    mascotSrc: mascot,
    onSend: fn(),
    onExpand: fn(),
    onPlacementChange: fn(),
    hasOpenConversation: false,
    isDisabled: false,
    isFixed: true,
  },
  render: (args) => (
    <div style={{ minHeight: 320, background: 'var(--muted)' }}>
      <StatefulAskBar {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentAskBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Listening: Story = { args: { isListening: true, listeningText: 'Why is fill rate down this week' } }
export const WithOpenConversation: Story = { args: { hasOpenConversation: true } }
/** Only the field and send: no mic, expand or grip. */
export const Empty: Story = {
  args: { onExpand: undefined, onPlacementChange: undefined },
  render: (args) => (
    <div style={{ minHeight: 320, background: 'var(--muted)' }}>
      <AgentAskBar {...args} />
    </div>
  ),
}
export const Disabled: Story = { args: { isDisabled: true } }
export const LongText: Story = {
  args: {
    isListening: true,
    listeningText:
      'Compare this week with last week for every distribution centre, show me which suppliers caused the late orders, and draft a note to the buying team about the three worst lines so they can chase them before Friday.',
  },
}
export const InFlow: Story = { args: { isFixed: false }, parameters: { layout: 'padded' } }
