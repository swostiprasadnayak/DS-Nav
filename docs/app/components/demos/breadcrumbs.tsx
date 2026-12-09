'use client'

import React from 'react'
import { Breadcrumbs } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const ITEMS = [{ label: 'Suppliers', href: '#' }, { label: 'Globex', href: '#' }, { label: 'PO 4502' }]

const Caret = () => <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 4l4 4-4 4" /></svg>
/** A hand-built trail where every crumb, the current page too, looks and acts like a link. */
const AllLinks = () => (
  <ol className="m-0 flex list-none items-center gap-2.5 p-0 text-sm text-muted-foreground">
    {['Suppliers', 'Globex', 'PO 4502'].map((l, i) => (
      <li key={l} className="inline-flex items-center gap-2.5">{i > 0 && <Caret />}<span className="underline underline-offset-2">{l}</span></li>
    ))}
  </ol>
)

export const breadcrumbsDemos: ComponentDemos = {
  guide: [{
    do: <Breadcrumbs items={ITEMS} />,
    dont: <div className="w-[260px]"><Breadcrumbs items={[{ label: 'All suppliers and vendors', href: '#' }, { label: 'Globex Manufacturing Corporation', href: '#' }, { label: 'Purchase order 4502' }]} /></div>,
  }],
  a11y: [{
    do: <Breadcrumbs items={ITEMS} />,
    // Hand-drawn: the component always shows the last crumb as plain text, so it can't make this mistake.
    dont: <AllLinks />,
  }],
  anatomy: [
    {
      height: 180,
      markers: [
        { target: '[data-anatomy] li:first-child a', side: 'top' },
        { target: '[data-anatomy] li[aria-hidden]', side: 'bottom' },
        { target: '[data-anatomy] [aria-current]', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[1.8]"><Breadcrumbs items={ITEMS} /></div>,
    },
  ],
  preview: <Breadcrumbs items={[{ label: 'Suppliers' }, { label: 'Globex' }]} />,
}
