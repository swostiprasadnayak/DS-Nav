import { ArrowBendUpRight, ClockCounterClockwise, Compass, CurrencyDollar, MapPinLine, Note, Target, Truck } from '@phosphor-icons/react'
import type { AgentChatMessage, ChatPrompt, ChatThreadInfo } from '@navanta-ai/design-system'

/* Sample data copied from the supply-chain portal (demo @ ff3f33c): src/companies/navanta/data/chat-prompts.ts and
   src/types/persona.ts. Assets are served from docs/public (Storybook staticDirs). */

export const ASSETS = { mascotBase: '/mascot', atlasLogo: '/brand/agents/atlas.png', tovaLogo: '/brand/agents/tova.png' }

/** Tova, the logistics agent, on Terrence's seat (Logistics). */
export const TOVA = {
  agentName: 'Tova',
  userName: 'Terrence',
  contextLine: '6 loads need you. Ask me:',
  suggestions: [
    { label: 'Reconcile ETAs', icon: MapPinLine },
    { label: 'Dedicated vs bought', icon: Truck },
    { label: 'Recovery options', icon: ArrowBendUpRight },
    { label: 'Warn the customer', icon: Note },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

/** Atlas, the executive agent, on Dana's seat (Executive dashboard). */
export const ATLAS = {
  agentName: 'Atlas',
  userName: 'Dana',
  contextLine: 'Your book this morning. Ask me:',
  suggestions: [
    { label: "Today's brief", icon: Compass },
    { label: 'Biggest exposure', icon: CurrencyDollar },
    { label: 'Where to start', icon: Target },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

export const TOVA_CONVERSATION: AgentChatMessage[] = [
  { id: 1, kind: 'user', text: 'Reconcile ETAs' },
  { id: 2, kind: 'agent', text: 'Three systems answer at three different levels, which is why they disagree. The DC appointment book is shipment level, the carrier milestone is trailer level, telematics is tractor level. Pick the level that matches the question, then say so on the call.' },
]

export const THREADS: ChatThreadInfo[] = [
  { id: 11, title: 'Dedicated vs bought', at: Date.now() - 1000 * 60 * 42, path: '/logistics', pageLabel: 'Logistics' },
  { id: 12, title: 'Warn the customer', at: Date.now() - 1000 * 60 * 60 * 26, path: '/logistics', pageLabel: 'Logistics' },
]

const RECENT =
  'Everything I have done on this seat in the last two days. Today 09:12: swept the book overnight and re-scored every open line. Today 07:40: chased two counterparties that had gone quiet. Yesterday 16:20: re-planned around an inbound slip and told the affected customers. Yesterday 11:05: adjudicated a claim from the order and the delivery receipt.'

/** The portal's written answer to each sample prompt (SC chat-prompts.ts for the logistics and executive seats; the
 *  executive brief and exposure restate frame FR-4471-057-00, frames.ts:271-410). */
const ANSWERS: Record<string, string> = {
  'Reconcile ETAs': (TOVA_CONVERSATION[1] as { text: string }).text,
  'Dedicated vs bought':
    'Own truck against purchased, on real cost rather than habit: driver hours, fuel and the backhaul it gives up, against the lane rate plus detention and accessorials that surface at audit. The fleet wins where a backhaul exists; hired wins on a one-way spike.',
  'Recovery options':
    'When a load is going wrong: re-route costs miles and keeps the date; splitting the load gets the booked portion there and leaves a second delivery to schedule; warning early is free, and the only option that stops the customer finding out from the driver.',
  'Warn the customer':
    'LD-70412 moves with the revised ready date on the same carrier, with no rate change. I have drafted the note to Eastbay Stores: the supplier moved the ready date on PO-4471 by ten days, and we will confirm the appointment once the load is moving.',
  "Today's brief":
    'Hoi Fung flagged a ten-day lead-time delay on PO-4471. The buyer accepted it for three months, the planner approved the safety-stock change, Eastbay Stores has two options on SO-4471, and LD-70412 is re-dated on the same carrier. One thing is open: Mekong Apparel quoted four days better on PO-4515.',
  'Biggest exposure':
    'PO-4463 is the biggest single exposure open, and it is capped for three months. Next is PO-4471: $286K, 24000 units of the Chunky Knit Throw Blanket, revised to 22 Aug.',
  'Where to start':
    'In order, and why. 1: PO-4463, capped for three months and the biggest single exposure open. 2: PO-4471, customers already told, so this is a signature not a conversation. 3: OPP-101, the tier was quoted and never taken up; it costs a week of your time.',
  'Recent activity': RECENT,
}

/** The written answer for a sample prompt; a typed question gets the closest prompt's answer. */
export const sampleAnswer = (q: string) => {
  if (ANSWERS[q]) return ANSWERS[q]
  const ql = q.toLowerCase()
  const hit = Object.keys(ANSWERS).find((k) => k.toLowerCase().split(' ').some((w) => w.length > 3 && ql.includes(w)))
  return ANSWERS[hit ?? "Today's brief"]
}
