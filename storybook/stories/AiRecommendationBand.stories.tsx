import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AiRecommendationBand, AiStar, Button, KpiBreakdownCard, KpiGrid, type AiRecommendationBandProps } from '@navanta-ai/design-system'

const FACTS = [
  { label: 'On hand', value: '518 units', sub: 'Units at the store' },
  { label: 'Sold · last 4 weeks', value: '146 units', sub: 'Across the store’s SKUs' },
  { label: 'Store rank', value: 'AAA', sub: 'Depth 4.0' },
]

function Facts() {
  return (
    <KpiGrid columns={FACTS.length} responsive={false} gap="compact" className="opacity-90">
      {FACTS.map((fact) => (
        <KpiBreakdownCard
          key={fact.label}
          density="compact"
          borderColor="var(--ai-border)"
          title={fact.label}
          value={fact.value}
          subtitle={fact.sub}
        />
      ))}
    </KpiGrid>
  )
}

const NEXT_FACTS = [
  { label: 'On hand', value: '518 units', next: '558 units' },
  { label: 'Cover', value: '9 days', next: '21 days' },
  { label: 'Store rank', value: 'AAA', sub: 'Depth 4.0' },
]

/** Figures the move would change read "value → next", in the AI ink. */
function NextFacts() {
  return (
    <KpiGrid columns={NEXT_FACTS.length} responsive={false} gap="compact" className="opacity-90">
      {NEXT_FACTS.map((fact) => (
        <KpiBreakdownCard
          key={fact.label}
          density="compact"
          borderColor="var(--ai-border)"
          title={fact.label}
          value={fact.value}
          valueNext={fact.next}
          valueNextColor="var(--ai-ink)"
          subtitle={fact.sub}
        />
      ))}
    </KpiGrid>
  )
}

const REASONS = [
  'Sales ran 30% over the forecast for four weeks.',
  'The next delivery moved a week out.',
  'Two nearby stores have spare stock.',
]

const SUMMARY =
  'Sales ran 30% over the forecast for four weeks while the next delivery moved a week out, so Store 12 · Austin runs short before it lands.'

const meta = {
  title: 'Components/AiRecommendationBand',
  component: AiRecommendationBand,
  args: {
    leading: <AiStar size={16} />,
    title: 'Assistant Summary',
    summary: SUMMARY,
    facts: <Facts />,
    actionLine: 'Send 40 units this week',
    confidencePercent: 82,
    confirmLabel: 'Approve',
    onConfirm: fn(),
    isBare: false,
    isDecided: false,
  },
  argTypes: {
    leading: { control: false },
    facts: { control: false },
    reasons: { control: false },
    tone: { control: 'inline-radio', options: ['ask', 'hold', 'quiet'] },
    override: { control: false },
    secondaryActions: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 760 }}><Story /></div>],
} satisfies Meta<typeof AiRecommendationBand>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

function WithOverrideExample(args: AiRecommendationBandProps) {
  const [isOverrideOpen, setIsOverrideOpen] = React.useState(false)
  return (
    <AiRecommendationBand
      {...args}
      override={{
        label: 'Override',
        isOpen: isOverrideOpen,
        onOpen: () => setIsOverrideOpen(true),
        panel: (
          <div className="flex items-center justify-between gap-3 p-3 text-sm">
            Send a different quantity to Store 12 · Austin.
            <Button size="sm" variant="outline" onClick={() => setIsOverrideOpen(false)}>
              Cancel
            </Button>
          </div>
        ),
      }}
    />
  )
}

/** Override opens a panel that replaces the footer. */
export const WithOverride: Story = { render: (args) => <WithOverrideExample {...args} /> }

/** A read with no footer. */
export const SummaryOnly: Story = {
  args: { facts: undefined, actionLine: undefined, confidencePercent: undefined, confirmLabel: undefined, onConfirm: undefined },
}

/** The figures alone. */
export const FactsOnly: Story = {
  args: { leading: undefined, title: undefined, summary: undefined, actionLine: undefined, confidencePercent: undefined, confirmLabel: undefined, onConfirm: undefined },
}

/** No tint round the read, with a secondary action. */
export const BareWithSecondaryAction: Story = {
  args: {
    isBare: true,
    leading: undefined,
    title: undefined,
    summary: undefined,
    facts: undefined,
    confidencePercent: undefined,
    actionLine: 'Send 152 SKUs · 879 units to the DC this week',
    confirmLabel: 'Approve · 879 units',
    secondaryActions: (
      <Button variant="outline" size="sm" className="h-8 bg-[var(--surface-base)]">
        Reject
      </Button>
    ),
  },
}

/** Already decided: the confidence alone, no confirm. */
export const Decided: Story = {
  args: {
    isDecided: true,
    confidencePercent: 91,
    actionLine: 'Approved on its own · 12 Oct',
    leading: undefined,
    title: undefined,
    summary: undefined,
    confirmLabel: undefined,
    onConfirm: undefined,
  },
}

/** A "Why?" toggle after the title opens the reasons under the summary. */
export const WithReasons: Story = { args: { reasons: REASONS } }

/** The reasons shown from the start. */
export const ReasonsOpen: Story = { args: { reasons: REASONS, defaultReasonsOpen: true } }

/** No paragraph: the reasons sit behind the toggle and the figures lead. */
export const ReasonsWithoutSummary: Story = { args: { summary: undefined, reasons: REASONS } }

/** Figures the move would change, as "value → next". */
export const NextFigures: Story = { args: { facts: <NextFacts /> } }

/** Hold: the move waits on someone else, so the footer is red. */
export const HoldTone: Story = {
  args: {
    tone: 'hold',
    recommendationLabel: 'Waiting on approval',
    actionLine: 'Send 40 units once the budget is signed',
    confirmLabel: undefined,
    onConfirm: undefined,
  },
}

/** Quiet: nothing is asked for now, so the footer is grey. */
export const QuietTone: Story = {
  args: {
    tone: 'quiet',
    recommendationLabel: 'Nothing to do',
    actionLine: 'Stock covers the next three weeks',
    confirmLabel: undefined,
    onConfirm: undefined,
  },
}

/** Done, with a way back: Undo takes the confirm's place. */
export const DecidedWithUndo: Story = {
  args: {
    isDecided: true,
    actionLine: 'Approved · 40 units',
    onUndo: fn(),
    summary: undefined,
    facts: <NextFacts />,
  },
}

/** Long words wrap; the toggle and the buttons stay on one line. */
export const LongText: Story = {
  args: {
    title: 'Assistant Summary for the north-east region',
    summary:
      'Sales ran 30% over the forecast for four weeks across every store in the north-east region while the next delivery from the main warehouse moved a week out, so three stores run short before it lands and two more are close behind.',
    reasons: [
      ...REASONS,
      'The supplier confirmed the later date in writing, and the next slot after that is three weeks away, so waiting for it would leave the shelves empty for most of a month.',
    ],
    defaultReasonsOpen: true,
    actionLine: 'Send 40 units from the two nearby stores to the three that run short, this week',
  },
}
