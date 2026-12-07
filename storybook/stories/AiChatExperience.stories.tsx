import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AgentAskBar,
  AgentChatPanel,
  AgentExplainPopover,
  AgentRail,
  KpiStatCard,
  type AgentChatMessage,
  type AgentChatPanelMode,
} from '@navanta-ai/design-system'
import mascot from './assets/agent-mascot.webp'
import { sampleSuggestions } from './agentSamples'

const AGENT = 'Atlas'

/**
 * The pieces together: the rail opens the docked panel; its toggle floats it (the mascot over its top edge) and docks it
 * again; closing it returns to the rail. The ask bar opens the chat with a question, and the Explain callout hands its
 * follow-up to the chat.
 */
function Experience() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<AgentChatPanelMode>('docked')
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const [thinking, setThinking] = useState(false)

  const ask = (text: string) => {
    setOpen(true)
    setMessages((m) => [...m, { id: `${m.length}-u`, role: 'user', content: text }])
    setThinking(true)
    window.setTimeout(() => {
      setThinking(false)
      setMessages((m) => [...m, { id: `${m.length}-a`, role: 'agent', content: 'Here is what I found. (Sample answer.)' }])
    }, 900)
  }

  const docked = open && mode === 'docked'

  return (
    <div style={{ height: '100vh', display: 'flex', background: 'var(--muted)' }}>
      <main style={{ flex: 1, minWidth: 0, padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--foreground)' }}>Supply overview</h1>
          <AgentExplainPopover
            agentName={AGENT}
            subject="Fill rate"
            align="end"
            text="Fill rate fell 3 points this week because two suppliers shipped late. Both orders land on Thursday."
            onFollowUp={() => ask('Tell me more about the fill rate drop')}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>
          <KpiStatCard title="Fill rate" value="93.0%" />
          <KpiStatCard title="Late orders" value="14" />
          <KpiStatCard title="Below safety stock" value="38" />
          <KpiStatCard title="Open orders" value="1,204" />
        </div>
      </main>

      {docked ? (
        <AgentChatPanel
          agentName={AGENT}
          mode="docked"
          mascotSrc={mascot}
          userName="Stephanie"
          contextLine="I can see your open orders, stock and suppliers."
          suggestions={sampleSuggestions}
          onSuggestionSelect={ask}
          messages={messages}
          isThinking={thinking}
          onSend={ask}
          onAttach={() => {}}
          onHistory={() => {}}
          onModeChange={setMode}
          onClose={() => setOpen(false)}
        />
      ) : (
        <AgentRail agentName={AGENT} mascotSrc={mascot} isOpen={open} onOpen={() => { setMode('docked'); setOpen(true) }} />
      )}

      {open && mode === 'floating' && (
        <AgentChatPanel
          agentName={AGENT}
          mode="floating"
          mascotSrc={mascot}
          userName="Stephanie"
          contextLine="I can see your open orders, stock and suppliers."
          suggestions={sampleSuggestions}
          onSuggestionSelect={ask}
          messages={messages}
          isThinking={thinking}
          onSend={ask}
          onAttach={() => {}}
          onHistory={() => {}}
          onModeChange={setMode}
          onClose={() => setOpen(false)}
          floatingPosition={{ right: 72, bottom: 24 }}
        />
      )}

      {!open && <AgentAskBar agentName={AGENT} mascotSrc={mascot} onSend={ask} onExpand={() => setOpen(true)} hasOpenConversation={messages.length > 0} />}
    </div>
  )
}

const meta = {
  title: 'Components/AI chat/AI chat experience',
  parameters: { layout: 'fullscreen' },
  render: () => <Experience />,
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Combined: Story = { name: 'AI chat experience' }
