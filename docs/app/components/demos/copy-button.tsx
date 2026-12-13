'use client'

import React from 'react'
import { CopyButton } from '@navanta-ai/design-system'
import { Copy } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Value = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 text-[14px] text-foreground">{children}</span>
)

export const copyButtonDemos: ComponentDemos = {
  guide: [{
    do: <Value>ORD-1847<CopyButton value="ORD-1847" label="order number" /></Value>,
    dont: <Value>12 Mar 2026<CopyButton value="12 Mar 2026" label="date" /></Value>,
  }],
  a11y: [{
    do: <Value>ORD-1847<CopyButton value="ORD-1847" label="order number" className="ring-2 ring-ring" tabIndex={-1} /></Value>,
    dont: <Value>ORD-1847<span className="inline-flex p-1 text-muted-foreground"><Copy size={12} /></span></Value>,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-copy-button svg', side: 'top' },
        { target: '[data-anatomy] .ds-copy-button', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[2.5]"><Value>ORD-1847<CopyButton value="ORD-1847" label="order number" className="ring-1 ring-border" tabIndex={-1} /></Value></div>,
    },
  ],
  preview: <div className="origin-center scale-[1.4]"><Value>ORD-1847<CopyButton value="ORD-1847" label="order number" tabIndex={-1} /></Value></div>,
}
