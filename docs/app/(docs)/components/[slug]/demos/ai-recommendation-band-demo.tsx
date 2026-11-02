'use client'

import { useState } from 'react'
import { AiRecommendationBand, AiStar, Button, KpiBreakdownCard, KpiGrid } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const FACTS = [
  { label: 'On hand', value: '518 units', sub: 'Units at the store' },
  { label: 'Sold · last 4 weeks', value: '146 units', sub: 'Across the store’s SKUs' },
  { label: 'Store rank', value: 'AAA', sub: 'Depth 4.0' },
]

function Facts() {
  return (
    <KpiGrid columns={FACTS.length} responsive={false} gap="compact" className="opacity-90">
      {FACTS.map((fact) => (
        <KpiBreakdownCard key={fact.label} density="compact" borderColor="var(--color-iris-200)" title={fact.label} value={fact.value} subtitle={fact.sub} />
      ))}
    </KpiGrid>
  )
}

const SUMMARY = 'Sales ran 30% over the forecast for four weeks while the next delivery moved a week out, so the store runs short before it lands.'

function OverrideBand() {
  const [isOverrideOpen, setIsOverrideOpen] = useState(false)
  return (
    <AiRecommendationBand
      leading={<AiStar size={16} />}
      title="Assistant Summary"
      summary={SUMMARY}
      facts={<Facts />}
      actionLine="Send 40 units this week"
      confidencePercent={82}
      confirmLabel="Approve"
      onConfirm={() => undefined}
      override={{
        label: 'Override',
        isOpen: isOverrideOpen,
        onOpen: () => setIsOverrideOpen(true),
        panel: (
          <div className="flex items-center justify-between gap-3 p-3 text-sm">
            An override form replaces the footer while it is open.
            <Button size="sm" variant="outline" onClick={() => setIsOverrideOpen(false)}>
              Cancel
            </Button>
          </div>
        ),
      }}
    />
  )
}

const USAGE = `import { AiRecommendationBand } from '@navanta-ai/design-system'

<AiRecommendationBand
  leading={<AgentMark size={16} />}
  title="Iris Summary"
  summary="Sales ran 30% over the forecast…"
  facts={<FactRow />}
  actionLine="Send 40 units this week"
  confidencePercent={82}
  confirmLabel="Approve"
  onConfirm={approve}
  override={{ label: 'Override', isOpen, onOpen: openOverride, panel: <OverrideForm /> }}
/>`

export function AiRecommendationBandDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} hideKnobs defaultChildren="" codeTemplate={() => USAGE} renderPreview={() => <OverrideBand />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">A read with no footer · the figures alone</span>
        <AiRecommendationBand leading={<AiStar size={16} />} title="Assistant Summary" summary={SUMMARY} />
        <AiRecommendationBand facts={<Facts />} />
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Bare (no tint round the read) with a secondary action · decided (the confidence alone, no confirm)
        </span>
        <AiRecommendationBand
          isBare
          actionLine="Send 152 SKUs · 879 units to the DC this week"
          confirmLabel="Approve · 879 units"
          onConfirm={() => undefined}
          secondaryActions={
            <Button variant="outline" size="sm" className="h-8 bg-[var(--surface-base)]">
              Reject
            </Button>
          }
        />
        <AiRecommendationBand isDecided confidencePercent={91} actionLine="Approved on its own · 12 Oct" facts={<Facts />} />
      </div>
    </div>
  )
}
