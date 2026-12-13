'use client'

import React from 'react'
import { AiRecommendationBand, AiStar } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Fit = ({ children, s = 0.55, h = 300 }: { children: React.ReactNode; s?: number; h?: number }) => (
  <div className="relative overflow-hidden" style={{ width: 540 * s, height: h * s }}>
    <div className="absolute left-0 top-0 w-[540px] origin-top-left" style={{ transform: `scale(${s})` }}>{children}</div>
  </div>
)
const Mark = () => <AiStar size={16} />
const noop = () => {}
const REASONS = ['Sales ran 12% over the forecast for four weeks.', 'The next delivery moved a week out.', 'Cover drops to 9 days by May.']
const Band = ({
  summary = 'Demand for FS5300 is up 12% at Rincon. Cover drops to 9 days by May.',
  action = 'Commit 40 days',
  confirm = 'Commit',
  reasons,
  isReasonsOpen = false,
}: {
  summary?: string
  action?: string
  confirm?: string
  reasons?: string[]
  isReasonsOpen?: boolean
}) => (
  <AiRecommendationBand
    leading={<Mark />}
    title="Christy Summary"
    summary={summary}
    reasons={reasons}
    defaultReasonsOpen={isReasonsOpen}
    actionLine={action}
    confidencePercent={82}
    confirmLabel={confirm}
    onConfirm={noop}
  />
)

export const aiRecommendationBandDemos: ComponentDemos = {
  guide: [
    {
      do: <Fit><Band /></Fit>,
      dont: <Fit h={380}><Band action="Apply the recommendation" confirm="Apply" summary="Based on our analysis of the last twelve weeks of sales data across every store in the region, together with supplier lead times and the current open purchase orders, we believe that demand for this item is trending upward and that cover will become a problem." /></Fit>,
    },
    {
      do: <Fit h={330}><Band summary="Cover drops to 9 days by May." reasons={REASONS} isReasonsOpen /></Fit>,
      dont: <Fit h={330}><Band summary="Sales ran 12% over the forecast for four weeks, the next delivery moved a week out, and cover drops to 9 days by May, so we suggest committing more." /></Fit>,
    },
  ],
  a11y: [{ do: <Fit><Band /></Fit>, dont: <Fit><Band confirm="OK" /></Fit> }],
  anatomy: [
    {
      height: 400,
      markers: [
        { target: '[data-anatomy] .ds-ai-band__title', side: 'left' },
        { target: '[data-anatomy] .ds-ai-band__why', side: 'top' },
        { target: '[data-anatomy] .ds-ai-band__summary', side: 'right' },
        { target: '[data-anatomy] .ds-ai-band__reasons', side: 'right' },
        { target: '[data-anatomy] .ds-ai-band__caption', side: 'left' },
        { target: '[data-anatomy] .ds-ai-band__action-line', side: 'bottom' },
        { target: '[data-anatomy] .ds-ai-band__buttons button:last-child', side: 'right' },
      ],
      view: <div data-anatomy className="w-[540px]"><Band reasons={REASONS} isReasonsOpen /></div>,
    },
  ],
  preview: <Fit s={0.3}><Band /></Fit>,
}
