'use client'

import React from 'react'
import { SelectableList, SelectableListItem } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const SKUS = [['FS5300', 'Over plan at 1 store'], ['FS5307', 'Short at 2 stores'], ['FS5314', 'On plan']]
function List({ items = SKUS, appearance = 'inset' as const }: { items?: string[][]; appearance?: 'inset' | 'divided' }) {
  const [id, setId] = React.useState(items[0][0])
  return (
    <div className="w-[240px] rounded-xl border border-border bg-background p-1">
      <SelectableList aria-label="SKUs" selectedId={id} onSelect={setId} appearance={appearance} maxHeight="none">
        {items.map(([p, s]) => <SelectableListItem key={p} itemId={p} primary={p} secondary={s} />)}
      </SelectableList>
    </div>
  )
}

export const selectableListDemos: ComponentDemos = {
  guide: [{
    do: <List />,
    dont: <List items={[['FS5300 Fossil Grant chronograph, brown leather', 'Over plan at 1 store this week, short at 2 next week'], ['FS5307 Fossil Neutra chronograph, steel', 'Short at 2 stores and late from the supplier']]} />,
  }],
  a11y: [{
    do: <List />,
    dont: (
      <div className="flex w-[240px] flex-col rounded-xl border border-border p-1 text-sm">
        {SKUS.map(([p, s], i) => <div key={p} className="flex flex-col px-2 py-2"><span className={i === 0 ? 'text-[#0087ce]' : ''}>{p}</span><span className="text-xs text-muted-foreground">{s}</span></div>)}
      </div>
    ),
  }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] li:nth-child(2) button', side: 'right' },
        { target: '[data-anatomy] li:nth-child(3) button > span > span:first-child', side: 'left' },
        { target: '[data-anatomy] li:nth-child(3) button > span > span:last-child', side: 'left' },
        { target: '[data-anatomy] [aria-current=true]', side: 'right' },
      ],
      view: <div data-anatomy><List /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><List /></div>,
}
