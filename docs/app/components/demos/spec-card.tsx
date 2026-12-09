'use client'

import React from 'react'
import { Pill, SpecCard, SpecList, ToneIconTile } from '@navanta-ai/design-system'
import { Watch } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Box = ({ children }: { children: React.ReactNode }) => <div className="w-[260px] rounded-xl border border-border bg-popover p-3 shadow-sm">{children}</div>
const Good = () => (
  <SpecCard lead={<ToneIconTile icon={Watch} tone="blue" />} title="FS5300" tag={<Pill size="sm">New</Pill>} subtitle="Grant chronograph">
    <SpecList isRuledAbove rows={[['Supplier', 'Globex'], ['Lead time', '21 days'], ['On hand', '1,240']]} />
  </SpecCard>
)

export const specCardDemos: ComponentDemos = {
  guide: [{
    do: <Box><Good /></Box>,
    dont: <Box><SpecCard lead={<ToneIconTile icon={Watch} tone="blue" />} title="FS5300" subtitle="Grant chronograph"><p className="text-xs text-muted-foreground">This watch is made by Globex and takes about 21 days to arrive. We have 1,240 on hand across all stores right now.</p></SpecCard></Box>,
  }],
  a11y: [{
    do: <Box><Good /></Box>,
    dont: <Box><SpecCard title="FS5300" subtitle="Grant chronograph"><div className="flex flex-col gap-1 text-xs"><span>Globex</span><span>21 days</span><span>1,240</span></div></SpecCard></Box>,
  }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] .rounded-full', side: 'left' },
        { target: '[data-anatomy] span[style*="font-weight: 600"]', side: 'top' },
        { target: '[data-anatomy] span.truncate', side: 'right' },
        { target: '[data-anatomy] dl', side: 'left' },
      ],
      view: <div data-anatomy className="scale-[1.2]"><Box><Good /></Box></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><Box><Good /></Box></div>,
}
