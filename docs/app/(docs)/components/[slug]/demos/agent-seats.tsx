'use client'

/* The six agents on the seats they work in the supply-chain portal (Navanta-AI/navanta-supply-chain @ ff3f33c), with each
   seat's real greeting, prompts and written answers. Text is copied from storybook/stories/agentPersonas.ts and
   agentResponseSamples.tsx (which cite the portal file and line). Prompts the portal answers with a flow or a card get
   that card; nothing here is a stand-in. */

import { useRef, useState, type ReactNode } from 'react'
import {
  ArrowBendUpRight,
  ClockCounterClockwise,
  Compass,
  CurrencyDollar,
  Gauge,
  MapPinLine,
  Note,
  Package,
  PhoneCall,
  Swap,
  Target,
  Truck,
  Warning,
} from '@phosphor-icons/react'
import {
  AgentArtifactCard,
  AgentCallCard,
  AgentCitationChips,
  AgentClaimFlow,
  AgentFormCard,
  AgentMarkdown,
  AgentMessageBubble,
  AgentMessageCard,
  AgentPoStateCard,
  AgentRunCard,
  type AgentChatMessage,
  type AgentKey,
  type ChatPrompt,
} from '@navanta-ai/design-system'

export interface DemoSeat {
  agent: AgentKey
  agentName: string
  company: string
  userName: string
  role: string
  intro: string
  prompts: ChatPrompt[]
  /** Prompt label → the answer's pieces (each one transcript card). */
  answers: Record<string, ReactNode[]>
  /** What Explain says about the "Open purchase orders" card. */
  explain: string
  /** Logo only, no mascot (Fossil's Iris keeps her logo in the side chat). */
  noMascot?: boolean
  wearsWatch?: boolean
}

const md = (agentName: string, text: string) => (
  <AgentMessageBubble role="agent" agentName={agentName}>
    <AgentMarkdown size={14} text={text} />
  </AgentMessageBubble>
)

const RECENT =
  'Everything I have done on this seat in the last two days.\n\n- **Today 09:12**: Swept the book overnight and re-scored every open line\n- **Today 07:40**: Chased two counterparties that had gone quiet\n- **Yesterday 16:20**: Re-planned around an inbound slip and told the affected customers\n- **Yesterday 11:05**: Adjudicated a claim from the order and the delivery receipt'

const PO_4471 = (
  <AgentPoStateCard
    recordRef="PO-4471"
    status="Date moved"
    stages={[
      { label: 'Raised', state: 'done' },
      { label: 'Acknowledged', state: 'active' },
      { label: 'Shipped', state: 'pending' },
      { label: 'Received at DC', state: 'pending' },
    ]}
    by="Hoi Fung Housewares"
    byRef="Kenny Cheung"
    alert="Geopolitical lead-time increase — the plant has moved the date, and it holds for three months"
    etaLabel="Revised"
    eta="22 Aug"
    etaLate
    value="$286K"
    contents="24000 units · Chunky Knit Throw Blanket"
  />
)

/* ── Iris · Fossil planner seat (src/companies/fossil/data/chat-prompts.ts) ── */
const IRIS: DemoSeat = {
  agent: 'iris',
  agentName: 'Iris',
  company: 'Fossil Group',
  userName: 'Britney',
  role: 'Deployment Planner',
  intro: '13 SKUs need their weeks of supply raised. Ask me:',
  noMascot: true,
  wearsWatch: true,
  explain: 'Open purchase orders: 13 SKUs need their weeks of supply raised before the October buy is sized.',
  prompts: [
    { label: 'Cover the gap', icon: Package },
    { label: 'Weeks of supply', icon: Gauge },
    { label: 'Transfer options', icon: Swap },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ],
  answers: {
    'Cover the gap': [
      md('Iris', 'Three ways to close a shortfall, cheapest first.\n\n- **Transfer**: Move cover from a node that has it — no purchase, days of lead time\n- **Expedite**: Pull the inbound forward — costs freight, keeps the promise\n- **Re-promise**: Move the date — free, and somebody downstream pays for it'),
    ],
    'Weeks of supply': [
      md('Iris', 'The weeks follow the lead time, and five suppliers\' lead times moved.\n\n- **Effect**: A longer window to cover — the rise in weeks, to the half week, goes on the SKU\'s ABC × XYZ weeks at its DC\n- **Where it lands**: The October buy is sized on the new weeks: Feb – Apr ÷ 13 × weeks, less stock at landing'),
      <AgentArtifactCard
        key="wos"
        artifact={{
          kind: 'ranked',
          kicker: 'Why now',
          title: 'Reorder lead time, Jan – Mar to Jun – Aug',
          columns: ['Supplier', 'Lead time moved'],
          rows: [
            { cells: ['Renley', '+15 days'] },
            { cells: ['Peaceful Time', '+13 days'] },
            { cells: ['Kasso', '+10 days'] },
            { cells: ['Red Gain', '+9 days'] },
            { cells: ['Coming Technologies', '+5 days'] },
          ],
        }}
      />,
    ],
    'Transfer options': [
      md('Iris', 'What a transfer costs and what it risks.\n\n- **Cost**: Inter-node freight only, against a full expedite\n- **Risk**: Finish and batch have to match, or the receiving node cannot sell it as the same SKU\n- **Speed**: Two to four days inside the network, against weeks on an inbound'),
    ],
    'Recent activity': [md('Iris', RECENT)],
  },
}

/* ── Tova · logistics seat (src/companies/navanta/data/chat-prompts.ts, logistics-flows.ts on lane WDL-ATL) ── */
const TOVA: DemoSeat = {
  agent: 'tova',
  agentName: 'Tova',
  company: 'Navanta Supply Chain',
  userName: 'Terrence',
  role: 'Logistics Coordinator',
  intro: '6 loads need you. Ask me:',
  explain: 'Open purchase orders: PO-4471 slipped ten days, so load LD-70412 moves with the revised ready date.',
  prompts: [
    { label: 'Reconcile ETAs', icon: MapPinLine },
    { label: 'Dedicated vs bought', icon: Truck },
    { label: 'Recovery options', icon: ArrowBendUpRight },
    { label: 'Warn the customer', icon: Note },
  ],
  answers: {
    'Reconcile ETAs': [
      md('Tova', 'Three systems answer at three different levels, which is why they disagree.\n\n- **DC appointment book**: Shipment level — the best answer once a load is moving\n- **Carrier milestone**: Trailer level — right when the trailer and the shipment have parted company\n- **Telematics**: Tractor level — closest to the truth, furthest from the order\n- **So**: Pick the level that matches the question, then say so on the call'),
    ],
    'Dedicated vs bought': [
      <AgentRunCard
        key="run"
        agentName="Tova"
        intro="On it. Galt RDC → Atlanta, GA."
        steps={[
          { label: 'Read the lane', text: 'Galt RDC → Atlanta, GA · 781 miles. 34 loads and 2890 units this month, 88% of it on our own iron.', source: 'Lane book · WDL-ATL' },
          { label: 'Priced fleet against bought', text: 'Fleet all-in at $2.18 a mile including the empty return, against a $2.74 benchmark for bought capacity. We are cheaper by $0.56 and still running 12% bought.', source: 'Freight audit benchmark · fleet cost model' },
          { label: 'Sized the cost of habit', text: 'Carried across 318,648 annual miles, running the wrong one costs about $178K a year. Backhaul coverage is 71%.', source: 'Tova · lane model' },
        ]}
        outcome={{
          title: 'WDL-ATL — worth about $178K a year',
          state: 'settled',
          lines: ['Fleet is the cheaper run on this lane and we are still buying most of it. Moving the volume is the whole prize.'],
          tiles: [
            { label: 'Fleet $/mi', value: '$2.18', tone: 'good' },
            { label: 'Bought $/mi', value: '$2.74', tone: 'behind' },
            { label: 'Cost of habit', value: '$178K/yr', tone: 'behind' },
          ],
        }}
      />,
      <AgentArtifactCard
        key="cmp"
        artifact={{
          kind: 'compare',
          title: 'Galt RDC → Atlanta, GA · per mile',
          aLabel: 'Bought',
          bLabel: 'Fleet',
          rows: [
            { label: 'Cost per mile, all-in', a: '$2.74', b: '$2.18', delta: '−$0.56', tone: 'good' },
            { label: 'Ran on fleet', a: '12%', b: '88%' },
            { label: 'Backhaul covered', a: '—', b: '71%', tone: 'good' },
          ],
        }}
      />,
    ],
    'Recovery options': [
      md('Tova', 'When a load is going wrong, what is actually available.\n\n- **Re-route**: Costs miles, keeps the date\n- **Split the load**: Gets the booked portion there, leaves a second delivery to schedule\n- **Warn early**: Free, and the only option that stops the customer finding out from the driver'),
    ],
    'Warn the customer': [
      md('Tova', 'LD-70412 moves with the revised ready date on the same carrier, with no rate change. Here is the note to Eastbay Stores.'),
      <AgentMessageCard
        key="warn"
        variant="draft"
        status="composing"
        to="Eastbay Stores · receiving"
        subject="LD-70412 — revised delivery date"
        lines={[
          'Hello,',
          'Load LD-70412 against SO-4471 is now re-dated: the supplier moved the ready date on PO-4471 by ten days.',
          'It stays on the same carrier at the same rate. We will confirm the delivery appointment as soon as the load is moving.',
          'Logistics, Navanta',
        ]}
      />,
    ],
  },
}

/* ── Mercer · buying seat (chat-prompts.ts:167-186, PO-4471 thread in action-center.ts) ── */
const MERCER: DemoSeat = {
  agent: 'mercer',
  agentName: 'Mercer',
  company: 'Navanta Supply Chain',
  userName: 'Marcus',
  role: 'Buyer / Commodity Manager',
  intro: '3 purchase orders need a decision. Ask me:',
  explain: 'Open purchase orders: 3 need a decision, all lead-time moves. PO-4471 is the biggest, at $286K.',
  prompts: [
    { label: 'Chase a supplier', icon: PhoneCall },
    { label: 'Lead time impact', icon: Gauge },
    { label: 'Draft an update', icon: Note },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ],
  answers: {
    'Chase a supplier': [
      <AgentCallCard
        key="call"
        with="Kenny Cheung · Hoi Fung Housewares"
        number="+86 769 5550 129"
        when="Yesterday 15:20"
        duration="4 min"
        outcome="Three-month window confirmed verbally"
        defaultOpen
        turns={[
          { speaker: 'Mercer', text: 'Calling about PO-4471. You have moved the lead time to 42 days — is that firm for the full three months?' },
          { speaker: 'Kenny Cheung', text: 'It is. The line is committed through the quarter, so 42 is what we can hold to.' },
          { speaker: 'Mercer', text: 'Is there anything that pulls part of it back? We would rather price a known delay than absorb a moving one.' },
          { speaker: 'Kenny Cheung', text: 'Not without a volume increase. Plan against the revised date and we will not miss it.' },
          { speaker: 'Mercer', text: 'Understood. I will put 42 days on the record and flag the affected orders.' },
        ]}
      />,
    ],
    'Lead time impact': [
      <AgentArtifactCard
        key="lt"
        artifact={{
          kind: 'doc',
          kicker: 'Lead time impact',
          title: 'What the +10 days actually costs, downstream of you.',
          fields: [
            { label: 'Planning', value: 'Six SKUs fall short of cover — safety stock has to rise on all of them' },
            { label: 'Service', value: 'Four account orders move, two of them against booked crews' },
            { label: 'Money', value: 'No unit-cost change; the cost is the re-promise and the expedites it triggers' },
          ],
          body: [],
        }}
      />,
      PO_4471,
    ],
    'Draft an update': [
      <AgentMessageCard
        key="msg"
        variant="draft"
        status="composing"
        to="Kenny Cheung · Hoi Fung Housewares"
        address="k.cheung@hoifunghousewares.com"
        subject="Re: PO-4471 — is the ten days firm for the full three months?"
        lines={[
          'Before we plan against it: is the ten days firm for the whole three months, and what would it take to pull any of it back?',
          'We would rather price a known delay than absorb a moving one.',
        ]}
      />,
    ],
    'Recent activity': [md('Mercer', RECENT)],
    'Open purchase orders': [PO_4471],
  },
}

/* ── Christy · service seat (SO-4471 options in frames.ts, claim on SO-4529 in service.ts:660-696) ── */
const CHRISTY: DemoSeat = {
  agent: 'christy',
  agentName: 'Christy',
  company: 'Navanta Supply Chain',
  userName: 'Daniela',
  role: 'Customer Service Rep',
  intro: '5 lines need you. Ask me:',
  explain: 'Open purchase orders: PO-4471 is ten days late, which moves SO-4471 for Eastbay Stores.',
  prompts: [
    { label: 'Draft an update', icon: Note },
    { label: 'Offer alternates', icon: Swap },
    { label: 'Open a claim', icon: Note },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ],
  answers: {
    'Draft an update': [
      <AgentMessageCard
        key="upd"
        variant="draft"
        status="composing"
        to="Eastbay Stores · buying"
        subject="SO-4471 — revised date and two options"
        lines={[
          'Hello,',
          'Our supplier has moved the ready date on your order SO-4471 by ten days.',
          'We are holding your set date for 48 hours while you choose.',
          'Customer service, Navanta',
        ]}
        options={[
          { label: 'Ship a partial', detail: 'Hold the set date on what is in stock' },
          { label: 'Ship complete', detail: 'Move the set two weeks and ship it all together' },
        ]}
      />,
    ],
    'Offer alternates': [
      md('Christy', 'Two options on SO-4471 for Eastbay Stores, with a 48-hour soft hold running against their set date.\n\n- **Hold the set date on a partial**: Ship what is in stock now; the rest follows on the revised date\n- **Move the set two weeks**: Ship complete, one delivery, nothing to reschedule'),
    ],
    'Open a claim': [
      <AgentClaimFlow
        key="review"
        step="review"
        agentName="Christy"
        assessment="48 of 6,290 units at $14.00 a unit comes to $672."
        rows={[
          { label: 'Claim type', value: 'Damage in transit' },
          { label: 'Against', value: 'SO-4529 · GR-4529-02' },
          { label: 'Account', value: 'Redwood Coast Mercantile' },
          { label: 'Units', value: '48 of 6,290' },
          { label: 'Credit', value: '$672' },
          { label: 'Evidence', value: '4 files' },
        ]}
        submitLabel="Submit · $672"
      />,
    ],
    'Recent activity': [md('Christy', RECENT)],
  },
}

/* ── Atlas · executive seat (chat-prompts.ts:122-160, frame FR-4471-057-00 in frames.ts) ── */
const ATLAS: DemoSeat = {
  agent: 'atlas',
  agentName: 'Atlas',
  company: 'Navanta Supply Chain',
  userName: 'Dana',
  role: 'VP, Supply Chain',
  intro: 'Your book this morning. Ask me:',
  explain: 'Open purchase orders: 3 need a decision, all lead-time moves.',
  prompts: [
    { label: "Today's brief", icon: Compass },
    { label: 'Biggest exposure', icon: CurrencyDollar },
    { label: 'Where to start', icon: Target },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ],
  answers: {
    "Today's brief": [
      <AgentRunCard
        key="brief"
        agentName="Atlas"
        intro="On it. FR-4471-057-00 · Vendor delay email."
        steps={[
          { label: 'Read the frame', text: 'Hoi Fung flagged a ten-day lead-time delay on PO-4471', source: 'SAP ECC · vendor email' },
          { label: 'Followed the reference chain', text: 'PO-4471 · SO-4471 · LD-70412 · PO-4515', source: 'Galt RDC' },
        ]}
        stages={[
          { at: '11 Aug 02:14', actor: 'Iris', actorKind: 'agent', what: 'Nightly cover run complete', detail: 'Cover on the Homestead serveware colourway falls under the buffer in nine days', ref: 'PO-4471' },
          { at: '11 Aug 09:20', actor: 'Marcus', actorKind: 'person', what: 'Buyer accepted the lead-time change', detail: '+10 days committed for three months · promise dates revised · reason captured', ref: 'PO-4471' },
          { at: '11 Aug 12:15', actor: 'Priya', actorKind: 'person', what: 'Planner approved the safety-stock change', detail: 'The only blocking decision on this frame', ref: 'PO-4471' },
          { at: '12 Aug 14:20', actor: 'Christy', actorKind: 'agent', what: 'Account notified — two options on SO-4471', detail: 'Hold the set date on a partial, or move the set two weeks and ship complete', ref: 'SO-4471' },
          { at: '13 Aug 09:30', actor: 'Tova', actorKind: 'agent', what: 'Load re-dated on the same carrier', detail: 'LD-70412 moves with the revised ready date · no rate change', ref: 'LD-70412' },
          { at: '13 Aug 16:05', actor: 'Mercer', actorKind: 'agent', what: 'Second-source quote recommended — held for the buyer', detail: 'Mekong Apparel quoted four days better on the same spec · still open', ref: 'PO-4515' },
        ]}
        outcome={{
          title: 'Atlas — FR-4471-057-00 · Active',
          state: 'open',
          lines: ['Hoi Fung flagged a ten-day lead-time delay on PO-4471', 'Mekong Apparel quoted four days better on the same spec · still open'],
          tiles: [
            { label: 'Stages', value: '9' },
            { label: 'Desks', value: '4' },
            { label: 'Open', value: '1', tone: 'behind' },
          ],
        }}
      />,
    ],
    'Biggest exposure': [
      md('Atlas', 'PO-4463 is the biggest single exposure open, and it is capped for three months.\n\n- **Next**: PO-4471 — $286K, 24000 units of the Chunky Knit Throw Blanket, revised to 22 Aug\n- **Already handled**: Customers on PO-4471 have been told, so it needs a signature, not a conversation'),
      PO_4471,
    ],
    'Where to start': [
      <AgentArtifactCard
        key="start"
        artifact={{
          kind: 'doc',
          kicker: 'Where to start',
          title: 'In order, and why.',
          fields: [
            { label: '1', value: 'PO-4463 — capped for three months, and the biggest single exposure open' },
            { label: '2', value: 'PO-4471 — customers already told, so this is a signature not a conversation' },
            { label: '3', value: 'OPP-101 — the tier was quoted and never taken up; it costs a week of your time' },
          ],
          body: [],
        }}
      />,
    ],
    'Recent activity': [md('Atlas', RECENT)],
  },
}

/* ── Sawyer · Baladna Plant 3 (SC src/app/baladna: clashes.ts, home/_sawyer.ts) ── */
const SAWYER: DemoSeat = {
  agent: 'sawyer',
  agentName: 'Sawyer',
  company: 'Baladna · Plant 3',
  userName: 'Fresh planner',
  role: 'Category planner · Fresh',
  intro: 'The plant overnight and today. Ask me:',
  explain: 'Overnight: UHT-2 intermediate CIP ran 25 min over. The next UHT batch moved 25 min, no fill run affected.',
  prompts: [
    { label: 'Overnight events', icon: ClockCounterClockwise },
    { label: 'CIP clashes', icon: Warning },
  ],
  answers: {
    'Overnight events': [
      <AgentMessageBubble key="night" role="agent" agentName="Sawyer">
        <AgentMarkdown
          size={14}
          text={
            'SCADA reported it at 01:50: UHT-2 intermediate CIP ran 25 min over its standard. Sawyer moved the next UHT batch 25 min later inside the night guardrails. No fill run affected.\n\nMy night guardrail lets me repair on my own only if no order goes late and nothing moves more than 30 min. This stayed inside it, so I didn’t wake anyone.'
          }
        />
        <AgentCitationChips variant="lines" citations={[{ ref: 'src', summary: 'Source: SCADA 01:50, the night guardrail in Settings' }]} />
      </AgentMessageBubble>,
    ],
    'CIP clashes': [
      <AgentFormCard
        key="cip"
        variant="override-option"
        options={[
          { key: 'uht', title: 'UHT first, fresh CIP moves' },
          { key: 'fresh', title: 'Fresh first, UHT CIP waits' },
          { key: 'reroute', title: 'Use another CIP line' },
        ]}
        confidence={88}
        why="The UHT CIP has already waited 2 times in 48 h — the limit is 2, so UHT takes this slot."
        reasons={['Keeps loading on time', 'Fewer changeovers', 'Floor asked for it', 'Bulk or material constraint', 'Other']}
        source="Both plans, the priority rules in Settings"
      />,
    ],
  },
}

/** Switcher order: Iris first, then Tova, Mercer, Christy, Atlas, Sawyer. */
export const DEMO_SEATS: DemoSeat[] = [IRIS, TOVA, MERCER, CHRISTY, ATLAS, SAWYER]
export const seatFor = (agent: string | null | undefined) => DEMO_SEATS.find((s) => s.agent === agent) ?? ATLAS

const words = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) ?? []
const STOP = new Set(['the', 'a', 'an', 'is', 'are', 'what', 'where', 'how', 'to', 'of', 'on', 'me', 'my', 'i', 'and', 'for', 'in', 'it', 'do', 'can', 'you', 'show', 'tell'])

/** The seat's answer to a question: an exact prompt, else the prompt sharing the most words, else the seat's first prompt. */
export function answerFor(seat: DemoSeat, q: string): ReactNode[] {
  if (seat.answers[q]) return seat.answers[q]
  const qw = new Set(words(q).filter((w) => !STOP.has(w)))
  let best = Object.keys(seat.answers)[0]
  let score = 0
  for (const label of Object.keys(seat.answers)) {
    const s = words(label).filter((w) => qw.has(w) || [...qw].some((x) => x.length > 3 && w.startsWith(x.slice(0, 4)))).length
    if (s > score) {
      score = s
      best = label
    }
  }
  return seat.answers[best]
}

/** A live conversation on a seat: the question, a short think, then the seat's real answer as cards. */
export function useSeatChat(seat: DemoSeat) {
  const [messages, setMessages] = useState<AgentChatMessage[]>([])
  const [thinking, setThinking] = useState(false)
  const n = useRef(0)
  const ask = (q: string) => {
    const id = n.current++
    setMessages((m) => [...m, { id: `u${id}`, kind: 'user', text: q }])
    setThinking(true)
    setTimeout(() => {
      setThinking(false)
      setMessages((m) => [...m, ...answerFor(seat, q).map((node, k) => ({ id: `a${id}-${k}`, kind: 'card' as const, node }))])
    }, 700)
  }
  return { messages, thinking, ask, reset: () => setMessages([]) }
}
