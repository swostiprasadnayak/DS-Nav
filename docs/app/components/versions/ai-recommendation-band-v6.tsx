'use client'

import React, { useState } from 'react'
import { Button } from '@navanta-ai/design-system'
import { CalendarBlank, ChartBar, Check, CurrencyDollar, Truck, ListBullets, Sparkle } from '@phosphor-icons/react'

export interface BandIssue { icon?: React.ReactNode; title: string; text: string; flag?: string }
export interface BandTileV6 { icon?: React.ReactNode; label: string; value: string; caption?: string }

export interface AiRecommendationBandV6Props {
  title: string
  /** The problem the agent found: icon badge, heading, sentence and a flag pill on the right. */
  issue: BandIssue
  tiles: BandTileV6[]
  action: string
  /** AI-picked choices for the action; first is the agent's pick. */
  choices?: string[]
  confirmLabel?: string
  onConfirm?: (choice: string) => void
}

/** Version 6 (record window): an issue line with a flag, figure tiles, an AI-picked choice and one confirm. */
export function AiRecommendationBandV6({ title, issue, tiles, action, choices = [], confirmLabel = 'Confirm', onConfirm }: AiRecommendationBandV6Props) {
  const [choice, setChoice] = useState(choices[0] ?? '')
  return (
    <div className="overflow-hidden rounded-[12px] bg-[#f3eefc]">
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-[14px] text-[#09090b]"><Sparkle size={14} className="text-[#7c3aed]" />{title}</div>
        <div className="flex items-start gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-white text-[#c2410c]">{issue.icon ?? <CurrencyDollar size={15} weight="bold" />}</span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-[#09090b]">{issue.title}</span>
              {issue.flag && <span className="rounded-[4px] bg-[#fef3c7] px-2 py-0.5 text-[12px] text-[#92400e]">{issue.flag}</span>}
            </div>
            <p className="text-[14px] text-[#09090b]">{issue.text}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {tiles.map((t) => (
            <div key={t.label} className="flex min-w-0 flex-1 flex-col gap-1 rounded-[8px] border border-[#d8c8f5] bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 text-[12px] text-[#52525b]">{t.icon}{t.label}</div>
              <div className="text-[14px] text-[#09090b]">{t.value}</div>
              {t.caption && <div className="truncate text-[12px] text-[#52525b]">{t.caption}</div>}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#e6dcf8] px-4 py-3">
        <div>
          <div className="text-[12px] text-[#5b21b6]">Recommended action</div>
          <div className="text-[14px] text-[#09090b]">{action}</div>
        </div>
        <div className="flex items-center gap-2">
          {choices.length > 0 && (
            <label className="flex h-8 items-center gap-1.5 rounded-[6px] border border-[#e4e4e7] bg-white pl-2 text-[13px]">
              <Sparkle size={13} className="text-[#7c3aed]" />
              <select aria-label="Choice" value={choice} onChange={(e) => setChoice(e.target.value)} className="h-full bg-transparent pr-2 outline-none">
                {choices.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          )}
          <Button size="sm" onClick={() => onConfirm?.(choice)} className="bg-[#2e2a6b] text-white hover:bg-[#252158]"><Check size={14} /> {confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}

export function AiRecommendationBandV6Demo() {
  const cal = <CalendarBlank size={13} className="text-[#0d9488]" />
  return (
    <AiRecommendationBandV6
      title="Iris Summary"
      issue={{ title: 'Order minimum', flag: '$7,580 short', text: 'Daikin Comfort ships free from $15,000; this order is $7,420. Holding the pulled-forward stock costs about $173; freight about $900.' }}
      tiles={[
        { icon: <ListBullets size={13} className="text-[#6d28d9]" />, label: 'Order', value: '21 units', caption: '$15,582' },
        { icon: cal, label: 'Need covered', value: '1 units', caption: 'of 1 needed' },
        { icon: <ChartBar size={13} className="text-[#6d28d9]" />, label: 'Over the need', value: '20 units', caption: '$14,840 of extra stock' },
        { icon: cal, label: 'Lead time', value: '30 days', caption: 'longest line' },
        { icon: <Truck size={13} />, label: 'ETA', value: '14 Feb · WK 7 (Feb)', caption: 'to Houston Hub' },
      ]}
      action="Pull forward 11 units of LPS-301230 · order $15,582"
      choices={['Pull forward need', 'Raise the order', 'Pay the freight']}
      confirmLabel="Pull forward 11"
    />
  )
}
