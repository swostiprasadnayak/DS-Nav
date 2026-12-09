'use client'

import React from 'react'
import { Breadcrumbs } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const ITEMS = [{ label: 'Suppliers', href: '#' }, { label: 'Globex', href: '#' }, { label: 'PO 4502' }]

export const breadcrumbsDemos: ComponentDemos = {
  guide: [{
    do: <Breadcrumbs items={ITEMS} />,
    dont: <div className="w-[260px]"><Breadcrumbs items={[{ label: 'All suppliers and vendors', href: '#' }, { label: 'Globex Manufacturing Corporation', href: '#' }, { label: 'Purchase order 4502' }]} /></div>,
  }],
  a11y: [{
    do: <Breadcrumbs items={ITEMS} />,
    dont: <Breadcrumbs items={[{ label: 'Suppliers', href: '#' }, { label: 'Globex', href: '#' }, { label: 'PO 4502', href: '#' }]} />,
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
