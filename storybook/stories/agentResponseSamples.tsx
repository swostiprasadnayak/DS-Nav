/* Real portal text for the AI chat response stories. Every string is quoted from the portal named above it; where a
   portal builds a string from a template, the template is resolved from the row it names (file and line given), never
   from invented figures. Paths:
     SC  = Navanta-AI/navanta-supply-chain @ ff3f33c (src/…)
     AP  = allison-procurement/frontend (src/…)
     WB  = wbservices-portal (src/…)
     BAL = baladna-portal (src/v2/…)
     SHAW = Supply chain - Shaw (src/…) */

import {
  CalendarX,
  ChartLine,
  ClockCounterClockwise,
  Compass,
  CurrencyDollar,
  Gauge,
  Medal,
  Note,
  PhoneCall,
  Receipt,
  Storefront,
  Swap,
  Target,
  Truck,
  Warning,
} from '@phosphor-icons/react'
import type {
  AgentArtifact,
  AgentCallTurn,
  AgentCitation,
  AgentClaimType,
  AgentFactCardProps,
  AgentPoStateCardProps,
  AgentRunCardProps,
  AgentSummaryItem,
  AgentThreadEntry,
  AgentWaterfallStep,
  ChatPrompt,
} from '@navanta-ai/design-system'

export const LOGO = {
  atlas: '/brand/agents/atlas.png',
  mercer: '/brand/agents/mercer.png',
  iris: '/brand/agents/iris.png',
  christy: '/brand/agents/christy.png',
  tova: '/brand/agents/tova.png',
  sawyer: '/brand/agents/sawyer.png',
}

/* ── Atlas · executive seat ─────────────────────────────────────────────── */

/** SC src/companies/navanta/data/chat-prompts.ts:122 (the executive seat's intro and prompts). */
export const ATLAS_SEAT = {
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

/** SC chat-prompts.ts:151-160 — the "Where to start" chip answer (note + rows), rendered as a doc artifact. */
export const ATLAS_WHERE_TO_START: AgentArtifact = {
  kind: 'doc',
  kicker: 'Where to start',
  title: 'In order, and why.',
  fields: [
    { label: '1', value: 'PO-4463 — capped for three months, and the biggest single exposure open' },
    { label: '2', value: 'PO-4471 — customers already told, so this is a signature not a conversation' },
    { label: '3', value: 'OPP-101 — the tier was quoted and never taken up; it costs a week of your time' },
  ],
  body: [],
}

/** SC src/companies/navanta/data/frames.ts:271-410 — frame FR-4471-057-00, the route the PO-4471 delay ran (AtlasRun's
 *  stage timeline). The outcome restates the frame's own fields (what, state, refs). */
export const ATLAS_RUN: AgentRunCardProps = {
  agentName: 'Atlas',
  intro: 'On it. FR-4471-057-00 · Vendor delay email.',
  steps: [
    { label: 'Read the frame', text: 'Hoi Fung flagged a ten-day lead-time delay on PO-4471', source: 'SAP ECC · vendor email' },
    { label: 'Followed the reference chain', text: 'PO-4471 · SO-4471 · LD-70412 · PO-4515', source: 'Galt RDC' },
  ],
  stages: [
    { at: '11 Aug 02:14', actor: 'Iris', actorKind: 'agent', what: 'Nightly cover run complete', detail: 'Cover on the Homestead serveware colourway falls under the buffer in nine days', ref: 'PO-4471' },
    { at: '11 Aug 08:40', actor: 'Mercer', actorKind: 'agent', what: 'Lead-time update recommended — held for the buyer', detail: "42 days against the quoted 32 · the change is the vendor's own, on the record", ref: 'PO-4471' },
    { at: '11 Aug 09:20', actor: 'Marcus', actorKind: 'person', what: 'Buyer accepted the lead-time change', detail: '+10 days committed for three months · promise dates revised · reason captured', ref: 'PO-4471' },
    { at: '11 Aug 11:38', actor: 'Iris', actorKind: 'agent', what: 'Safety-stock change proposed — held for the planner', detail: 'The buffer is a lead time expressed as units, so a longer lead time is a bigger buffer', ref: 'PO-4471' },
    { at: '11 Aug 12:15', actor: 'Priya', actorKind: 'person', what: 'Planner approved the safety-stock change', detail: 'The only blocking decision on this frame', ref: 'PO-4471' },
    { at: '12 Aug 14:20', actor: 'Christy', actorKind: 'agent', what: 'Account notified — two options on SO-4471', detail: 'Hold the set date on a partial, or move the set two weeks and ship complete', ref: 'SO-4471' },
    { at: '12 Aug 14:32', actor: 'Daniela', actorKind: 'person', what: 'Both options put to Eastbay Stores', detail: '48-hour soft hold running against their set date', ref: 'SO-4471' },
    { at: '13 Aug 09:30', actor: 'Tova', actorKind: 'agent', what: 'Load re-dated on the same carrier', detail: 'LD-70412 moves with the revised ready date · no rate change', ref: 'LD-70412' },
    { at: '13 Aug 16:05', actor: 'Mercer', actorKind: 'agent', what: 'Second-source quote recommended — held for the buyer', detail: 'Mekong Apparel quoted four days better on the same spec · still open', ref: 'PO-4515' },
  ],
  outcome: {
    title: 'Atlas — FR-4471-057-00 · Active',
    state: 'open',
    lines: ['Hoi Fung flagged a ten-day lead-time delay on PO-4471', 'Mekong Apparel quoted four days better on the same spec · still open'],
    tiles: [
      { label: 'Stages', value: '9' },
      { label: 'Desks', value: '4' },
      { label: 'Open', value: '1', tone: 'behind' },
    ],
  },
  prompts: ["Today's brief", 'Biggest exposure'],
}

/* ── Mercer · buying seat (SC) + Ask Mercer (Allison) ───────────────────── */

/** SC chat-prompts.ts:167-186 (buying action centre). "3" = buyerQueue(): the three PO rows in state "decide",
 *  action-center.ts:1312-1350. */
export const MERCER_SEAT = {
  agentName: 'Mercer',
  userName: 'Marcus',
  contextLine: '3 purchase orders need a decision. Ask me:',
  suggestions: [
    { label: 'Chase a supplier', icon: PhoneCall },
    { label: 'Lead time impact', icon: Gauge },
    { label: 'Draft an update', icon: Note },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

/** SC chat-prompts.ts:171-182 — the "Lead time impact" chip answer. */
export const MERCER_LEAD_TIME_IMPACT: AgentArtifact = {
  kind: 'doc',
  kicker: 'Lead time impact',
  title: 'What the +10 days actually costs, downstream of you.',
  fields: [
    { label: 'Planning', value: 'Six SKUs fall short of cover — safety stock has to rise on all of them' },
    { label: 'Service', value: 'Four account orders move, two of them against booked crews' },
    { label: 'Money', value: 'No unit-cost change; the cost is the re-promise and the expedites it triggers' },
  ],
  body: [],
}

/** SC po-state.ts poStateFor() on row b1 (action-center.ts:1312): PO-4471, Hoi Fung, contact Kenny Cheung
 *  (action-center.ts:2412). value = formatUsd(286400). */
export const MERCER_PO: AgentPoStateCardProps = {
  recordRef: 'PO-4471',
  status: 'Date moved',
  stages: [
    { label: 'Raised', state: 'done' },
    { label: 'Acknowledged', state: 'active' },
    { label: 'Shipped', state: 'pending' },
    { label: 'Received at DC', state: 'pending' },
  ],
  by: 'Hoi Fung Housewares',
  byRef: 'Kenny Cheung',
  alert: 'Geopolitical lead-time increase — the plant has moved the date, and it holds for three months',
  etaLabel: 'Revised',
  eta: '22 Aug',
  etaLate: true,
  value: '$286K',
  contents: '24000 units · Chunky Knit Throw Blanket',
  href: '#po-4471',
}

/** SC action-center.ts threadFor() (:2704-2780), cause "supply", row b1; agent Mercer; askedLeadFor = 42 days
 *  (frames.ts:302 "42 days against the quoted 32"). */
const KENNY = 'k.cheung@hoifunghousewares.com'
export const MERCER_CALL_TURNS: AgentCallTurn[] = [
  { speaker: 'Mercer', text: 'Calling about PO-4471. You have moved the lead time to 42 days — is that firm for the full three months?' },
  { speaker: 'Kenny Cheung', text: 'It is. The line is committed through the quarter, so 42 is what we can hold to.' },
  { speaker: 'Mercer', text: 'Is there anything that pulls part of it back? We would rather price a known delay than absorb a moving one.' },
  { speaker: 'Kenny Cheung', text: 'Not without a volume increase. Plan against the revised date and we will not miss it.' },
  { speaker: 'Mercer', text: 'Understood. I will put 42 days on the record and flag the affected orders.' },
]
export const MERCER_THREAD: AgentThreadEntry[] = [
  { id: 'm1', kind: 'email', outbound: true, from: 'sourcing@navanta.com', to: KENNY, when: '5 days ago', subject: 'PO-4471 — acknowledgement requested', body: 'Please acknowledge PO-4471 (24000 units) against the committed date and confirm the ship week.' },
  { id: 'm2', kind: 'email', outbound: false, from: KENNY, to: 'sourcing@navanta.com', when: '3 days ago', subject: 'Re: PO-4471 — lead time revision', body: 'Regrettably our lead time has moved out by ten days with immediate effect, and we expect that to hold for the next three months. PO-4471 is affected along with all open orders.', citedAs: 'Lead time · +10 days for three months' },
  { id: 'm3', kind: 'email', outbound: true, from: 'mercer@navanta.com', to: 'service@navanta.com', when: '2 days ago', subject: 'PO-4471 — customers notified of the revised date', body: 'Affected customers have been told the new date. Three orders re-promised. Nothing is written to the supplier record until the buyer confirms the figure.', citedAs: 'Customers informed' },
  { id: 'm4', kind: 'email', outbound: true, from: 'sourcing@navanta.com', to: KENNY, when: 'Yesterday', subject: 'Re: PO-4471 — is the ten days firm for the full three months?', body: 'Before we plan against it: is the ten days firm for the whole three months, and what would it take to pull any of it back? We would rather price a known delay than absorb a moving one.' },
  { id: 'm5', kind: 'call', outbound: true, from: 'Mercer (automated)', to: 'Kenny Cheung · +86 769 5550 129', when: 'Yesterday 15:20', subject: 'Called to confirm the 10-day window', body: 'Kenny Cheung confirmed the 10 days holds for the full three months and would not commit to pulling any back without a volume increase. Said to plan against the revised date.', outcome: 'Answered', durationMin: 4, automated: true, turns: MERCER_CALL_TURNS, citedAs: 'Three-month window confirmed verbally' },
]

/** SC src/components/chat/OverridePanel.tsx:16 */
export const LEAD_TIME_REASONS = [
  'Supplier gave a firmer date than quoted',
  'Negotiated a shorter lead time',
  'Adding buffer for a known risk',
  'Past performance differs from the quote',
  'Customer commitment cannot move',
  'Other',
] as const

/** Allison AP src/components/mercer/AskMercerPanel.tsx:41-48 — suggested prompts (qualify page). */
export const MERCER_ALLISON_PROMPTS = ['Explain this opportunity', 'Why this lever?', "Who's the incumbent?", 'Draft outreach', 'Draft RFP scaffold']

/* Ask Mercer's answers come from the copilot backend (AP src/app/api/copilot/route.ts); the portal has no static answer.
   This markdown answer is assembled only from the supply-chain buying seat's literal "Explain a play" rows
   (SC chat-prompts.ts:193-203) so the renderer, the citation chips and the draft badge show real text. */
export const MERCER_MARKDOWN = `## Hardgoods consolidation

**What.** Three suppliers carry the whole book; the tail styles hold $9.9M across sub-scale lines.

**Why now.** Hoi Fung Housewares and Thanh Long Textiles both published volume tiers this year that we never took up.

| Read | Source |
|---|---|
| −4.1% from 6,000 units | Ariba quote 2025-0418 |
| Capacity | June capacity survey |

- **Risk:** Brightwater Co-Pack holds the recipe spec on two styles — requalification is six weeks
- Run it first: $2.4M over ten weeks, and the paper exists`

export const MERCER_CITATIONS: AgentCitation[] = [
  { ref: 'C1', table: 'opp.evidence_factor', summary: 'Ariba quote 2025-0418 at −4.1% from 6,000 units' },
  { ref: 'C2', table: 'opp.evidence_factor', summary: 'June capacity survey' },
  { ref: 'C3', table: 'vendor.spec_holder', summary: 'Brightwater Co-Pack holds the recipe spec on two styles' },
]

/* ── Iris · planning (W&B services + SC frame) ──────────────────────────── */

/** WB src/app/(portal)/planning/page.tsx:958-990 with AgentSidePanel defaults. Counts are computed live in the portal;
 *  17 is EXCEPTIONS.length per WB src/data/iris-data.ts:1297, and the Critical / High split and the SKU count are left
 *  out rather than guessed. */
export const IRIS_SUMMARY: { subheading: string; items: AgentSummaryItem[] } = {
  subheading: 'Reviewed overnight · Jun 12, 2026',
  items: [
    { count: '17', label: 'Exceptions need you' },
    { count: '00', label: 'Rejected & Returned', sublabel: 'None returned' },
  ],
}

export const IRIS_SEAT = {
  agentName: 'Iris',
  userName: 'Priya',
  suggestions: [
    { label: 'Exceptions need you', icon: Warning },
    { label: 'Add a column', icon: ChartLine },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

/** SC frames.ts:281-333 — Iris's two stages on FR-4471-057-00. */
export const IRIS_RUN: AgentRunCardProps = {
  agentName: 'Iris',
  intro: 'On it. PO-4471 · the Homestead serveware colourway.',
  steps: [
    { label: 'Nightly cover run complete', text: 'Cover on the Homestead serveware colourway falls under the buffer in nine days', source: 'Iris 4.2 · 11 Aug 02:14' },
    { label: 'Safety-stock change proposed — held for the planner', text: 'The buffer is a lead time expressed as units, so a longer lead time is a bigger buffer', source: 'Iris 4.2 · 11 Aug 11:38' },
  ],
  outcome: {
    title: 'Iris — safety-stock change held for you',
    state: 'open',
    lines: ['The only blocking decision on this frame'],
  },
}

/** SC irisBuild.ts FIG_WORDS (on hand, on order, forecast) as the page's figures; ChatPanel build-form copy. */
export const IRIS_BUILD_FIGURES = [
  { value: 'fc', label: 'Forecast' },
  { value: 'oh', label: 'On hand' },
  { value: 'oo', label: 'On order' },
]

/* ── Christy · Shaw customer service ────────────────────────────────────── */

export const CHRISTY_SEAT = {
  agentName: 'Christy',
  userName: 'Daniela',
  contextLine: 'Your accounts this morning. Ask me:',
  suggestions: [
    { label: 'Account health', icon: Storefront },
    { label: 'Draft an update', icon: Note },
    { label: 'Offer alternates', icon: Swap },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

/** SHAW src/components/chat/christy/CsrCards.tsx HealthCard for "Lowcountry Floor Co." — SHAW data/service.ts:1450
 *  (79% on time, 3.3 claims / 100, Bronze, Net 15), data/csr-scenario.ts:381 (Jun 83 · Jul 80 · Aug 76), the open
 *  order SO-4418 (service.ts:712, promised 30 Aug, now 11 Sep, $44,600 → usdK = $45K), dealer-health.ts drivers. */
export const CHRISTY_HEALTH: AgentFactCardProps = {
  kicker: 'Customer health',
  title: 'Lowcountry Floor',
  icon: Storefront,
  accent: 'danger',
  status: { label: 'At risk', tone: 'danger' },
  facts: [
    { label: 'On-time · 12 mo', value: '79%', tone: 'danger' },
    { label: 'Claims / 100', value: '3.3' },
    { label: 'Exposure', value: '$45K', tone: 'danger' },
  ],
  trend: { label: 'Monthly on-time', demoLabel: 'Demo history', points: [{ label: 'Jun', value: 83 }, { label: 'Jul', value: 80 }, { label: 'Aug', value: 76 }] },
  checklist: {
    label: "What's driving it",
    items: [
      { state: 'warn', text: 'SO-4418 slipped' },
      { state: 'warn', text: '79% on time' },
      { state: 'warn', text: 'On-time fell 7 pts since Jun (demo history)' },
    ],
  },
  rows: [{ icon: CalendarX, tone: 'danger', label: '1 delayed order' }],
  tags: [
    { icon: Medal, label: 'Bronze' },
    { icon: Receipt, label: 'Net 15' },
  ],
}

/** SC companies/navanta/data/service.ts:944-967 — claim types. */
export const CLAIM_TYPES: AgentClaimType[] = [
  { value: 'transit', label: 'Damage in transit', description: 'Visible damage to cases, units or wrap, found at the tailgate' },
  { value: 'concealed', label: 'Concealed damage', description: 'Damage found after the case was opened, not visible at delivery' },
  { value: 'shortage', label: 'Shortage', description: 'Fewer cases or units received than the delivery receipt lists' },
  { value: 'wrong', label: 'Wrong item or lot', description: 'Received a different item, or a glaze or dye lot whose finish will not match the set' },
]

/** SC ClaimFlow ReviewCard on SO-4529 (service.ts:660-696): Redwood Coast Mercantile, 6,290 units of the Chunky Knit
 *  Throw Blanket at $14.00, 48 crushed, receipt GR-4529-02. The adjudication sentence is ReviewCard's template at full
 *  credit (48 × $14.00); the policy cap is not in the row, so it is left out. */
export const CHRISTY_CLAIM = {
  assessment: '48 of 6,290 units at $14.00 a unit comes to $672.',
  rows: [
    { label: 'Claim type', value: 'Damage in transit' },
    { label: 'Against', value: 'SO-4529 · GR-4529-02' },
    { label: 'Account', value: 'Redwood Coast Mercantile' },
    { label: 'Units', value: '48 of 6,290' },
    { label: 'Credit', value: '$672' },
    { label: 'Evidence', value: '4 files' },
  ],
  filed: { claimId: 'CLM-2041', title: 'Claim opened', message: 'Six cases crushed under the stretch wrap · 4 photos on file · CLM-2041 opened' },
}

/* ── Tova · logistics ───────────────────────────────────────────────────── */

/** SC chat-prompts.ts (logistics seat) via storybook agentSamples.ts TOVA. */
export const TOVA_SEAT = {
  agentName: 'Tova',
  userName: 'Terrence',
  contextLine: '6 loads need you. Ask me:',
  suggestions: [
    { label: 'Dedicated vs bought', icon: Truck },
    { label: 'Recent activity', icon: ClockCounterClockwise },
  ] satisfies ChatPrompt[],
}

/** SC logistics-flows.ts laneTaskFor() (:178-255) on lane WDL-ATL (logistics.ts:858): 781 mi, 34 loads, 2,890 units,
 *  fleet $2.18 vs bought $2.74, 88% fleet, 71% backhaul. gap $0.56; annual miles 781 × 34 × 12 = 318,648; prize
 *  round(0.56 × 318,648) = $178,443 → usd() "$178K". */
export const TOVA_RUN: AgentRunCardProps = {
  agentName: 'Tova',
  intro: 'On it. Galt RDC → Atlanta, GA.',
  steps: [
    { label: 'Read the lane', text: 'Galt RDC → Atlanta, GA · 781 miles. 34 loads and 2890 units this month, 88% of it on our own iron.', source: 'Lane book · WDL-ATL' },
    { label: 'Priced fleet against bought', text: 'Fleet all-in at $2.18 a mile including the empty return, against a $2.74 benchmark for bought capacity. We are cheaper by $0.56 and still running 12% bought.', source: 'Freight audit benchmark · fleet cost model' },
    { label: 'Sized the cost of habit', text: 'Carried across 318,648 annual miles, running the wrong one costs about $178K a year. Backhaul coverage is 71%.', source: 'Tova · lane model' },
  ],
  outcome: {
    title: 'WDL-ATL — worth about $178K a year',
    state: 'settled',
    lines: ['Fleet is the cheaper run on this lane and we are still buying most of it. Moving the volume is the whole prize.'],
    tiles: [
      { label: 'Fleet $/mi', value: '$2.18', tone: 'good' },
      { label: 'Bought $/mi', value: '$2.74', tone: 'behind' },
      { label: 'Cost of habit', value: '$178K/yr', tone: 'behind' },
    ],
  },
  prompts: ['Which units could cover this lane?', 'What is the backhaul gap worth?', 'How fast can we shift the volume?'],
}

export const TOVA_COMPARE: AgentArtifact = {
  kind: 'compare',
  title: 'Galt RDC → Atlanta, GA · per mile',
  aLabel: 'Bought',
  bLabel: 'Fleet',
  rows: [
    { label: 'Cost per mile, all-in', a: '$2.74', b: '$2.18', delta: '−$0.56', tone: 'good' },
    { label: 'Ran on fleet', a: '12%', b: '88%' },
    { label: 'Backhaul covered', a: '—', b: '71%', tone: 'good' },
  ],
}

/* ── Sawyer · Baladna plant planning (SC src/app/baladna) ───────────────── */

export const SAWYER_SEAT = {
  agentName: 'Sawyer',
  userName: 'Fresh planner',
  suggestions: [
    { label: 'Overnight events', icon: ClockCounterClockwise },
    { label: 'CIP clashes', icon: Warning },
  ] satisfies ChatPrompt[],
}

/** SC baladna/lib/clashes.ts:40-44 (options), :70-85 (why, confidence for "uht": 88, cfg.uhtPush = 2 from
 *  engine.ts:218), baladna/lib/planner.ts:17 (reasons), home/_decisions.ts:658 (source). */
export const SAWYER_OVERRIDE = {
  options: [
    { key: 'uht', title: 'UHT first, fresh CIP moves' },
    { key: 'fresh', title: 'Fresh first, UHT CIP waits' },
    { key: 'reroute', title: 'Use another CIP line' },
  ],
  confidence: 88,
  why: 'The UHT CIP has already waited 2 times in 48 h — the limit is 2, so UHT takes this slot.',
  reasons: ['Keeps loading on time', 'Fewer changeovers', 'Floor asked for it', 'Bulk or material constraint', 'Other'],
  source: 'Both plans, the priority rules in Settings',
}

/** SC home/_sawyer.ts askWhyNight() on the 01:50 event (baladna/lib/engine.ts:160), guardMin 30 (engine.ts:218). */
export const SAWYER_NIGHT = {
  ask: 'Why? UHT-2 intermediate CIP ran 25 min over its standard',
  answer:
    'SCADA reported it at 01:50: UHT-2 intermediate CIP ran 25 min over its standard. Sawyer moved the next UHT batch 25 min later inside the night guardrails. No fill run affected.\n\nMy night guardrail lets me repair on my own only if no order goes late and nothing moves more than 30 min. This stayed inside it, so I didn’t wake anyone.',
  source: 'SCADA 01:50, the night guardrail in Settings · example data',
}

/* ── Sterling · Baladna AP (per-card stories only: not one of the six) ──── */

/** BAL v2/lib/sterlingRecord.ts caseRecord() on C-24117 (BAL v2/data/ap.ts:247-283). Total = sum of invoice lines
 *  (24000 × 2.10 + 12400 × 4.35 + 36000 × 0.32 + 36000 × 0.19) = QAR 122,700; flow CASE_FLOW.po + Payment request, Paid. */
export const STERLING_RECORD: AgentPoStateCardProps = {
  variant: 'invoice',
  recordRef: 'CASE-24117',
  status: 'Review differences',
  statusTone: 'danger',
  stages: [
    { label: 'Received', state: 'done' },
    { label: 'Checked', state: 'done' },
    { label: '3-way match', state: 'action' },
    { label: 'Parked in SAP', state: 'pending' },
    { label: 'SAP approval', state: 'pending' },
    { label: 'Payment request', state: 'pending' },
    { label: 'Paid', state: 'pending' },
  ],
  by: 'Gulf Polymer Packaging W.L.L.',
  byRef: 'GPP/88412',
  alert: 'Line 2 is billed at QAR 4.35 a unit. The PO price is QAR 4.20.',
  amountLabel: 'Invoice total',
  value: 'QAR 122,700',
  contents: '4 lines · PO 4500128871',
  href: '#case-24117',
}

/** BAL SterlingChat answer() "held" branch on C-24117: steps, then the result card with the issue's why + sugg. */
export const STERLING_RUN: AgentRunCardProps = {
  agentName: 'Sterling',
  intro: 'On it. Gulf Polymer Packaging W.L.L. GPP/88412.',
  steps: [
    { label: 'Found the case', text: 'CASE-24117 · Gulf Polymer Packaging W.L.L.' },
    { label: 'Read the checks that held it', text: 'Line 2 is billed at QAR 4.35 a unit. The PO price is QAR 4.20.' },
  ],
  outcome: {
    title: 'Sterling — Why it is held',
    state: 'open',
    lines: [
      'The quantity matches the goods receipt, but the price does not. Paying as billed would cost QAR 1,860 more than the PO. Ask the buyer to confirm the price. The vendor sent a price notice (3.5% surcharge) with the invoice, but the PO has not been amended.',
    ],
    checks: [
      { state: 'pass', text: 'Quantity matches the goods receipt (12,400 units)' },
      { state: 'fail', text: 'Price: QAR 4.35 billed against QAR 4.20 on the PO' },
    ],
    links: [{ label: '06:14 · Held CASE-24117: line 2 unit price above PO', href: '#case-24117' }],
    source: 'Source: SAP · PO 4500128871 line 20 at QAR 4.20 · Invoice email attachment: price revision notice',
  },
  variant: 'outlined',
}

/** BAL ap.ts:262-282 — the line arithmetic as a worked sum (12,400 units on line 20). */
export const STERLING_WATERFALL: AgentWaterfallStep[] = [
  { label: 'PO value, line 20', sub: '12,400 × QAR 4.20', value: 'QAR 52,080', source: 'SAP · PO 4500128871' },
  { label: 'Price difference', sub: '12,400 × QAR 0.15 (3.5% surcharge notice)', value: 'QAR 1,860', delta: '+', source: 'Invoice email · price revision notice' },
  { label: 'Billed, line 2', sub: '12,400 × QAR 4.35', value: 'QAR 53,940', isFinal: true },
]

/** BAL ap.ts:277-282 — the drafted email to the buyer. */
export const STERLING_MAIL = {
  to: 'Procurement buyer for this PO',
  cc: "Buyer's manager; AP team",
  subject: 'Price on PO 4500128871 line 20: QAR 4.35 billed vs QAR 4.20',
  lines: [
    'Hello,',
    'Gulf Polymer Packaging has billed PO 4500128871 line 20 (1 L HDPE bottles, 12,400 units) at QAR 4.35 a unit. The PO price is QAR 4.20, a difference of QAR 1,860.',
    'Their price notice (3.5% surcharge) is attached. Should the PO be amended to QAR 4.35, or should we ask the vendor for a credit note?',
    'The invoice is on hold until we hear back.',
    'AP team, Baladna',
  ],
}

/** SC action-center.ts:2756-2757 — entry m4 of the PO-4471 thread, as the message Mercer sent. */
export const MESSAGE_SAMPLE = {
  to: 'Kenny Cheung · Hoi Fung Housewares',
  address: KENNY,
  subject: 'Re: PO-4471 — is the ten days firm for the full three months?',
  lines: [
    'Before we plan against it: is the ten days firm for the whole three months, and what would it take to pull any of it back?',
    'We would rather price a known delay than absorb a moving one.',
  ],
  when: 'Yesterday',
}

