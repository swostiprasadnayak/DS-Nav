import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  AgentAnswerNotice,
  AgentArtifactCard,
  AgentCallCard,
  AgentChatPanel,
  AgentChatProvider,
  AgentCitationChips,
  AgentClaimFlow,
  AgentEmailThread,
  AgentFactCard,
  AgentFollowUpChips,
  AgentFormCard,
  AgentMarkdown,
  AgentMessageBubble,
  AgentMessageCard,
  AgentPoStateCard,
  AgentRunCard,
  AgentSummaryCard,
  AgentWaterfallCard,
  type AgentChatMessage,
  type Mascot,
  AgentDraftWindow,
  AgentHandOff,
  ChatHistoryList,
} from '@navanta-ai/design-system'
import * as S from './agentResponseSamples'

/* The transcript cards the portals' agents answer with, each as a DS component, then one real conversation per agent
   inside AgentChatPanel. Sample text and its source files: ./agentResponseSamples.tsx. */

/** The 360px panel column a card lives in. */
function Column({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: 344, display: 'flex', flexDirection: 'column', gap: 12, padding: 12, background: 'var(--surface-base)', borderRadius: 16 }}>
      {children}
    </div>
  )
}

const meta = {
  title: 'Components/AI chat/AgentResponses',
  parameters: { layout: 'centered' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/* ── One story per card ─────────────────────────────────────────────────── */

export const MessageBubbles: Story = {
  name: 'AgentMessageBubble',
  render: () => (
    <Column>
      <AgentMessageBubble role="user" text="Where to start" />
      <AgentMessageBubble role="agent" agentName="Atlas" text="In order, and why." />
      <AgentMessageBubble role="user" variant="mercer" text="Draft outreach" />
      <AgentMessageBubble role="agent" agentName="Mercer" streaming text="Hoi Fung Housewares and Thanh Long Textiles both published volume tiers" />
      <AgentMessageBubble role="agent" agentName="Mercer" streaming />
    </Column>
  ),
}

export const Markdown: Story = {
  name: 'AgentMarkdown',
  render: () => (
    <Column>
      <AgentMarkdown text={S.MERCER_MARKDOWN} />
    </Column>
  ),
}

export const CitationChips: Story = {
  name: 'AgentCitationChips',
  render: () => (
    <Column>
      <AgentCitationChips citations={S.MERCER_CITATIONS} />
      <AgentCitationChips
        variant="lines"
        citations={[
          { ref: 's1', summary: 'Source: SAP open items (FBL1N) at 06:30' },
          { ref: 's2', summary: 'Source: SAP PO history, checked 06:30 · reminders after 2 working days', href: '#sap' },
        ]}
      />
    </Column>
  ),
}

export const FollowUpChips: Story = {
  name: 'AgentFollowUpChips',
  render: () => (
    <Column>
      <AgentFollowUpChips items={S.MERCER_ALLISON_PROMPTS} />
      <AgentFollowUpChips variant="links" items={[{ label: 'Open the lane book', href: '#lanes' }, { label: 'Open value realization', href: '#value' }]} />
    </Column>
  ),
}

export const AnswerNotices: Story = {
  name: 'AgentAnswerNotice',
  render: () => (
    <Column>
      <AgentAnswerNotice variant="draft" title="Outreach" />
      <AgentAnswerNotice variant="staged" notes={['Brightwater Co-Pack holds the recipe spec on two styles — requalification is six weeks']} />
      <AgentAnswerNotice variant="unverified" notes={['Figure $9.9M not found in the evidence tables']} />
    </Column>
  ),
}

export const RunCard: Story = {
  name: 'AgentRunCard',
  render: () => (
    <Column>
      <AgentRunCard {...S.TOVA_RUN} />
    </Column>
  ),
}

export const RunCardWorking: Story = {
  name: 'AgentRunCard (step running)',
  render: () => (
    <Column>
      <AgentRunCard {...S.TOVA_RUN} steps={S.TOVA_RUN.steps!.map((s, i) => (i === 2 ? { ...s, doing: 'Sizing the cost of habit' } : s))} working={2} />
    </Column>
  ),
}

export const RunCardStages: Story = {
  name: 'AgentRunCard (stage timeline, Atlas)',
  render: () => (
    <Column>
      <AgentRunCard {...S.ATLAS_RUN} />
    </Column>
  ),
}

export const RunCardSterling: Story = {
  name: 'AgentRunCard (result card, Sterling)',
  render: () => (
    <Column>
      <AgentRunCard {...S.STERLING_RUN} />
    </Column>
  ),
}

export const ClaimFlow: Story = {
  name: 'AgentClaimFlow',
  render: () => {
    const [picked, setPicked] = useState('transit')
    return (
      <Column>
        <AgentClaimFlow step="type" types={S.CLAIM_TYPES} picked={picked} onPick={setPicked} spent />
        <AgentClaimFlow step="review" agentName="Christy" assessment={S.CHRISTY_CLAIM.assessment} rows={S.CHRISTY_CLAIM.rows} submitLabel="Submit · $672" />
        <AgentClaimFlow step="filed" claimId={S.CHRISTY_CLAIM.filed.claimId} filedTitle={S.CHRISTY_CLAIM.filed.title} filedMessage={S.CHRISTY_CLAIM.filed.message} />
      </Column>
    )
  },
}

export const CallCard: Story = {
  name: 'AgentCallCard',
  render: () => (
    <Column>
      <AgentCallCard with="Kenny Cheung · Hoi Fung Housewares" number="+86 769 5550 129" when="Yesterday 15:20" duration="4 min" outcome="Answered" turns={S.MERCER_CALL_TURNS} defaultOpen speaking={1} />
      <AgentCallCard with="Kenny Cheung · Hoi Fung Housewares" number="+86 769 5550 129" status="live" canHangUp turns={S.MERCER_CALL_TURNS.slice(0, 2)} />
      <AgentCallCard with="Front desk" number="+1 (800) 555-0100" status="failed" outcome="No answer · voicemail left" turns={[]} />
    </Column>
  ),
}

export const WaterfallCard: Story = {
  name: 'AgentWaterfallCard',
  render: () => (
    <Column>
      <AgentWaterfallCard title="Line 20 · QAR" steps={S.STERLING_WATERFALL} view="calculation" />
      <AgentWaterfallCard title="Line 20 · QAR" steps={S.STERLING_WATERFALL} />
    </Column>
  ),
}

export const MessageCard: Story = {
  name: 'AgentMessageCard',
  render: () => (
    <Column>
      <AgentMessageCard {...S.MESSAGE_SAMPLE} />
      <AgentMessageCard {...S.MESSAGE_SAMPLE} status="composing" shown={1} />
      <AgentMessageCard variant="draft" {...S.STERLING_MAIL} onSend={() => {}} onDiscard={() => {}} />
    </Column>
  ),
}

export const EmailThread: Story = {
  name: 'AgentEmailThread',
  render: () => (
    <Column>
      <AgentEmailThread entries={S.MERCER_THREAD} />
    </Column>
  ),
}

export const PoStateCard: Story = {
  name: 'AgentPoStateCard',
  render: () => (
    <Column>
      <AgentPoStateCard {...S.MERCER_PO} />
      <AgentPoStateCard {...S.STERLING_RECORD} />
    </Column>
  ),
}

export const FormCards: Story = {
  name: 'AgentFormCard',
  render: () => (
    <Column>
      <AgentFormCard variant="override-value" agentName="Mercer" subject="lead time" unit="days" recommended={42} reasons={S.LEAD_TIME_REASONS} />
      <AgentFormCard variant="override-option" {...S.SAWYER_OVERRIDE} />
      <AgentFormCard variant="build" kind="column" figures={S.IRIS_BUILD_FIGURES} description="forecast minus on hand" readBack="I read: Forecast − On hand" />
      <AgentFormCard variant="build" kind="filter" figures={S.IRIS_BUILD_FIGURES} />
    </Column>
  ),
}

export const ArtifactCards: Story = {
  name: 'AgentArtifactCard',
  render: () => (
    <Column>
      <AgentArtifactCard artifact={S.MERCER_LEAD_TIME_IMPACT} />
      <AgentArtifactCard artifact={S.TOVA_COMPARE} />
      <AgentArtifactCard
        artifact={{
          kind: 'ranked',
          title: 'Run which first',
          columns: ['Play', 'Value', 'Weeks'],
          rows: [
            { cells: ['Hardgoods consolidation', '$2.4M', '10'], leader: true },
            { cells: ['Cai Mep FCL consolidation', '$820K', '8'] },
            { cells: ['Section 301 lane shift', '$1.25M', '16'] },
          ],
          footnote: 'A benchmark-only play is a hypothesis; look for the ones with a quote behind them',
        }}
      />
      <AgentArtifactCard
        artifact={{ kind: 'mini-chart', title: 'Monthly on-time · Peachtree Flooring', unit: '%', points: [{ period: 'Jun', value: 94 }, { period: 'Jul', value: 92 }, { period: 'Aug', value: 86 }], note: 'Demo history' }}
      />
    </Column>
  ),
}

export const FactCard: Story = {
  name: 'AgentFactCard',
  render: () => (
    <Column>
      <AgentFactCard {...S.CHRISTY_HEALTH} />
    </Column>
  ),
}

export const SummaryCard: Story = {
  name: 'AgentSummaryCard',
  render: () => (
    <Column>
      <AgentSummaryCard subheading={S.IRIS_SUMMARY.subheading} items={S.IRIS_SUMMARY.items} />
    </Column>
  ),
}

/* ── One conversation per agent, in the panel ───────────────────────────── */

type Seat = { agentName: string; userName: string; contextLine?: string; suggestions?: React.ComponentProps<typeof AgentChatPanel>['suggestions'] }

function Conversation({ seat, logo, mascot, initial }: { seat: Seat; logo: string; mascot?: Mascot; initial: AgentChatMessage[] }) {
  const [messages, setMessages] = useState(initial)
  return (
    <AgentChatProvider defaultOpen>
      <div style={{ height: '100vh', display: 'flex', background: 'var(--muted)' }}>
        <main style={{ flex: 1, minWidth: 0 }} />
        <AgentChatPanel
          {...seat}
          logoSrc={logo}
          mascot={mascot}
          mascotAssetBase="/mascot"
          messages={messages}
          onSend={(text) => setMessages((m) => [...m, { id: `u${m.length}`, kind: 'user', text }])}
          onNewChat={() => setMessages([])}
        />
      </div>
    </AgentChatProvider>
  )
}

const card = (id: string, node: React.ReactNode): AgentChatMessage => ({ id, kind: 'card', node })
const full = { layout: 'fullscreen' as const, docs: { story: { inline: false, height: '760px' } } }

export const AtlasResponses: Story = {
  name: 'Responses · Atlas',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.ATLAS_SEAT}
      logo={S.LOGO.atlas}
      mascot="atlas"
      initial={[
        { id: 1, kind: 'user', text: 'Where to start' },
        card('2', <AgentMessageBubble role="agent" agentName="Atlas"><AgentArtifactCard artifact={S.ATLAS_WHERE_TO_START} /></AgentMessageBubble>),
        { id: 4, kind: 'user', text: 'Review the run on PO-4471' },
        card('5', <AgentRunCard {...S.ATLAS_RUN} />),
      ]}
    />
  ),
}

export const MercerResponses: Story = {
  name: 'Responses · Mercer',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.MERCER_SEAT}
      logo={S.LOGO.mercer}
      mascot="mercer"
      initial={[
        { id: 1, kind: 'user', text: 'Lead time impact' },
        card('2', <AgentArtifactCard artifact={S.MERCER_LEAD_TIME_IMPACT} />),
        { id: 3, kind: 'user', text: 'Chase a supplier' },
        card('4', <AgentPoStateCard {...S.MERCER_PO} />),
        card('5', <AgentCallCard with="Kenny Cheung · Hoi Fung Housewares" number="+86 769 5550 129" when="Yesterday 15:20" duration="4 min" outcome="Answered" turns={S.MERCER_CALL_TURNS} />),
        card('6', <AgentEmailThread entries={S.MERCER_THREAD.slice(0, 4)} />),
        card('7', <AgentFormCard variant="override-value" agentName="Mercer" subject="lead time" unit="days" recommended={42} reasons={S.LEAD_TIME_REASONS} />),
        { id: 8, kind: 'user', text: 'Explain this opportunity' },
        card(
          '9',
          <AgentMessageBubble role="agent" agentName="Mercer">
            <AgentMarkdown text={S.MERCER_MARKDOWN} />
            <AgentCitationChips citations={S.MERCER_CITATIONS} />
            <AgentFollowUpChips items={['Why this lever?', "Who's the incumbent?", 'Draft outreach']} />
          </AgentMessageBubble>,
        ),
      ]}
    />
  ),
}

export const IrisResponses: Story = {
  name: 'Responses · Iris',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.IRIS_SEAT}
      logo={S.LOGO.iris}
      mascot="iris"
      initial={[
        { id: 1, kind: 'user', text: 'Exceptions need you' },
        card('2', <AgentSummaryCard subheading={S.IRIS_SUMMARY.subheading} items={S.IRIS_SUMMARY.items} />),
        { id: 3, kind: 'user', text: 'Why is PO-4471 on my list?' },
        card('4', <AgentRunCard {...S.IRIS_RUN} />),
        { id: 5, kind: 'user', text: 'Add a column' },
        card('6', <AgentFormCard variant="build" kind="column" figures={S.IRIS_BUILD_FIGURES} description="forecast minus on hand" readBack="I read: Forecast − On hand" />),
      ]}
    />
  ),
}

export const ChristyResponses: Story = {
  name: 'Responses · Christy',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.CHRISTY_SEAT}
      logo={S.LOGO.christy}
      mascot="christy"
      initial={[
        { id: 1, kind: 'user', text: 'How is Lowcountry Floor Co. doing?' },
        card('2', <AgentFactCard {...S.CHRISTY_HEALTH} />),
        { id: 3, kind: 'user', text: 'File a claim on SO-4529' },
        card('4', <AgentClaimFlow step="type" types={S.CLAIM_TYPES} picked="transit" spent />),
        card('5', <AgentClaimFlow step="review" agentName="Christy" assessment={S.CHRISTY_CLAIM.assessment} rows={S.CHRISTY_CLAIM.rows} spent />),
        card('6', <AgentClaimFlow step="filed" claimId={S.CHRISTY_CLAIM.filed.claimId} filedTitle={S.CHRISTY_CLAIM.filed.title} filedMessage={S.CHRISTY_CLAIM.filed.message} />),
      ]}
    />
  ),
}

export const TovaResponses: Story = {
  name: 'Responses · Tova',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.TOVA_SEAT}
      logo={S.LOGO.tova}
      initial={[
        { id: 1, kind: 'user', text: 'Shift onto fleet on Galt RDC → Atlanta, GA' },
        card('2', <AgentRunCard {...S.TOVA_RUN} prompts={undefined} />),
        card('3', <AgentArtifactCard artifact={S.TOVA_COMPARE} />),
        card('4', <AgentFollowUpChips items={S.TOVA_RUN.prompts!} />),
      ]}
    />
  ),
}

export const SawyerResponses: Story = {
  name: 'Responses · Sawyer',
  parameters: full,
  render: () => (
    <Conversation
      seat={S.SAWYER_SEAT}
      logo={S.LOGO.sawyer}
      initial={[
        { id: 1, kind: 'user', text: S.SAWYER_NIGHT.ask },
        card(
          '2',
          <AgentMessageBubble role="agent" agentName="Sawyer">
            <AgentMarkdown size={14} text={S.SAWYER_NIGHT.answer} />
            <AgentCitationChips variant="lines" citations={[{ ref: 'src', summary: `Source: ${S.SAWYER_NIGHT.source}` }]} />
          </AgentMessageBubble>,
        ),
        { id: 3, kind: 'user', text: 'Override: CIP clash' },
        card('4', <AgentFormCard variant="override-option" {...S.SAWYER_OVERRIDE} />),
      ]}
    />
  ),
}

/* Agent-drafted message window: the portal's SuggestionModal, "Chase a supplier" (draftFor, src/components/chat/SuggestionModal.tsx). */
const CHASE_DRAFT = `We still need a firm position on PO-4471 from Hoi Fung Housewares.

This has been chased twice with no reply, and the committed date has now passed. Please come back with either a date you will stand behind or a clear statement that the line cannot be met, so we can move the volume rather than keep planning against a guess.

Thanks,
Target Supply Chain · Target`

function DraftWindowDemo({ read = false }: { read?: boolean }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ padding: 24 }}>
      <button type="button" onClick={() => setOpen(true)} style={{ color: 'var(--foreground)' }}>Open the window</button>
      {read ? (
        <AgentDraftWindow open={open} onClose={() => setOpen(false)} title="Lead time impact" agentName="Mercer"
          answer={{ note: 'What the +10 days actually costs, downstream of you.', rows: [
            { label: 'Planning', text: 'Six SKUs fall short of cover — safety stock has to rise on all of them' },
            { label: 'Service', text: 'Four account orders move, two of them against booked crews' },
            { label: 'Money', text: 'No unit-cost change; the cost is the re-promise and the expedites it triggers' },
          ] }} />
      ) : (
        <AgentDraftWindow open={open} onClose={() => setOpen(false)} title="Chase a supplier" agentName="Mercer" party="Hoi Fung Housewares" reference="PO-4471" draft={CHASE_DRAFT} />
      )}
    </div>
  )
}

/** The window an agent's drafted message opens in: edit, then Send (SuggestionModal / ContactModal draft). */
export const DraftWindow: Story = { name: 'Draft window', render: () => <DraftWindowDemo /> }
/** The same window for a read answer: note and rows, Close only. */
export const DraftWindowRead: Story = { name: 'Draft window (read answer)', render: () => <DraftWindowDemo read /> }

/** The agent hands the case to a person (escalation text from the portal's "Escalate a level" draft). */
export const HandOff: Story = {
  name: 'Hand-off to a person',
  render: () => (
    <div style={{ maxWidth: 380, padding: 24 }}>
      <AgentHandOff
        agentName="Mercer"
        to="Marcus"
        role="Buyer / Commodity Manager"
        reason="We have chased Hoi Fung Housewares twice with no reply and the promise date is now at risk. This needs someone with scheduling authority."
        done={['Chased the supplier — no reply (Today 09:12)', 'Chased the supplier — no reply (Yesterday 16:40)', 'Forwarder feed flagged the promise date at risk']}
        actionLabel="Open PO-4471"
        undoLabel="Keep it with Mercer"
      />
    </div>
  ),
}

/** The chat history list (the panel's history menu), on its own. */
export const HistoryList: Story = {
  name: 'Chat history list',
  render: () => (
    <div style={{ maxWidth: 320, padding: 24 }}>
      <ChatHistoryList
        threads={[
          { id: 11, title: 'Dedicated vs bought', at: Date.now() - 1000 * 60 * 42, path: '/logistics', pageLabel: 'Logistics' },
          { id: 12, title: 'Warn the customer', at: Date.now() - 1000 * 60 * 60 * 26, path: '/logistics', pageLabel: 'Logistics' },
        ]}
        onPick={() => undefined}
        onRecentActivity={() => undefined}
      />
    </div>
  ),
}
