'use client'

import React from 'react'
import { Button, PanelAlert } from '@navanta-ai/design-system'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="flex w-[280px] flex-col gap-2">{children}</div>
const noop = () => {}
const undo = <Button variant="outline" size="sm" iconLeft={<ArrowCounterClockwise size={14} />} onClick={noop}>Undo</Button>

export const panelAlertDemos: ComponentDemos = {
  guide: [
    {
      do: <W><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York or push the date." /></W>,
      dont: (
        <W>
          <PanelAlert type="warning" title="Short 120 units" description="Check stock." />
          <PanelAlert type="info" title="Promo next week" description="Demand may rise." />
          <PanelAlert type="success" title="Supplier confirmed" description="On 12 Mar." />
        </W>
      ),
    },
    {
      do: <W><PanelAlert type="success" title="Approved" action={undo} /></W>,
      dont: <W><PanelAlert type="success" title="Approved" description="The order was approved and sent to the supplier, who will confirm the ship week." action={undo} /></W>,
    },
  ],
  a11y: [{
    do: <W><PanelAlert type="danger" title="Blocked: no carrier" description="Book a carrier to ship." /></W>,
    dont: <W><PanelAlert type="danger" title="Heads up" description="See below." /></W>,
  }],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] svg', side: 'left' },
        { target: '[data-anatomy] .font-semibold', side: 'top' },
        { target: '[data-anatomy] p', side: 'bottom' },
        { target: '[data-anatomy] button', side: 'right' },
      ],
      view: <div data-anatomy className="w-[300px] scale-[1.3]"><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York." action={<Button variant="outline" size="sm" onClick={noop}>Move</Button>} /></div>,
    },
  ],
  preview: <div className="w-[200px] origin-center scale-[0.8]"><PanelAlert type="warning" title="Short 120 units" description="Move 120 from York." /></div>,
}
