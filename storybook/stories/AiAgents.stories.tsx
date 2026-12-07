import { useMemo, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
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

const seatOf = (pack: string, persona: string) => PERSONA_SEATS.find((s) => s.pack === pack && s.persona === persona)!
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
    const a = seat.answers[q]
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

type View = 'docked' | 'floating' | 'askbar'

function AgentSeat({ agent, view, seat: seatProp, wearsWatch = false }: { agent: AgentKey; view: View; seat?: PersonaSeat; wearsWatch?: boolean }) {
  const p = AGENT_PROFILES[agent]
  const seat = seatProp ?? AGENT_SEAT[agent]
  const c = useSeatConversation(seat, view !== 'askbar' && !seatProp)
  /* Floating is the roaming agent's sheet in the portal; Tova and Sawyer never roamed there, so theirs is a DS extension. */
  const roams = view !== 'docked'
  const layout: ChatLayout = view === 'floating' ? 'float' : 'right'
  return (
    <AgentMascotAssets.Provider value={{ assetBase: '/mascot', wearsWatch }}>
      <AgentChatProvider key={`${agent}-${view}-${seat.pack}-${seat.persona}`} defaultOpen={view !== 'askbar'} defaultLayout={layout}>
        <div style={{ height: seatProp ? 'calc(100vh - 44px)' : '100vh', display: 'flex', background: 'var(--muted)' }}>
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
        {view !== 'docked' && p.mascot && <FloatingAtlas agentName={p.name} mascot={p.mascot} wearsWatch={wearsWatch} />}
      </AgentChatProvider>
    </AgentMascotAssets.Provider>
  )
}

/** Pick any seat on any company pack: the panel loads that seat's own agent, greeting, prompts and answers. */
function PersonaSwitcher() {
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
        <AgentSeat key={i} agent={agent} view="docked" seat={{ ...seat, answers: seat.answers }} wearsWatch={seat.pack === 'fossil'} />
      </div>
    </div>
  )
}

const meta = {
  title: 'Components/AI chat/Agents',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '760px' } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const story = (agent: AgentKey, view: View, extra: Partial<Story> = {}): Story => ({ render: () => <AgentSeat agent={agent} view={view} />, ...extra })

/** Atlas, the executive agent (Dana): the ringed-globe logo in the rail and header, his mascot in the panel. */
export const AtlasDocked = story('atlas', 'docked')
export const AtlasFloating = story('atlas', 'floating')
/** Atlas roams the page with his ask bar; Explain on a card. */
export const AtlasAskBar = story('atlas', 'askbar')
/** Fossil's Atlas wears his watch. */
export const AtlasWithWatch: Story = { render: () => <AgentSeat agent="atlas" view="askbar" seat={seatOf('fossil', 'executive')} wearsWatch /> }

/** Mercer, the buying agent (Marcus): the blue plush in his cowboy hat. */
export const MercerDocked = story('mercer', 'docked')
export const MercerFloating = story('mercer', 'floating')
export const MercerAskBar = story('mercer', 'askbar')

/** Iris, the planning agent (Priya): the pink plush bunny, typing on her phone while you type. */
export const IrisDocked = story('iris', 'docked')
export const IrisFloating = story('iris', 'floating')
export const IrisAskBar = story('iris', 'askbar')

/** Christy, the service agent (Daniela): the cream plush lamb, with her headset. */
export const ChristyDocked = story('christy', 'docked')
export const ChristyFloating = story('christy', 'floating')
export const ChristyAskBar = story('christy', 'askbar')

/** Tova, the logistics coordinator (Terrence): logo only, no mascot. */
export const TovaDocked = story('tova', 'docked')
export const TovaFloating = story('tova', 'floating')

/** Sawyer, the scheduling agent (Rowan, Greif's La Porte plant): logo only, no mascot. */
export const SawyerDocked = story('sawyer', 'docked')
export const SawyerFloating = story('sawyer', 'floating')

/** Every persona on every company pack (and Baladna's Plant 3 app), with its real greeting and prompts. */
export const Personas: Story = { render: () => <PersonaSwitcher /> }
