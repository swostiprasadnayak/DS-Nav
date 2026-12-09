'use client'

import React from 'react'
import { Textarea } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children, w = 260 }: { children: React.ReactNode; w?: number }) => <div style={{ width: w }}>{children}</div>
const noop = () => {}
const LONG = 'Two units crushed under the wrap, found at the tailgate. Driver signed for them. Photos sent to the carrier.'

export const textareaDemos: ComponentDemos = {
  guide: [
    {
      do: <W><Textarea label="Damage note" placeholder="Two units crushed, found at the tailgate…" /></W>,
      dont: <W><Textarea placeholder="Describe the damage, where it was found, who signed for it and whether photos were taken" /></W>,
    },
    {
      do: <W><Textarea label="Damage note" value={LONG} onChange={noop} /></W>,
      dont: <W><Textarea label="Damage note" value={LONG} onChange={noop} className="!h-10 resize-none overflow-auto" /></W>,
    },
  ],
  a11y: [
    {
      do: <W><Textarea label="Reason" placeholder="e.g. Supplier short-shipped" /></W>,
      dont: <W><Textarea placeholder="Reason" /></W>,
    },
    {
      do: <W><Textarea label="Reason" error="Add a reason before you move the date." /></W>,
      dont: <W><Textarea label="Reason" error /></W>,
    },
  ],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] label', side: 'left' },
        { target: '[data-anatomy] textarea', side: 'right' },
        { target: '[data-anatomy] p', side: 'left' },
      ],
      view: (
        <div data-anatomy className="w-[220px] scale-[1.5]">
          <Textarea label="Note" defaultValue="Driver signed for both." helperText="Seen by the next shift" tabIndex={-1} />
        </div>
      ),
    },
  ],
  preview: <div className="w-[170px]"><Textarea placeholder="Add a note…" tabIndex={-1} /></div>,
}
