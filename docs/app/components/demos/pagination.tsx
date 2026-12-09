'use client'

import React from 'react'
import { Pagination } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function Pager({ range = true, size = 'sm' as 'sm' | 'md' }) {
  const [p, setP] = React.useState(3)
  return (
    <div className="flex items-center gap-3">
      {range && <span className="text-xs text-muted-foreground">{(p - 1) * 20 + 1}–{p * 20} of 312</span>}
      <Pagination total={312} pageSize={20} page={p} onChange={setP} size={size} showEdges={false} />
    </div>
  )
}

export const paginationDemos: ComponentDemos = {
  guide: [{ do: <Pager />, dont: <Pager range={false} /> }],
  a11y: [{
    do: <Pager range={false} />,
    dont: (
      <div className="flex items-center gap-1 text-xs">
        {[1, 2, 3, 4].map((n) => <span key={n} className={`flex size-7 items-center justify-center ${n === 3 ? 'text-[#0087ce]' : ''}`}>{n}</span>)}
      </div>
    ),
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [aria-label="Previous page"]', side: 'bottom' },
        { target: '[data-anatomy] [aria-label="Page 1"]', side: 'top' },
        { target: '[data-anatomy] [aria-current=page]', side: 'bottom' },
        { target: '[data-anatomy] li span.tracking-widest', side: 'top' },
        { target: '[data-anatomy] [aria-label="Next page"]', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[1.3]"><Pagination total={200} pageSize={20} page={5} onChange={() => {}} size="sm" /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.8]"><Pagination total={60} pageSize={20} page={2} onChange={() => {}} size="sm" /></div>,
}
