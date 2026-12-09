'use client'

import React from 'react'
import { StatusStepper } from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const STEPS = [
  { label: 'Placed', status: 'completed' as const, date: '2 Sep' },
  { label: 'Packed', status: 'completed' as const, date: '3 Sep' },
  { label: 'Shipped', status: 'active' as const, date: '5 Sep' },
  { label: 'Delivered', status: 'pending' as const },
]
const Fit = ({ children, w = 520, s = 0.58 }: { children: React.ReactNode; w?: number; s?: number }) => (
  <div className="relative overflow-hidden" style={{ width: w * s, height: 170 * s }}>
    <div className="absolute left-0 top-0 origin-top-left" style={{ width: w, transform: `scale(${s})` }}>{children}</div>
  </div>
)

export const statusStepperDemos: ComponentDemos = {
  guide: [{
    do: <Fit><StatusStepper title="PO 4502" icon={Package} totalItems={3} steps={STEPS} /></Fit>,
    dont: <Fit><StatusStepper title="PO 4502" icon={Package} totalItems={3} steps={['Order placed by buyer', 'Approved by manager', 'Packed at warehouse', 'Shipped from Dalton', 'Arrived at hub', 'Out for delivery', 'Delivered to store'].map((label, i) => ({ label, status: i < 3 ? 'completed' as const : i === 3 ? 'active' as const : 'pending' as const }))} /></Fit>,
  }],
  a11y: [{
    do: <Fit><StatusStepper title="PO 4502" icon={Package} totalItems={3} steps={STEPS} /></Fit>,
    dont: (
      <div className="flex w-[260px] items-center justify-between px-4 py-6">
        {['#0D9467', '#0D9467', '#2b58a1', '#cbd5e1'].map((c, i) => <span key={i} className="size-5 rounded-full" style={{ background: c }} />)}
      </div>
    ),
  }],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] > div > div:first-child > span:first-child', side: 'top' },
        { target: '[data-anatomy] > div > div:first-child > span:last-child', side: 'top' },
        { target: '[data-anatomy] li:nth-child(1) > :first-child', side: 'bottom' },
        { target: '[data-anatomy] li[aria-current] > :first-child', side: 'top' },
        { target: '[data-anatomy] li:nth-child(4) [class*="text-[14px]"]', side: 'bottom' },
      ],
      view: <div data-anatomy className="w-[520px]"><StatusStepper title="PO 4502" icon={Package} totalItems={3} steps={STEPS} /></div>,
    },
  ],
  preview: <Fit s={0.32}><StatusStepper title="PO 4502" totalItems={3} steps={STEPS} /></Fit>,
}
