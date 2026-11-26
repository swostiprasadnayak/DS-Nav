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
          borderColor="var(--color-iris-200)"
          title={fact.label}
          value={fact.value}
          subtitle={fact.sub}
        />
      ))}
    </KpiGrid>
  )
}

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
