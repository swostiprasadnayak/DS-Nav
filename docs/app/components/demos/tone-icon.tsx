'use client'

import React from 'react'
import { ToneIcon, ToneIconTile } from '@navanta-ai/design-system'
import { Sparkle, Truck, Warning, CurrencyDollar, Leaf } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Title = ({ children }: { children: React.ReactNode }) => <span className="text-sm font-semibold">{children}</span>

export const toneIconDemos: ComponentDemos = {
  guide: [{
    do: <div className="flex items-center gap-2.5"><ToneIconTile icon={Sparkle} tone="iris" /><Title>Christy’s picks</Title></div>,
    dont: <div className="flex items-center gap-1.5"><ToneIcon icon={Sparkle} tone="iris" /><ToneIcon icon={Truck} tone="blue" /><ToneIcon icon={Warning} tone="amber" /><ToneIcon icon={CurrencyDollar} tone="green" /><Title>Christy’s picks</Title></div>,
  }],
  a11y: [{
    do: <div className="flex items-center gap-2"><ToneIcon icon={Warning} tone="rose" /><Title>3 late orders</Title></div>,
    dont: <div className="flex items-center gap-2"><ToneIcon icon={Warning} tone="rose" size={28} /></div>,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] > span:first-child', side: 'left' },
        { target: '[data-anatomy] > span:last-child', side: 'right' },
      ],
      view: <div data-anatomy className="flex items-center gap-10"><ToneIcon icon={Leaf} tone="green" size={56} /><ToneIconTile icon={Leaf} tone="green" size={72} iconSize={36} /></div>,
    },
  ],
  preview: <div className="flex gap-2">{(['iris', 'rose', 'blue', 'amber', 'green'] as const).map((t) => <ToneIcon key={t} icon={Sparkle} tone={t} size={22} />)}</div>,
}
