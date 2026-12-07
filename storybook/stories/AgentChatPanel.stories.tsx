import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ChartLine } from '@phosphor-icons/react'
import {
  AgentChatPanel,
  type AgentChatMessage,
  type AgentChatPanelMode,
  type AgentChatPanelProps,
} from '@navanta-ai/design-system'
import mascot from './assets/agent-mascot.webp'
import { sampleSuggestions } from './agentSamples'


const sampleMessages: AgentChatMessage[] = [
  { id: '1', role: 'user', content: 'Why did fill rate drop this week?' },
  { id: '2', role: 'agent', content: 'Two suppliers shipped late, so 14 lines ran short. Both orders land on Thursday.' },
]

/** Keeps the conversation in local state so the stories can be typed into. */
function StatefulPanel(props: AgentChatPanelProps) {
  const [messages, setMessages] = useState<AgentChatMessage[]>(props.messages ?? [])
  const [mode, setMode] = useState<AgentChatPanelMode>(props.mode ?? 'docked')
  const ask = (text: string) => {
    props.onSend(text)
    setMessages((m) => [
      ...m,
      { id: `${m.length}-u`, role: 'user', content: text },
      { id: `${m.length}-a`, role: 'agent', content: 'Here is what I found. (Sample answer.)' },
    ])
  }
  return (
    <AgentChatPanel
      {...props}
      mode={mode}
      onModeChange={(m) => {
        setMode(m)
        props.onModeChange?.(m)
      }}
      messages={messages}
      onSend={ask}
      onSuggestionSelect={ask}
    />
  )
}

const meta = {
  title: 'Components/AI chat/AgentChatPanel',
  component: AgentChatPanel,
  parameters: { layout: 'fullscreen' },
  args: {
    agentName: 'Atlas',
    mascotSrc: mascot,
    userName: 'Stephanie',
    contextLine: 'I can see your open orders, stock and suppliers.',
    suggestions: sampleSuggestions,
    mode: 'docked',
    onClose: fn(),
    onHistory: fn(),
    onModeChange: fn(),
    onSend: fn(),
    onAttach: fn(),
    isThinking: false,
    isDisabled: false,
  },
  argTypes: { mode: { control: 'inline-radio', options: ['docked', 'floating'] } },
  render: (args) => (
    <div style={{ height: 720, display: 'flex', justifyContent: 'flex-end', background: 'var(--muted)' }}>
      <StatefulPanel key={args.mode} {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentChatPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Floating: Story = { args: { mode: 'floating' } }
export const Conversation: Story = { args: { messages: sampleMessages } }
export const Loading: Story = { args: { messages: sampleMessages.slice(0, 1), isThinking: true } }
/** No suggestions and no context line. */
export const Empty: Story = { args: { suggestions: [], contextLine: undefined, userName: undefined } }
export const Error: Story = { args: { messages: sampleMessages.slice(0, 1), error: 'Atlas could not answer just now. Try again.' } }
export const Disabled: Story = { args: { isDisabled: true } }
export const LongText: Story = {
  args: {
    agentName: 'Replenishment planning assistant',
    suggestions: [
      { label: 'Compare every distribution centre this week against last week and list the worst ten lines', icon: ChartLine },
      ...sampleSuggestions.slice(1),
    ],
    messages: [
      {
        id: '1',
        role: 'user',
        content:
          'Compare this week with last week for every distribution centre, show me which suppliers caused the late orders, and draft a note to the buying team about the three worst lines.',
      },
      {
        id: '2',
        role: 'agent',
        content:
          'Fill rate fell from 96.1% to 93.0%. Most of the drop is at the north centre, where two suppliers shipped late and one carrier missed a pickup. The three worst lines are all from the same supplier; I have drafted a note to the buying team asking them to chase before Friday.',
      },
    ],
  },
}
