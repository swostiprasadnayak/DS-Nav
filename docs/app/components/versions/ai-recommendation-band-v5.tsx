'use client'

import React, { useState } from 'react'
import { CalendarBlank, ChartBar, ChartLineUp, Minus, Plus, Sparkle } from '@phosphor-icons/react'

export interface BandTile {
  icon?: React.ReactNode
  label: string
  /** Read-only figure. */
  value?: string
  /** Editable figure: shows a − value + stepper. */
  stepper?: { value: number; step: number; format?: (n: number) => string; onChange?: (n: number) => void }
  caption?: string
}

export interface AiRecommendationBandV5Props {
  title: string
  summary: string
  tiles: BandTile[]
}

function Stepper({ s }: { s: NonNullable<BandTile['stepper']> }) {
  const [v, setV] = useState(s.value)
  const set = (n: number) => { const r = Math.round(n * 100) / 100; setV(r); s.onChange?.(r) }
  const fmt = s.format ?? String
  return (
    <div className="inline-flex h-8 items-center rounded-[6px] border border-[#e4e4e7] bg-white text-[13px]">
      <button aria-label="Less" onClick={() => set(v - s.step)} className="flex h-full w-8 items-center justify-center border-r border-[#e4e4e7]"><Minus size={12} /></button>
      <span className="min-w-[56px] px-2 text-center tabular-nums">{fmt(v)}</span>
      <button aria-label="More" onClick={() => set(v + s.step)} className="flex h-full w-8 items-center justify-center border-l border-[#e4e4e7]"><Plus size={12} /></button>
    </div>
  )
}

/** Version 5 (Iris): no footer; figure tiles with a caption, some editable with a stepper. */
export function AiRecommendationBandV5({ title, summary, tiles }: AiRecommendationBandV5Props) {
  return (
    <div className="flex flex-col gap-3 rounded-[12px] bg-[#f3eefc] p-4">
      <div className="flex items-center gap-2 text-[14px] font-medium text-[#09090b]"><Sparkle size={14} className="text-[#7c3aed]" />{title}</div>
      <p className="text-[14px] text-[#09090b]">{summary}</p>
      <div className="flex gap-2">
        {tiles.map((t) => (
          <div key={t.label} className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-[8px] border border-[#d8c8f5] bg-white px-3 py-2">
            <div className="flex min-w-0 items-center gap-1.5 text-[12px] text-[#52525b]">{t.icon}<span className="truncate">{t.label}</span></div>
            {t.stepper ? <Stepper s={t.stepper} /> : <div className="text-[14px] font-medium text-[#09090b]">{t.value}</div>}
            {t.caption && <div className="truncate text-[12px] text-[#52525b]">{t.caption}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}

export function AiRecommendationBandV5Demo() {
  const cal = <CalendarBlank size={13} className="text-[#0d9488]" />
  return (
    <AiRecommendationBandV5
      title="Iris Summary"
      summary="Sold 42 against a forecast of 18 (+133%); at ×1.00, the next 16 weeks come to 68, 0 on the initial."
      tiles={[
        { icon: cal, label: 'Sales · last 4 weeks', value: '42 units', caption: 'Forecast 18 · +133%' },
        { icon: cal, label: 'Initial forecast · next 16 weeks', value: '68 units', caption: 'As planned' },
        { icon: <ChartLineUp size={13} className="text-[#2563eb]" />, label: 'Trend', stepper: { value: 1, step: 0.05, format: (n) => `×${n.toFixed(2)}` }, caption: 'Sales vs forecast' },
        { icon: cal, label: 'Additive demand · next 16 weeks', value: '0 units', caption: 'No event or promotion' },
        { icon: cal, label: 'Final forecast · next 16 weeks', stepper: { value: 68, step: 1 }, caption: '0 on the initial' },
        { icon: <ChartBar size={13} className="text-[#6d28d9]" />, label: 'ASP (list)', value: '$149', caption: '68 units × $149 = $10,132' },
      ]}
    />
  )
}
