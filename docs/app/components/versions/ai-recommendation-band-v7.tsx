'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { CalendarBlank, Check, Info } from '@phosphor-icons/react'

export interface BandTileV7 { label: string; value: string; caption?: string }

export interface AiRecommendationBandV7Props {
  title: string
  /** Small grey line above the summary: where this was opened from and its scope. */
  context?: string
  summary: string
  tiles: BandTileV7[]
}

/** Version 7 (Christy, record window): context line, summary and tiles; no footer — the action sits apart, next to the list it acts on. */
export function AiRecommendationBandV7({ title, context, summary, tiles }: AiRecommendationBandV7Props) {
  return (
    <div className="flex flex-col gap-2 rounded-[12px] bg-[#f3eefc] p-4">
      <div className="flex items-center gap-2 text-[14px] text-[#09090b]"><span aria-hidden className="text-[#0d9488]">◆</span>{title}</div>
      {context && <div className="text-[12px] text-[#52525b]">{context}</div>}
      <p className="text-[14px] text-[#09090b]">{summary}</p>
      <div className="mt-1 flex gap-2">
        {tiles.map((t) => (
          <div key={t.label} className="flex min-w-0 flex-1 flex-col gap-1 rounded-[8px] border border-[#d8c8f5] bg-white px-3 py-2">
            <div className="text-[12px] text-[#52525b]">{t.label}</div>
            <div className="text-[14px] text-[#09090b]">{t.value}</div>
            {t.caption && <div className="truncate text-[12px] text-[#52525b]">{t.caption}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export interface RecommendedActionBarProps {
  action: string
  info?: string
  /** Secondary choices, as outline buttons. */
  others?: { label: string; icon?: React.ReactNode; onClick?: () => void }[]
  confirmLabel: string
  onConfirm?: () => void
}

/** The detached action strip that goes with Version 7, placed above the list it acts on. */
export function RecommendedActionBar({ action, info, others = [], confirmLabel, onConfirm }: RecommendedActionBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[8px] bg-[#ede5fb] px-3 py-2.5">
      <div>
        <div className="flex items-center gap-1 text-[12px] text-[#5b21b6]">Recommended action{info && <Info size={12} aria-label={info} />}</div>
        <div className="text-[14px] text-[#09090b]">{action}</div>
      </div>
      <div className="flex items-center gap-2">
        {others.map((o) => <Button key={o.label} variant="outline" size="sm" onClick={o.onClick}>{o.icon}{o.label}</Button>)}
        <Button size="sm" onClick={onConfirm} className="bg-[#2e2a6b] text-white hover:bg-[#252158]"><Check size={14} /> {confirmLabel}</Button>
      </div>
    </div>
  )
}

export function AiRecommendationBandV7Demo() {
  return (
    <div className="flex flex-col gap-4">
      <AiRecommendationBandV7
        title="Christy Summary"
        context="Opened from GE Refrigerators; decisions here cover the whole Appliances family. 1,086 customers, $13.0M sales, last 12 months"
        summary="533 customers here have Appliances prices to decide. Deciding here covers this product group only; their other prices stay in the action center."
        tiles={[
          { label: 'Today', value: '23.0%', caption: 'median margin' },
          { label: 'Benchmark', value: '28.1%', caption: 'what better-priced peers pay' },
          { label: 'Target', value: '28.1%', caption: '5.0 pts above today' },
          { label: 'Opportunity', value: '$719K', caption: 'a year at the benchmark' },
        ]}
      />
      <RecommendedActionBar
        action="Re-price 1,231 prices to the floor for 356 customers"
        info="Why this action"
        others={[{ label: 'Grant exception', icon: <CalendarBlank size={14} /> }, { label: 'Leave until renewal' }]}
        confirmLabel="Re-price 356"
      />
    </div>
  )
}
