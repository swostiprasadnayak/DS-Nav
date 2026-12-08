'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { Check, PencilSimple, Sparkle, ChartBar, Truck, Package, Warning } from '@phosphor-icons/react'

export interface BandStep { label: string; date?: string; done?: boolean; current?: string }
export interface BandFigure { icon?: React.ReactNode; label: string; value: string; next?: string }

export interface AiRecommendationBandV3Props {
  title: string
  summary: string
  steps?: BandStep[]
  figures: BandFigure[]
  action: string
  confidence?: number
  /** Pass null to hide the override button. */
  overrideLabel?: string | null
  confirmLabel?: string
  onOverride?: () => void
  onConfirm?: () => void
}

/** Version 3 (from the supply chain demo): status line, figures with "now → next", override + confirm. */
export function AiRecommendationBandV3({
  title, summary, steps = [], figures, action, confidence, overrideLabel = 'Override', confirmLabel = 'Confirm', onOverride, onConfirm,
}: AiRecommendationBandV3Props) {
  return (
    <div className="overflow-hidden rounded-[12px] bg-[#f3eefc]">
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-[14px] font-medium text-[#09090b]"><Sparkle size={14} className="text-[#7c3aed]" />{title}</div>
        <p className="text-[14px] text-[#09090b]">{summary}</p>
        {steps.length > 0 && <ol className="flex items-start">
          {steps.map((s, i) => (
            <li key={s.label} className="relative flex flex-1 flex-col items-center text-center last:flex-none first:items-start">
              {i < steps.length - 1 && (
                <span className={`absolute left-1/2 top-[13px] h-0 w-full border-t-2 ${s.done ? 'border-[#15803d]' : 'border-dashed border-[#cbd5e1]'}`} />
              )}
              <span className={`relative z-10 flex h-7 min-w-7 items-center justify-center rounded-full border-2 px-1.5 text-[11px] font-semibold ${s.done ? 'border-[#15803d] bg-[#15803d] text-white' : s.current ? 'border-[#1e3a8a] bg-white text-[#09090b]' : 'border-[#cbd5e1] bg-white'}`}>
                {s.done ? <Check size={14} weight="bold" /> : s.current}
              </span>
              <span className={`mt-1 text-[12px] ${s.current ? 'font-semibold text-[#09090b]' : 'text-[#52525b]'}`}>{s.label}</span>
              {s.date && <span className="text-[11px] text-[#71717a]">{s.date}</span>}
            </li>
          ))}
        </ol>}
        <div className="flex gap-2">
          {figures.map((f) => (
            <div key={f.label} className="min-w-0 flex-1 rounded-[8px] border border-[#d8c8f5] bg-white px-3 py-2">
              <div className="flex items-center gap-1.5 text-[12px] text-[#52525b]">{f.icon}{f.label}</div>
              <div className="mt-1 text-[14px] text-[#09090b]">
                {f.value}{f.next && <> <span className="text-[#71717a]">→</span> <span className="text-[#6d28d9]">{f.next}</span></>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#e6dcf8] px-4 py-3">
        <div>
          <div className="text-[12px] text-[#5b21b6]">Recommended action{confidence != null && ` · Confidence ${confidence}%`}</div>
          <div className="text-[14px] font-medium text-[#09090b]">{action}</div>
        </div>
        <div className="flex items-center gap-2">
          {overrideLabel !== null && <Button variant="outline" size="sm" onClick={onOverride}><PencilSimple size={14} /> {overrideLabel}</Button>}
          <Button size="sm" onClick={onConfirm} className="bg-[#2e2a6b] text-white hover:bg-[#252158]"><Check size={14} /> {confirmLabel}</Button>
        </div>
      </div>
    </div>
  )
}

export function AiRecommendationBandV3Demo() {
  return (
    <AiRecommendationBandV3
      title="Mercer Summary"
      summary="Mercer has told the affected customers that Luen Hing Housewares has moved the lead time out 10 days. The supplier record updates for the next three months as soon as you confirm the figure."
      steps={[{ label: 'Raised', date: '22 Jul', done: true }, { label: 'Acknowledged', date: '24 Jul', current: '19,200' }, { label: 'Shipped' }, { label: 'Received at DC' }]}
      figures={[
        { label: 'Lead time', value: '32 days', next: '42 days' },
        { label: 'Committed date', value: '23 Aug', next: '2 Sep' },
        { label: 'Quantity', value: '19,200 units' },
        { label: 'Exposure', value: '$412K' },
        { label: 'Risk', value: 'Vendor delay' },
      ]}
      action="Accept 42 days for the next three months"
      confidence={82}
      overrideLabel="Override lead time"
      confirmLabel="Confirm · 42 days"
    />
  )
}

export function AiRecommendationBandV4Demo() {
  return (
    <AiRecommendationBandV3
      title="Tova Summary"
      summary="Out for delivery at 8–11am · confirm window. Tova has done the checks — the move below is ready to send."
      figures={[
        { icon: <ChartBar size={13} className="text-[#6d28d9]" />, label: 'Carrier', value: 'Target Fleet' },
        { icon: <Truck size={13} />, label: 'ETA', value: '6 Sep 08:00' },
        { icon: <Package size={13} className="text-[#6d28d9]" />, label: 'Quantity', value: '1,536 units' },
        { icon: <ChartBar size={13} className="text-[#6d28d9]" />, label: 'Exposure', value: '$88K' },
        { icon: <Warning size={13} className="text-[#ea580c]" />, label: 'Risk', value: 'Late delivery' },
      ]}
      action="Confirm the delivery window on LD-70398 · SO-4463"
      confidence={86}
      overrideLabel={null}
      confirmLabel="Confirm window"
    />
  )
}
