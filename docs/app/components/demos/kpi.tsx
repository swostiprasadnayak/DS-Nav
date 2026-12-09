'use client'

import React from 'react'
import { KpiStatCard } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children, w = 240 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>

export const kpiDemos: ComponentDemos = {
  guide: [{
    do: <W><KpiStatCard title="Open orders" value="1,240" change="+8% vs last week" trend="up" /></W>,
    dont: <W><KpiStatCard title="Total number of open orders this week (units)" value="1,240" /></W>,
  }],
  a11y: [{
    do: <W><KpiStatCard title="Late orders" value="38" change="+5 vs last week" trend="down" /></W>,
    dont: <W><div className="rounded-[8px] bg-card p-4 shadow-sm"><p className="text-[14px] font-semibold">Late orders</p><p className="text-[24px] font-semibold text-[#dc2626]">38</p></div></W>,
  }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] p', side: 'left' },
        { target: '[data-anatomy] [class*="text-[24px]"]', side: 'left' },
        { target: '[data-anatomy] [class*="h-[30px]"]', side: 'right' },
      ],
      view: <div data-anatomy><W w={300}><KpiStatCard title="Open orders" value="1,240" change="+8% vs last week" trend="up" /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><W><KpiStatCard title="Open orders" value="1,240" change="+8%" trend="up" /></W></div>,
}
