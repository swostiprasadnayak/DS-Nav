'use client'

import { useState } from 'react'
import { ArrowBendUpRight, MapPinLine, Truck } from '@phosphor-icons/react'
import {
  AgentAskBar,
  AgentChatPanel,
  AgentChatProvider,
  AgentExplainPopover,
  AgentMascot,
  AgentRail,
  type AgentChatMessage,
} from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const TOVA_LOGO = '/brand/agents/tova.png'
const SUGGESTIONS = [
  { label: 'Reconcile ETAs', icon: MapPinLine },
  { label: 'Dedicated vs bought', icon: Truck },
  { label: 'Recovery options', icon: ArrowBendUpRight },
]

export function AgentMascotDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentMascot mascot="atlas" variant="full" size={128} interactive alt="Atlas. Click to wave hello" />`}
      renderPreview={() => (
        <div className="flex items-end gap-6">
          <AgentMascot mascot="atlas" variant="full" size={128} interactive alt="Atlas. Click to wave hello" />
          <AgentMascot mascot="mercer" variant="full" size={128} interactive alt="Mercer" />
          <AgentMascot mascot="atlas" size={48} />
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
      codeTemplate={() => `<AgentRail agentName="Tova" logoSrc="/brand/agents/tova.png" onOpen={openChat} />`}
      renderPreview={() => (
        <div className="flex h-[320px] w-full justify-end gap-6 rounded-lg border border-border">
          <AgentRail agentName="Atlas" mascot="atlas" onOpen={() => undefined} />
          <AgentRail agentName="Tova" logoSrc={TOVA_LOGO} onOpen={() => undefined} />
        </div>
      )}
    />
  )
}

function PanelPreview() {
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const ask = (text: string) =>
    setMessages((m) => [...m, { id: `${m.length}u`, kind: 'user', text }, { id: `${m.length}a`, kind: 'agent', text: 'Here is what I found. (Sample answer.)' }])
  return (
    <AgentChatProvider defaultOpen>
      <div className="flex h-[640px] w-full justify-end overflow-hidden rounded-lg border border-border">
        <AgentChatPanel agentName="Tova" userName="Terrence" logoSrc={TOVA_LOGO} contextLine="6 loads need you. Ask me:" suggestions={SUGGESTIONS} messages={messages} onSend={ask} onNewChat={() => setMessages([])} />
      </div>
    </AgentChatProvider>
  )
}

export function AgentChatPanelDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentChatProvider>
  <AgentChatPanel
    agentName="Tova"
    userName="Terrence"
    logoSrc="/brand/agents/tova.png"
    contextLine="6 loads need you. Ask me:"
    suggestions={[{ label: 'Reconcile ETAs', icon: MapPinLine }]}
    messages={messages}
    isThinking={isThinking}
    onSend={ask}
  />
</AgentChatProvider>`}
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
      codeTemplate={() => `<AgentAskBar agentName="Atlas" mascot="atlas" onSend={ask} onExpand={openChat} />`}
      renderPreview={() => (
        <div className="pt-16">
          <AgentAskBar agentName="Atlas" mascot="atlas" onSend={() => undefined} onExpand={() => undefined} />
        </div>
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
  subject="Open purchase orders"
  answer="Open purchase orders: 3 need a decision, all lead-time moves."
  onFollowUp={() => openChat()}
/>`}
      renderPreview={() => (
        <div className="flex min-h-[240px] justify-end">
          <AgentExplainPopover agentName="Atlas" subject="Open purchase orders" answer="Open purchase orders: 3 need a decision, all lead-time moves." onFollowUp={() => undefined} />
        </div>
      )}
    />
  )
}

export function FloatingAtlasDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `<AgentChatProvider>
  <main data-page-area data-page-scroll>…</main>
  <AgentChatPanel agentName="Atlas" mascot="atlas" roams … />
  <FloatingAtlas agentName="Atlas" />
</AgentChatProvider>`}
      renderPreview={() => (
        <p className="text-sm text-muted-foreground">
          FloatingAtlas takes over the page (fixed to the window), so it is shown in Storybook: Components / AI chat / AI chat experience (Atlas).
        </p>
      )}
    />
  )
}
