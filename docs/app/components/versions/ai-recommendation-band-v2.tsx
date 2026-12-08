'use client'

import React, { useState } from 'react'
import { Button } from '@navanta-ai/design-system'
import { Check, XCircle } from '@phosphor-icons/react'

/** One figure in a group: the figure, and what it is. */
export interface BandFact {
  value: string
  label: string
}

export interface AiRecommendationBandV2Props {
  /** Agent name in the header, e.g. "Christy Summary". */
  title: string
  /** One-line reason for the recommendation. */
  summary: string
  /** Left group: where things stand today. */
  today: BandFact[]
  /** Right group: what the agent proposes. */
  proposed: BandFact[]
  /** The action in words, under "Recommended action". */
  action: string
  /** Options for the pick next to the buttons (first is the proposal). */
  options?: string[]
  approveLabel?: (option: string) => string
  onApprove?: (option: string) => void
  onDecline?: () => void
}

function Group({ label, facts, accent }: { label: string; facts: BandFact[]; accent?: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <span className={`text-[11px] font-semibold uppercase tracking-[0.3px] ${accent ? 'text-[#5b21b6]' : 'text-[#52525b]'}`}>{label}</span>
      <div className="flex gap-2">
        {facts.map((f) => (
          <div key={f.label} className={`min-w-0 flex-1 rounded-[8px] border bg-white px-3 py-2 ${accent ? 'border-[#d8c8f5]' : 'border-[#e4e4e7]'}`}>
            <div className="truncate text-[14px] font-medium text-[#09090b]">{f.value}</div>
            <div className="truncate text-[12px] text-[#52525b]">{f.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Version 2 (from LPS pricing): today vs proposed groups, a pick, and decline / approve. */
export function AiRecommendationBandV2({
  title, summary, today, proposed, action, options = [], approveLabel = (o) => `Approve at ${o}`, onApprove, onDecline,
}: AiRecommendationBandV2Props) {
  const [pick, setPick] = useState(options[0] ?? '')
  return (
    <div className="overflow-hidden rounded-[12px] bg-[#f3eefc]">
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-[14px] font-medium text-[#09090b]">
          <span aria-hidden className="text-[#0d9488]">◆</span>{title}
        </div>
        <p className="text-[14px] text-[#09090b]">{summary}</p>
        <div className="flex gap-4">
          <Group label="Today" facts={today} />
          <div className="w-px self-stretch bg-[#d8c8f5]" />
          <Group label="Proposed" facts={proposed} accent />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#e6dcf8] px-4 py-3">
        <div>
          <div className="text-[12px] text-[#5b21b6]">Recommended action</div>
          <div className="text-[14px] font-medium text-[#09090b]">{action}</div>
        </div>
        <div className="flex items-center gap-2">
          {options.length > 0 && (
            <select aria-label="Option" value={pick} onChange={(e) => setPick(e.target.value)}
              className="h-8 rounded-[6px] border border-[#e4e4e7] bg-white px-2 text-[13px]">
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          )}
          <Button variant="outline" size="sm" onClick={onDecline}><XCircle size={14} /> Decline</Button>
          <Button size="sm" onClick={() => onApprove?.(pick)} className="bg-[#2e2a6b] text-white hover:bg-[#252158]"><Check size={14} /> {approveLabel(pick)}</Button>
        </div>
      </div>
    </div>
  )
}

export function AiRecommendationBandV2Demo() {
  return (
    <AiRecommendationBandV2
      title="Christy Summary"
      summary="$59K a year now plus $250K expected is $309K, past the Tier 2 floor plus 10% ($110K)."
      today={[{ value: 'Tier 1', label: 'standalone account' }, { value: '$59K', label: 'spend, last 12 months' }, { value: '$250K a year', label: "expected, seller's estimate" }]}
      proposed={[{ value: 'Tier 2', label: "Christy's tier" }, { value: '26.8%', label: 'margin, −2.9 pts vs today' }, { value: '$23.18', label: 'ASP, −4.0% vs today' }]}
      action="Move Pinecrest Court Apartments to Tier 2 through Jan 6, 2028"
      options={['Tier 2', 'Tier 1', 'Tier 3']}
    />
  )
}
