'use client'

import React from 'react'
import { Trend } from '../../(docs)/components/[slug]/demos/editable-figure-demo'
import type { ComponentDemos } from './types'

export const editableFigureDemos: ComponentDemos = {
  guide: [{ do: <Trend />, dont: <button type="button" className="text-[15px] font-semibold tabular-nums">×0.91</button> }],
  a11y: [{ do: <Trend />, dont: <span className="cursor-pointer text-[15px] font-semibold tabular-nums">×0.91</span> }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-editable-figure > button', side: 'left' },
        { target: '[data-anatomy] .ds-editable-figure__note', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[2]"><Trend /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.9]"><Trend /></div>,
}
