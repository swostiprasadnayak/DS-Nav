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

/** A stand-in answer for the stories (the portal answered from its own data). */
export const sampleAnswer = (q: string) =>
  q === 'Reconcile ETAs' ? (TOVA_CONVERSATION[1] as { text: string }).text : `Here is what I found on "${q}".`
