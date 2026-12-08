'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { EnvelopeSimple, Sparkle, Warning } from '@phosphor-icons/react'

export interface BandFigureV8 { label: string; value: string; unit?: string; suffix?: string }

export interface AiRecommendationBandV8Props {
  /** The problem, e.g. "Price above the PO on line 2". */
  problem: string
  figures: BandFigureV8[]
  agent: string
  /** Bold first part of the suggestion. */
  suggestion: string
  /** Why, after the bold part. */
  reason?: string
  /** Quiet text action (e.g. "Park anyway"). */
  quiet?: { label: string; onClick?: () => void }
  secondary?: { label: string; icon?: React.ReactNode; onClick?: () => void }
  primary: { label: string; icon?: React.ReactNode; onClick?: () => void }
}

/** Version 8 (Baladna AP case page): white problem card, figure tiles, the agent's suggestion as a lilac callout, actions underneath. */
export function AiRecommendationBandV8({ problem, figures, agent, suggestion, reason, quiet, secondary, primary }: AiRecommendationBandV8Props) {
  return (
    <div className="flex flex-col gap-4 rounded-[12px] border border-[#e4e4e7] bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#fee2e2] text-[#dc2626]"><Warning size={18} /></span>
        <span className="text-[16px] font-medium text-[#09090b]">{problem}</span>
      </div>
      <div className="flex gap-3">
        {figures.map((f) => (
          <div key={f.label} className="min-w-0 flex-1 rounded-[8px] bg-[#f4f4f5] px-3 py-2.5">
            <div className="text-[11px] font-medium uppercase tracking-[0.4px] text-[#52525b]">{f.label}</div>
            <div className="mt-1 flex items-center gap-1.5 text-[14px] text-[#09090b]">
              {f.value}
              {f.unit && <span className="rounded-[4px] border border-[#e4e4e7] bg-white px-1.5 text-[10px] font-medium text-[#52525b]">{f.unit}</span>}
              {f.suffix}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <div className="text-[14px] font-medium text-[#09090b]">{agent} suggests</div>
        <div className="flex items-start gap-2 rounded-[8px] border border-[#d8c8f5] bg-[#f3eefc] px-3 py-2.5 text-[13px]">
          <Sparkle size={13} className="mt-0.5 shrink-0 text-[#7c3aed]" />
          <p><b className="text-[#09090b]">{suggestion}</b>{reason && <span className="text-[#52525b]"> {reason}</span>}</p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2">
        {quiet && <button onClick={quiet.onClick} className="px-2 text-[13px] text-[#09090b] hover:underline">{quiet.label}</button>}
        {secondary && <Button variant="outline" size="sm" onClick={secondary.onClick}>{secondary.icon}{secondary.label}</Button>}
        <Button size="sm" onClick={primary.onClick} className="bg-[#18181b] text-white hover:bg-[#27272a]">{primary.icon}{primary.label}</Button>
      </div>
    </div>
  )
}

export function AiRecommendationBandV8Demo() {
  return (
    <AiRecommendationBandV8
      problem="Price above the PO on line 2"
      figures={[
        { label: 'Billed', value: '4.35', unit: 'QAR', suffix: '/ unit' },
        { label: 'On PO', value: '4.20', unit: 'QAR', suffix: '/ unit' },
        { label: 'Impact', value: '1,860', unit: 'QAR', suffix: 'extra' },
      ]}
      agent="Sterling"
      suggestion="Ask the buyer to confirm the price."
      reason="The vendor sent a price notice (3.5% surcharge) with the invoice, but the PO has not been amended."
      quiet={{ label: 'Park anyway' }}
      secondary={{ label: 'Ask for a credit note', icon: <EnvelopeSimple size={14} /> }}
      primary={{ label: 'Email the buyer', icon: <EnvelopeSimple size={14} /> }}
    />
  )
}
