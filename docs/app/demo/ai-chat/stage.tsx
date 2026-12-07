'use client'

import { useEffect, useState } from 'react'

import {
  AGENT_PROFILES,
  AgentChatPanel,
  AgentChatProvider,
  AgentExplainPopover,
  AgentMascotAssets,
  Card,
  FloatingAtlas,
  KpiGrid,
  KpiStatCard,
} from '@navanta-ai/design-system'
import { seatFor, useSeatChat } from '@/app/(docs)/components/[slug]/demos/agent-seats'

type View = 'askbar' | 'floating' | 'rail' | 'docked'

export function AiChatStage({ agent, view: viewParam }: { agent?: string; view?: string }) {
  const seat = seatFor(agent)
  const view: View = viewParam === 'floating' || viewParam === 'rail' || viewParam === 'docked' ? viewParam : 'askbar'
  const base = AGENT_PROFILES[seat.agent]
  const mascot = seat.noMascot && view !== 'askbar' && view !== 'floating' ? null : base.mascot
  const c = useSeatChat(seat)
  /* The chat provider restores its layout and width from the browser, so the stage draws on the client only. */
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  const roams = (view === 'askbar' || view === 'floating') && !!mascot
  return (
    /* Covers the docs shell (sidebar) the root layout draws on every route. */
    <div data-ai-demo style={{ position: 'fixed', inset: 0, zIndex: 40, display: 'flex', background: 'var(--muted)' }}>
      <AgentMascotAssets.Provider value={{ assetBase: '/mascot', wearsWatch: !!seat.wearsWatch }}>
        <AgentChatProvider defaultOpen={view === 'docked' || view === 'floating'} defaultLayout={view === 'floating' || view === 'askbar' ? 'float' : 'right'}>
          <main data-page-area data-page-scroll style={{ flex: 1, minWidth: 0, padding: 24, overflow: 'auto', containerType: 'inline-size' }}>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--foreground)', marginBottom: 16 }}>
              {seat.company} · {seat.role}
            </h1>
            <KpiGrid columns={{ base: 2, md: 4 }} className="ai-demo-kpis">
              <KpiStatCard title="Need a decision" value="6" />
              <KpiStatCard title="Resolved by the agent" value="41" />
              <KpiStatCard title="On time" value="94.2%" />
              <KpiStatCard title="Value at risk" value="$1.3M" />
            </KpiGrid>
            <div style={{ marginTop: 16, maxWidth: 420 }}>
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, color: 'var(--foreground)' }}>
                  <strong>Open purchase orders</strong>
                  <AgentExplainPopover agentName={seat.agentName} subject="Open purchase orders" answer={seat.explain} onFollowUp={() => c.ask('Open purchase orders')} />
                </div>
              </Card>
            </div>
            <style>{`@container (max-width: 760px) { .ai-demo-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }`}</style>
          </main>
          <AgentChatPanel
            agentName={seat.agentName}
            userName={seat.userName}
            contextLine={seat.intro}
            suggestions={seat.prompts}
            messages={c.messages}
            isThinking={c.thinking}
            onSend={c.ask}
            onNewChat={c.reset}
            logoSrc={`/${base.logo}`}
            mascot={mascot}
            mascotAssetBase="/mascot"
            roams={roams}
          />
          {roams && mascot && <FloatingAtlas agentName={seat.agentName} mascot={mascot} wearsWatch={!!seat.wearsWatch} />}
        </AgentChatProvider>
      </AgentMascotAssets.Provider>
    </div>
  )
}
