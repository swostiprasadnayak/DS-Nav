'use client'

import React from 'react'
import { Button, TextLinkButton } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const noop = () => {}

export const textLinkButtonDemos: ComponentDemos = {
  guide: [
    {
      do: <div className="flex items-center gap-3 text-sm"><TextLinkButton onClick={noop}>SKU 4402-A</TextLinkButton><span className="text-muted-foreground">1,240 units</span></div>,
      dont: <div className="flex items-center gap-3 text-sm"><span>SKU 4402-A</span><span className="text-muted-foreground">1,240 units</span><Button size="sm" variant="ghost">View details</Button></div>,
    },
  ],
  a11y: [
    {
      do: <TextLinkButton onClick={noop} className="underline">SKU 4402-A</TextLinkButton>,
      dont: <TextLinkButton onClick={noop} className="!no-underline focus-visible:!outline-none">SKU 4402-A</TextLinkButton>,
    },
  ],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] > div:first-child button', side: 'top' },
        { target: '[data-anatomy] > div:last-child button', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="flex scale-[2] flex-col gap-3">
          <div><TextLinkButton onClick={noop} className="underline" tabIndex={-1}>SKU 4402-A</TextLinkButton></div>
          <div className="w-[120px]"><TextLinkButton onClick={noop} title="Rincon cross-dock, bay 4" tabIndex={-1}>Rincon cross-dock, bay 4</TextLinkButton></div>
        </div>
      ),
    },
  ],
  preview: <TextLinkButton onClick={noop} tabIndex={-1}>SKU 4402-A</TextLinkButton>,
}
