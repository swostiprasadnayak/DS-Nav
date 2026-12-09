'use client'

import React from 'react'
import { AiStar, Button } from '@navanta-ai/design-system'
import { ChatText, X } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

/** A still picture of the open callout with its own styles (it opens only on click). */
function Still({ answer = 'Open purchase orders: 3 need a decision, all lead-time moves.' }: { answer?: string }) {
  return (
    <span className="relative inline-flex flex-col items-end gap-2">
      <Button variant="outline" size="sm" iconLeft={<AiStar size={14} />} aria-expanded tabIndex={-1} data-part="trigger">Explain</Button>
      <div role="img" aria-label="Open Explain callout" style={{ width: 272, padding: '10px 12px', borderRadius: 16, color: 'var(--surface-inverse-foreground)', background: 'var(--surface-inverse)', boxShadow: '0 12px 32px -8px rgba(10,24,48,0.32), 0 2px 6px rgba(10,24,48,0.12)' }}>
        <div className="flex items-center justify-between">
          <span data-part="agent" className="flex items-center gap-1.5" style={{ fontSize: 12, fontWeight: 500 }}><AiStar size={14} />Atlas</span>
          <span data-part="close" className="-mr-1 grid size-6 place-items-center" style={{ color: 'color-mix(in srgb, var(--surface-inverse-foreground) 70%, transparent)' }}><X size={14} weight="bold" /></span>
        </div>
        <p data-part="answer" className="mt-1.5 text-left" style={{ fontSize: 13.5, lineHeight: 1.45, fontWeight: 500 }}>{answer}</p>
        <div data-part="follow" className="mt-2.5 flex min-h-[36px] items-center gap-2 rounded-[12px] px-3 py-1.5 text-[12.5px]" style={{ background: 'color-mix(in srgb, var(--surface-inverse-foreground) 10%, transparent)' }}><ChatText size={14} />Ask Atlas a follow-up</div>
      </div>
    </span>
  )
}

export const agentExplainPopoverDemos: ComponentDemos = {
  guide: [{
    do: <div className="origin-top scale-[0.9]"><Still /></div>,
    dont: <div className="origin-top scale-[0.9]"><Still answer="Looking across all of the open purchase orders in your region, three of them need a decision from you soon because the supplier moved the lead time, and the rest are on track for now." /></div>,
  }],
  a11y: [{
    do: <div className="origin-top scale-[0.9]"><Still /></div>,
    dont: <div className="origin-top scale-[0.9]"><Still answer="Three of the open purchase orders in your region need a decision soon because the supplier moved the lead time out by two weeks, which pushes cover below plan at Rincon, Dallas and Atlanta. The rest are on track." /></div>,
  }],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] [data-part=trigger]', side: 'left' },
        { target: '[data-anatomy] [data-part=agent]', side: 'left' },
        { target: '[data-anatomy] [data-part=close]', side: 'right' },
        { target: '[data-anatomy] [data-part=answer]', side: 'left' },
        { target: '[data-anatomy] [data-part=follow]', side: 'right' },
      ],
      view: <div data-anatomy><Still /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.55]"><Still /></div>,
}
