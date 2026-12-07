'use client'

import { useState } from 'react'
import { ChartLine, Truck } from '@phosphor-icons/react'
import {
  AgentAskBar,
  AgentChatPanel,
  AgentExplainPopover,
  AgentMascot,
  AgentRail,
  type AgentChatMessage,
} from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const MASCOT = '/mascot/agent-mascot.webp'
const SUGGESTIONS = [
  { label: 'Why did fill rate drop this week?', icon: ChartLine },
  { label: 'Which orders are at risk of arriving late?', icon: Truck },
]

export function AgentMascotDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentMascot src="/mascot/atlas.webp" alt="Atlas" size="lg" />`}
      renderPreview={() => (
        <div className="flex items-end gap-4">
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
            <AgentMascot key={s} src={MASCOT} size={s} />
          ))}
          <AgentMascot size="lg" />
        </div>
      )}
    />
  )
}

export function AgentRailDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentRail agentName="Atlas" mascotSrc="/mascot/atlas.webp" onOpen={openChat} />`}
      renderPreview={() => (
        <div className="flex h-[320px] w-full justify-end rounded-lg border border-border">
          <AgentRail agentName="Atlas" mascotSrc={MASCOT} onOpen={() => undefined} />
        </div>
      )}
    />
  )
}

function PanelPreview() {
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const ask = (text: string) =>
    setMessages((m) => [
      ...m,
      { id: `${m.length}-u`, role: 'user', content: text },
      { id: `${m.length}-a`, role: 'agent', content: 'Here is what I found. (Sample answer.)' },
    ])
  return (
    <div className="flex h-[640px] w-full justify-end rounded-lg border border-border">
      <AgentChatPanel
        agentName="Atlas"
        mascotSrc={MASCOT}
        userName="Stephanie"
        contextLine="I can see your open orders, stock and suppliers."
        suggestions={SUGGESTIONS}
        onSuggestionSelect={ask}
        messages={messages}
        onSend={ask}
        onAttach={() => undefined}
        onHistory={() => undefined}
        onClose={() => setMessages([])}
        shouldManageFocus={false}
      />
    </div>
  )
}

export function AgentChatPanelDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentChatPanel
  agentName="Atlas"
  mode={mode}
  onModeChange={setMode}
  mascotSrc="/mascot/atlas.webp"
  userName="Stephanie"
  contextLine="I can see your open orders, stock and suppliers."
  suggestions={[{ label: 'Why did fill rate drop this week?', icon: ChartLine }]}
  onSuggestionSelect={ask}
  messages={messages}
  isThinking={isThinking}
  onSend={ask}
  onClose={close}
/>`}
      renderPreview={() => <PanelPreview />}
    />
  )
}

export function AgentAskBarDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentAskBar agentName="Atlas" mascotSrc="/mascot/atlas.webp" onSend={ask} onMicToggle={toggleMic} onExpand={openChat} />`}
      renderPreview={() => (
        <AgentAskBar agentName="Atlas" mascotSrc={MASCOT} isFixed={false} onSend={() => undefined} onMicToggle={() => undefined} onExpand={() => undefined} />
      )}
    />
  )
}

export function AgentExplainPopoverDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentExplainPopover
  agentName="Atlas"
  subject="Fill rate"
  text="Fill rate fell 3 points this week because two suppliers shipped late."
  onFollowUp={() => openChat('Tell me more about the fill rate drop')}
/>`}
      renderPreview={() => (
        <div className="min-h-[220px]">
          <AgentExplainPopover
            agentName="Atlas"
            subject="Fill rate"
            text="Fill rate fell 3 points this week because two suppliers shipped late. Both orders land on Thursday."
            onFollowUp={() => undefined}
          />
        </div>
      )}
    />
  )
}
