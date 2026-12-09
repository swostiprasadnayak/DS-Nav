'use client'

import React from 'react'
import { SwapButton } from '@navanta-ai/design-system'
import { SwapPair } from '../../(docs)/components/[slug]/demos/swap-button-demo'
import type { ComponentDemos } from './types'

const L = 'Swap the list and the table'
const noop = () => {}

export const swapButtonDemos: ComponentDemos = {
  guide: [
    {
      do: <span className="flex items-center gap-2 text-sm font-semibold">SKUs<SwapButton placement="inline" canSwap onSwap={noop} label={L} disabledReason="" />Stores</span>,
      dont: <span className="flex items-center gap-6 text-sm font-semibold"><SwapButton placement="inline" canSwap onSwap={noop} label={L} disabledReason="" /><span>SKUs</span><span>Stores</span></span>,
    },
  ],
  a11y: [
    {
      do: (
        <span className="flex flex-col items-start gap-1 text-sm">
          <span className="flex items-center gap-2 font-semibold">SKUs<SwapButton placement="inline" canSwap={false} onSwap={noop} label={L} disabledReason="Swap needs SKUs in the table" />Stores</span>
          <span className="text-xs text-muted-foreground">Swap needs SKUs in the table</span>
        </span>
      ),
      dont: <span className="flex items-center gap-2 text-sm font-semibold">SKUs<SwapButton placement="inline" canSwap={false} onSwap={noop} label={L} disabledReason="Swap needs SKUs in the table" />Stores</span>,
    },
  ],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-swap-button', side: 'left' },
        { target: '[data-anatomy] .ds-swap-button svg', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[2.5]"><SwapButton placement="inline" canSwap onSwap={noop} label={L} disabledReason="" /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><SwapPair canSwap /></div>,
}
