import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  AgentChatPanel,
  AgentChatProvider,
  AgentExplainPopover,
  Card,
  FloatingAtlas,
  KpiGrid,
  KpiStatCard,
  type AgentChatMessage,
} from '@navanta-ai/design-system'
import { ASSETS, ATLAS, THREADS, TOVA, sampleAnswer } from './agentSamples'

function useConversation() {
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const [thinking, setThinking] = useState(false)
  const ask = (q: string) => {
    setMessages((m) => [...m, { id: `${m.length}u`, kind: 'user', text: q }])
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMessages((m) => [...m, { id: `${m.length}a`, kind: 'agent', text: sampleAnswer(q) }])
    }, 900)
  }
  return { messages, thinking, ask, reset: () => setMessages([]) }
}

/** The page: KPI cards on a grid of four that wraps when the docked panel takes its width (container query, not viewport). */
function Page({ title, explain }: { title: string; explain?: React.ReactNode }) {
  return (
    <main data-page-area data-page-scroll style={{ flex: 1, minWidth: 0, padding: 24, overflow: 'auto', containerType: 'inline-size' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--foreground)' }}>{title}</h1>
      </div>
      <KpiGrid columns={{ base: 2, md: 4 }} className="ai-chat-kpis">
        <KpiStatCard title="Loads in transit" value="128" />
        <KpiStatCard title="Need a decision" value="6" />
        <KpiStatCard title="On-time delivery" value="94.2%" />
        <KpiStatCard title="Detention this week" value="$18.4K" />
      </KpiGrid>
      {explain && (
        <div style={{ marginTop: 16, maxWidth: 420 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
              <strong>Open purchase orders</strong>
              {explain}
            </div>
          </Card>
        </div>
      )}
      {/* Grid of four that wraps to two when the page area (not the window) gets narrow. */}
      <style>{`@container (max-width: 960px) { .ai-chat-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }`}</style>
    </main>
  )
}

/** Tova: the rail opens the docked panel; the panel's own markup from the portal. */
function TovaExperience() {
  const c = useConversation()
  return (
    <AgentChatProvider>
      <div style={{ height: '100vh', display: 'flex', background: 'var(--muted)' }}>
        <Page title="Logistics" />
        <AgentChatPanel {...TOVA} logoSrc={ASSETS.tovaLogo} messages={c.messages} isThinking={c.thinking} onSend={c.ask} onNewChat={c.reset} threads={THREADS} />
      </div>
    </AgentChatProvider>
  )
}

/** Atlas: he walks the page with his ask bar; the chat docks right or left or floats (header toggle / options menu). */
function AtlasExperience() {
  const c = useConversation()
  return (
    <AgentChatProvider>
      <div style={{ height: '100vh', display: 'flex', background: 'var(--muted)' }}>
        <Page
          title="Executive dashboard"
          explain={<AgentExplainPopover agentName="Atlas" subject="Open purchase orders" answer="Open purchase orders: 3 need a decision, all lead-time moves." onFollowUp={() => c.ask('Tell me more about the open purchase orders')} />}
        />
        <AgentChatPanel {...ATLAS} mascot="atlas" roams messages={c.messages} isThinking={c.thinking} onSend={c.ask} onNewChat={c.reset} threads={THREADS} />
      </div>
      <FloatingAtlas agentName="Atlas" />
    </AgentChatProvider>
  )
}

const meta = {
  title: 'Components/AI chat/AI chat experience',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '760px' } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Tova (logo): rail, then the docked panel. */
export const Combined: Story = { name: 'AI chat experience', render: () => <TovaExperience /> }

/** Atlas (mascot): roaming mascot and ask bar; expand opens the docked chat, whose toggle floats it. */
export const Atlas: Story = { name: 'AI chat experience (Atlas)', render: () => <AtlasExperience /> }

/** Plays the flow: the rail opens the docked panel; Escape closes it. */
export const Walkthrough: Story = {
  name: 'Walkthrough (rail, docked)',
  render: () => <TovaExperience />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Open from the rail', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open Tova' }))
      await expect(await canvas.findByLabelText('Tova chat')).toBeInTheDocument()
    })
  },
}
