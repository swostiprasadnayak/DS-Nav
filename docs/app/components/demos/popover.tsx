'use client'

import React from 'react'
import { Button, MenuItem, Popover } from '@navanta-ai/design-system'
import { DotsThree, Funnel } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const noop = () => {}

/** An open Popover in the page flow; it doesn't take focus. */
function Open({ named = true, long = false }: { named?: boolean; long?: boolean }) {
  return (
    <div className="h-[170px]">
      <Popover
        open
        onOpenChange={noop}
        initialFocus="none"
        label="Filters"
        trigger={({ triggerProps }) =>
          named
            ? <Button size="sm" variant="outline" {...triggerProps} tabIndex={-1}><Funnel size={14} />Filters</Button>
            : <Button size="icon-sm" variant="ghost" {...triggerProps} tabIndex={-1}><DotsThree size={16} /></Button>}
      >
        {long
          ? <div className="w-[200px] p-2 text-xs text-muted-foreground">Region, plant, store tier, supplier, buyer, SKU group, ship week, status, PO age, owner…</div>
          : <div className="flex flex-col"><MenuItem title="Open only" /><MenuItem title="Late" /><MenuItem title="Mine" /></div>}
      </Popover>
    </div>
  )
}

export const popoverDemos: ComponentDemos = {
  guide: [{ do: <Open />, dont: <Open long /> }],
  a11y: [{ do: <Open />, dont: <Open named={false} /> }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] button', side: 'left' },
        { target: '[data-anatomy] [role=dialog]', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[1.3]"><Open /></div>,
    },
  ],
  preview: <div className="origin-top scale-[0.6]"><Open /></div>,
}
