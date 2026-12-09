'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { Trash } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

/** A still picture of a shown Tooltip, with the DS bubble's own classes. */
function Shown({ tip, named = true }: { tip: string; named?: boolean }) {
  return (
    <span className="relative inline-flex flex-col items-center pt-14">
      <span className="absolute top-0 inline-block w-max max-w-[240px] whitespace-normal rounded-md bg-[var(--surface-inverse,#18181b)] px-3 py-1.5 text-sm text-[var(--surface-inverse-foreground,#fafafa)] shadow-md">{tip}</span>
      <Button size="icon" variant="outline" aria-label={named ? 'Delete' : undefined} tabIndex={-1}><Trash size={16} /></Button>
    </span>
  )
}

export const tooltipDemos: ComponentDemos = {
  guide: [{ do: <Shown tip="Delete" />, dont: <Shown tip="Delete this purchase order and every line on it. You can’t undo this." /> }],
  a11y: [{ do: <Shown tip="Delete" />, dont: <Shown tip="Delete" named={false} /> }],
  anatomy: [
    {
      height: 240,
      markers: [
        { target: '[data-anatomy] button', side: 'left' },
        { target: '[data-anatomy] span.absolute', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[1.8]"><Shown tip="Delete" /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.8]"><Shown tip="Delete" /></div>,
}
