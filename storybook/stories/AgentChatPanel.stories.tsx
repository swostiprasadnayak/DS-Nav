import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentChatPanel, AgentChatProvider, FloatingAtlas, type AgentChatMessage, type AgentChatPanelProps, type ChatLayout } from '@navanta-ai/design-system'
import { ASSETS, ATLAS, THREADS, TOVA, TOVA_CONVERSATION, sampleAnswer } from './agentSamples'

type Args = AgentChatPanelProps & { open?: boolean; layout?: ChatLayout }

function Live({ open = true, layout = 'right', ...props }: Args) {
  const [messages, setMessages] = useState<AgentChatMessage[]>(props.messages)
  const [thinking, setThinking] = useState(props.isThinking ?? false)
  const ask = (q: string) => {
    setMessages((m) => [...m, { id: `${m.length}u`, kind: 'user', text: q }])
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMessages((m) => [...m, { id: `${m.length}a`, kind: 'agent', text: sampleAnswer(q) }])
    }, 900)
  }
  return (
    <AgentChatProvider defaultOpen={open} defaultLayout={layout}>
      <div style={{ height: '100vh', display: 'flex', background: 'var(--muted)' }}>
        <div style={{ flex: 1 }} />
        <AgentChatPanel {...props} messages={messages} isThinking={thinking} onSend={ask} onNewChat={() => setMessages([])} />
      </div>
      {/* A roaming agent's mascot stands in the panel (and walks the page): FloatingAtlas draws him. */}
      {props.roams && <FloatingAtlas agentName={props.agentName} mascot={props.mascot ?? undefined} />}
    </AgentChatProvider>
  )
}

const meta = {
  title: 'Components/AI chat/AgentChatPanel',
  component: AgentChatPanel,
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '720px' } } },
  args: { ...TOVA, logoSrc: ASSETS.tovaLogo, messages: [], threads: THREADS, onSend: () => {} },
  render: (args) => <Live {...(args as Args)} />,
} satisfies Meta<typeof AgentChatPanel>

export default meta
type Story = StoryObj<typeof meta>

/** Docked, Tova: purple name, history and close, her logo centred, the prompts, the composer at the bottom. */
export const Docked: Story = {}
/** Atlas, roaming: his header has the dock / float toggle and the options menu (dock left, dock right, float, history). */
export const AtlasDocked: Story = { args: { ...ATLAS, logoSrc: undefined, mascot: 'atlas', roams: true } }
/** Floating: the frosted card (drag the header, resize from the edges). */
export const Floating: Story = { args: { ...ATLAS, logoSrc: undefined, mascot: 'atlas', roams: true }, render: (a) => <Live {...(a as Args)} layout="float" /> }
export const DockedLeft: Story = { args: { ...ATLAS, logoSrc: undefined, mascot: 'atlas', roams: true }, render: (a) => <Live {...(a as Args)} layout="left" /> }
export const Conversation: Story = { args: { messages: TOVA_CONVERSATION } }
export const Loading: Story = { args: { messages: TOVA_CONVERSATION.slice(0, 1), isThinking: true } }
/** No prompts, no context line. */
export const Empty: Story = { args: { suggestions: [], contextLine: undefined } }
/** Closed: the rail. */
export const Collapsed: Story = { render: (a) => <Live {...(a as Args)} open={false} /> }
export const LongText: Story = {
  args: {
    messages: [
      { id: 1, kind: 'user', text: 'Compare own truck against purchased on every lane this week and tell me where the fleet should take the backhaul instead of the hired carrier.' },
      { id: 2, kind: 'agent', text: 'Own truck against purchased, on real cost rather than habit: driver hours, fuel and the backhaul it gives up, against the lane rate plus detention and accessorials that surface at audit. The fleet wins where a backhaul exists; hired wins on a one-way spike.' },
    ],
  },
}
