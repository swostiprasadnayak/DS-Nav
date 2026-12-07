import { useMemo, useState } from 'react'
import {
  AGENT_PROFILES,
  AgentChatPanel,
  AgentChatProvider,
  AgentExplainPopover,
  AgentMarkdown,
  AgentMascotAssets,
  Card,
  FloatingAtlas,
  KpiGrid,
  KpiStatCard,
  type AgentChatMessage,
  type AgentKey,
  type ChatLayout,
} from '@navanta-ai/design-system'
import { PERSONA_SEATS, type PersonaSeat } from './agentPersonas'

/* Every agent from the supply-chain portal (demo @ ff3f33c), on the seat it works, with that seat's real greeting, prompts
   and written answers (agentPersonas.ts). Logos and mascot sprites are served from docs/public (Storybook staticDirs). */

export const seatOf = (pack: string, persona: string) => PERSONA_SEATS.find((s) => s.pack === pack && s.persona === persona)!
/** The seat each agent's story sits on: the base (Navanta) pack, and Greif's plant for Sawyer (the base pack has no plant). */
const AGENT_SEAT: Record<AgentKey, PersonaSeat> = {
  atlas: seatOf('navanta', 'executive'),
  mercer: seatOf('navanta', 'buyer'),
  iris: seatOf('navanta', 'planner'),
  christy: seatOf('navanta', 'csr'),
  tova: seatOf('navanta', 'logistics'),
  sawyer: seatOf('greif', 'plant'),
}

function answerNode(text: string) {
  return <AgentMarkdown text={text} size={14} />
}

/** The seat's first written answer, as the opening exchange. */
function opening(seat: PersonaSeat): AgentChatMessage[] {
  const label = Object.keys(seat.answers).find((l) => l !== 'Recent activity') ?? Object.keys(seat.answers)[0]
  if (!label) return []
  return [
    { id: 'q0', kind: 'user', text: label },
    { id: 'a0', kind: 'card', node: answerNode(seat.answers[label]) },
  ]
}

function useSeatConversation(seat: PersonaSeat, seeded: boolean) {
  const [messages, setMessages] = useState<AgentChatMessage[]>(() => (seeded ? opening(seat) : []))
  const [thinking, setThinking] = useState(false)
  const ask = (q: string) => {
    setMessages((m) => [...m, { id: `${m.length}u`, kind: 'user', text: q }])
    /* A prompt or typed question without its own written answer gets the closest one the seat has (word overlap). */
    const ql = q.toLowerCase()
    const labels = Object.keys(seat.answers)
    const a = seat.answers[q] ?? seat.answers[labels.find((l) => l.toLowerCase().split(/\W+/).some((w) => w.length > 3 && ql.includes(w))) ?? labels[0]]
    if (!a) return
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMessages((m) => [...m, { id: `${m.length}a`, kind: 'card', node: answerNode(a) }])
    }, 700)
  }
  return { messages, thinking, ask, reset: () => setMessages([]) }
}

function Page({ title, explain }: { title: string; explain?: React.ReactNode }) {
  return (
    <main data-page-area data-page-scroll style={{ flex: 1, minWidth: 0, padding: 24, overflow: 'auto', containerType: 'inline-size' }}>
      <h1 style={{ fontSize: 20, fontWeight: 600, color: 'var(--foreground)', marginBottom: 16 }}>{title}</h1>
      <KpiGrid columns={{ base: 2, md: 4 }} className="ai-agents-kpis">
        <KpiStatCard title="Need a decision" value="6" />
        <KpiStatCard title="Resolved by the agent" value="41" />
        <KpiStatCard title="On time" value="94.2%" />
        <KpiStatCard title="Value at risk" value="$1.3M" />
      </KpiGrid>
      {explain && (
        <div style={{ marginTop: 16, maxWidth: 420 }}>
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, color: 'var(--foreground)' }}>
              <strong>Open purchase orders</strong>
              {explain}
            </div>
          </Card>
        </div>
      )}
      <style>{`@container (max-width: 960px) { .ai-agents-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } }`}</style>
    </main>
  )
}

/** docked: V1 open; rail: V1 closed (the rail); askbar / floating: V2. */
export type View = 'docked' | 'rail' | 'floating' | 'askbar'

export function AgentSeat({ agent, view, seat: seatProp, wearsWatch = false, seeded, noMascot = false, offset = 0 }: {
  agent: AgentKey
  view: View
  seat?: PersonaSeat
  wearsWatch?: boolean
  /** Open on the seat's first written answer. Default: on the agent's own seat, docked or floating. */
  seeded?: boolean
  /** Logo only, as Fossil's Iris (the portal keeps her side chat with her icon there). */
  noMascot?: boolean
  /** Room above the page for a control (the persona switcher). */
  offset?: number
}) {
  const base = AGENT_PROFILES[agent]
  const p = noMascot ? { ...base, mascot: null } : base
  const seat = seatProp ?? AGENT_SEAT[agent]
  const c = useSeatConversation(seat, seeded ?? ((view === 'docked' || view === 'floating') && !seatProp))
  /* Floating is the roaming agent's sheet in the portal; Tova and Sawyer never roamed there, so theirs is a DS extension. */
  const roams = view === 'floating' || view === 'askbar'
  const layout: ChatLayout = view === 'floating' ? 'float' : 'right'
  return (
    <AgentMascotAssets.Provider value={{ assetBase: '/mascot', wearsWatch }}>
      <AgentChatProvider key={`${agent}-${view}-${seat.pack}-${seat.persona}`} defaultOpen={view === 'docked' || view === 'floating'} defaultLayout={layout}>
        <div style={{ height: offset ? `calc(100vh - ${offset}px)` : '100vh', display: 'flex', background: 'var(--muted)' }}>
          <Page
            title={`${seat.company} · ${p.name}`}
            explain={
              view === 'askbar' ? (
                <AgentExplainPopover
                  agentName={p.name}
                  subject="Open purchase orders"
                  answer={seat.intro.replace(/ Ask me:$/, '')}
                  onFollowUp={() => c.ask('Open purchase orders')}
                />
              ) : undefined
            }
          />
          <AgentChatPanel
            agentName={p.name}
            userName={seat.name}
            contextLine={seat.intro}
            suggestions={seat.prompts}
            messages={c.messages}
            isThinking={c.thinking}
            onSend={c.ask}
            onNewChat={c.reset}
            logoSrc={`/${p.logo}`}
            mascot={p.mascot}
            mascotAssetBase="/mascot"
            roams={roams}
          />
        </div>
        {roams && p.mascot && <FloatingAtlas agentName={p.name} mascot={p.mascot} wearsWatch={wearsWatch} />}
      </AgentChatProvider>
    </AgentMascotAssets.Provider>
  )
}

/** Pick any seat on any company pack: the panel loads that seat's own agent, greeting, prompts and answers. */
export function PersonaSwitcher() {
  const [i, setI] = useState(0)
  const seat = PERSONA_SEATS[i]
  const agent = seat.agent.toLowerCase() as AgentKey
  const groups = useMemo(() => {
    const g = new Map<string, number[]>()
    PERSONA_SEATS.forEach((s, k) => g.set(s.company, [...(g.get(s.company) ?? []), k]))
    return [...g.entries()]
  }, [])
  return (
    <div style={{ position: 'relative' }}>
      <label
        style={{ position: 'fixed', zIndex: 60, top: 12, left: 24, display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: 'var(--foreground)' }}
      >
        Persona
        <select
          aria-label="Persona"
          value={i}
          onChange={(e) => setI(Number(e.target.value))}
          style={{ font: 'inherit', padding: '4px 8px', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--foreground)' }}
        >
          {groups.map(([company, ks]) => (
            <optgroup key={company} label={company}>
              {ks.map((k) => (
                <option key={k} value={k}>
                  {PERSONA_SEATS[k].name} · {PERSONA_SEATS[k].role} ({PERSONA_SEATS[k].agent})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div style={{ paddingTop: 44 }}>
        <AgentSeat key={i} agent={agent} view="docked" seat={seat} seeded={false} offset={44} noMascot={seat.pack === 'fossil' && agent === 'iris'} wearsWatch={seat.pack === 'fossil'} />
      </div>
    </div>
  )
}
