'use client'

import React from 'react'
import { AppliedFilterBar } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function Bar({ labels, appearance = 'default' }: { labels: string[]; appearance?: 'default' | 'pill' }) {
  const [on, setOn] = React.useState(labels)
  const reset = () => setOn(labels)
  return (
    <div className="w-[320px]">
      <AppliedFilterBar
        aria-label="Filters on"
        appearance={appearance}
        chips={on.map((l) => ({ id: l, label: l, onRemove: () => setOn((o) => o.filter((x) => x !== l)) }))}
        onClearAll={() => setOn([])}
      />
      {on.length === 0 && <button type="button" onClick={reset} className="px-4 py-3 text-xs text-muted-foreground underline">Reset</button>}
    </div>
  )
}

export const appliedFilterBarDemos: ComponentDemos = {
  guide: [{ do: <Bar labels={['Store is Rincon', 'Late']} />, dont: <Bar labels={['Rincon', 'Yes']} /> }],
  a11y: [{ do: <Bar labels={['Store is Rincon']} appearance="pill" />, dont: <Bar labels={['Rincon']} appearance="pill" /> }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=group] > span:first-child', side: 'bottom' },
        { target: '[data-anatomy] [role=group] > span:nth-child(2)', side: 'top' },
        { target: '[data-anatomy] [aria-label^=Remove]', side: 'bottom' },
        { target: '[data-anatomy] [role=group] > button:last-child', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[1.25]"><Bar labels={['Store is Rincon']} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.7]"><Bar labels={['Store is Rincon']} /></div>,
}
