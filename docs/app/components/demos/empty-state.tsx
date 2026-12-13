'use client'

import React from 'react'
import { Button, EmptyState } from '@navanta-ai/design-system'
import { Package, Warning } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const noop = () => {}

export const emptyStateDemos: ComponentDemos = {
  guide: [
    {
      do: <div className="w-[280px]"><EmptyState size="sm" icon={<Package weight="duotone" />} title="No late POs" description="Every PO is on time." /></div>,
      dont: <div className="w-[280px]"><EmptyState size="sm" icon={<Package weight="duotone" />} title="No data" /></div>,
    },
    {
      do: <div className="w-[280px]"><EmptyState size="sm" kind="error" title="Couldn’t load POs" action={<Button variant="outline" size="sm" onClick={noop}>Try again</Button>} /></div>,
      dont: <div className="w-[280px]"><EmptyState size="sm" kind="error" title="Something went wrong" /></div>,
    },
  ],
  a11y: [
    {
      do: <div className="w-[280px]"><EmptyState size="sm" icon={<Package weight="duotone" />} title="No POs match" description="Try fewer filters." link={{ label: 'Clear filters', onClick: noop }} /></div>,
      dont: <div className="w-[280px]"><EmptyState size="sm" icon={<Package weight="duotone" />} title="No POs match" /></div>,
    },
    {
      do: <div className="w-[280px]"><EmptyState size="sm" kind="error" title="Couldn’t load POs" /></div>,
      dont: <div className="w-[280px]"><EmptyState size="sm" icon={<Warning weight="duotone" className="text-destructive" />} title="POs" /></div>,
    },
  ],
  anatomy: [
    {
      height: 380,
      markers: [
        { target: '[data-anatomy] [class*="rounded-[24px]"]', side: 'left' },
        { target: '[data-anatomy] .text-\\[18px\\]', side: 'right' },
        { target: '[data-anatomy] .max-w-sm > div', side: 'left' },
        { target: '[data-anatomy] .underline', side: 'right' },
      ],
      view: (
        <div data-anatomy className="w-[260px]">
          <EmptyState icon={<Package weight="duotone" />} title="No POs match" description="Try fewer filters." link={{ label: 'Clear filters', onClick: noop }} />
        </div>
      ),
    },
  ],
  preview: <div className="w-[200px] origin-center scale-[0.6]"><EmptyState size="sm" icon={<Package weight="duotone" />} title="No late POs" /></div>,
}
