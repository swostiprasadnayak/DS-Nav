'use client'

import React from 'react'
import { Chip } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function Row({ items, colourOnly }: { items: [string, number?][]; colourOnly?: boolean }) {
  const [on, setOn] = React.useState<string[]>([items[0][0]])
  return (
    <div role="group" aria-label="Quick filters" className="flex flex-wrap gap-2">
      {items.map(([l, n]) => (
        <Chip key={l} selected={on.includes(l)} count={n} onClick={() => setOn((o) => (o.includes(l) ? o.filter((x) => x !== l) : [...o, l]))}
          className={colourOnly ? '!border-[var(--border-default)] ' + (on.includes(l) ? '!bg-[#dbeafe]' : '') : undefined}>{l}</Chip>
      ))}
    </div>
  )
}

export const chipDemos: ComponentDemos = {
  guide: [{ do: <Row items={[['Late', 12], ['Mine', 4], ['Rincon', 9]]} />, dont: <Row items={[['Show only the late orders'], ['Orders assigned to me']]} /> }],
  a11y: [{ do: <Row items={[['Late', 12], ['Mine', 4]]} />, dont: <Row items={[['Late', 12], ['Mine', 4]]} colourOnly /> }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] button > span:first-child', side: 'left' },
        { target: '[data-anatomy] button', side: 'top' },
        { target: '[data-anatomy] button > span:last-child', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[2]"><Chip selected variant="danger" icon={<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="5" fill="currentColor" /></svg>} count={12}>Late</Chip></div>,
    },
  ],
  preview: <div className="flex gap-1.5"><Chip selected count={12} tabIndex={-1}>Late</Chip><Chip tabIndex={-1}>Mine</Chip></div>,
}
