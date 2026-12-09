'use client'

import { useState } from 'react'
import { AGENT_PROFILES, AgentChatPanel, AgentChatProvider, AgentMascot } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { DEMO_SEATS, seatFor, useSeatChat, type DemoSeat } from './agent-seats'

const V2_AGENTS = DEMO_SEATS.filter((s) => s.agent !== 'tova' && s.agent !== 'sawyer')

function SeatSelect({ value, onChange, seats = DEMO_SEATS }: { value: string; onChange: (v: string) => void; seats?: DemoSeat[] }) {
  return (
    <label className="flex items-center gap-2 text-sm text-foreground">
      Agent
      <select aria-label="Agent" value={value} onChange={(e) => onChange(e.target.value)} className="rounded-md border border-border bg-background px-2 py-1 text-sm">
        {seats.map((s) => (
          <option key={s.agent} value={s.agent}>
            {s.agentName} · {s.userName}, {s.role}
          </option>
        ))}
      </select>
    </label>
  )
}

/** The V2 dock chat as a live page in a frame: the mascot walks, the ask bar sits at the bottom, Explain opens the
 *  popover, sending opens the floating panel with the seat's real answer. The frame keeps their fixed position inside. */
function StageFrame({ view, height = 560 }: { view: 'askbar' | 'floating' | 'rail'; height?: number }) {
  const seats = view === 'rail' ? DEMO_SEATS : V2_AGENTS
  const [agent, setAgent] = useState(view === 'rail' ? 'iris' : 'atlas')
  return (
    <div className="flex w-full flex-col gap-3">
      <SeatSelect value={agent} onChange={setAgent} seats={seats} />
      <iframe
        key={`${agent}-${view}`}
        title={`AI chat demo, ${agent}`}
        src={`/demo/ai-chat?agent=${agent}&view=${view}`}
        className="w-full rounded-lg border border-border bg-muted"
        style={{ height }}
      />
    </div>
  )
}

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
      renderPreview={() => <StageFrame view="rail" height={520} />}
    />
  )
}

export function SeatPanel({ seat }: { seat: DemoSeat }) {
  const c = useSeatChat(seat)
  return (
    <AgentChatProvider defaultOpen>
      <div className="flex h-[640px] w-full justify-end overflow-hidden rounded-lg border border-border">
        <AgentChatPanel
          agentName={seat.agentName}
          userName={seat.userName}
          logoSrc={`/${AGENT_PROFILES[seat.agent].logo}`}
          contextLine={seat.intro}
          suggestions={seat.prompts}
          messages={c.messages}
          isThinking={c.thinking}
          onSend={c.ask}
          onNewChat={c.reset}
        />
      </div>
    </AgentChatProvider>
  )
}

function PanelPreview() {
  const [agent, setAgent] = useState('iris')
  return (
    <div className="flex w-full flex-col gap-3">
      <SeatSelect value={agent} onChange={setAgent} />
      <SeatPanel key={agent} seat={seatFor(agent)} />
    </div>
  )
}

export function AgentChatPanelDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      hideKnobs
      defaultChildren=""
      codeTemplate={() => `// V1 (primary): the right-side panel, docked full height, opened from the rail
<AgentChatProvider>
  <AgentChatPanel
    agentName="Iris"
    userName="Britney"
    logoSrc="/brand/agents/iris.png"
    contextLine="13 SKUs need their weeks of supply raised. Ask me:"
    suggestions={[{ label: 'Cover the gap', icon: Package }, { label: 'Weeks of supply', icon: Gauge }, { label: 'Transfer options', icon: Swap }, { label: 'Recent activity', icon: ClockCounterClockwise }]}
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
      renderPreview={() => <StageFrame view="askbar" />}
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
      renderPreview={() => <StageFrame view="askbar" />}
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
      renderPreview={() => <StageFrame view="floating" />}
    />
  )
}
