'use client'

import React from 'react'
import { AgentMascot } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const agentMascotDemos: ComponentDemos = {
  guide: [{
    do: <div className="flex items-center gap-2"><AgentMascot mascot="atlas" size={40} /><span className="text-sm font-semibold">Atlas</span></div>,
    dont: <div className="flex items-end gap-1"><AgentMascot mascot="atlas" size={40} /><AgentMascot mascot="mercer" size={40} /><AgentMascot mascot="iris" size={40} /><AgentMascot mascot="christy" size={40} /></div>,
  }],
  a11y: [{
    do: <div className="flex items-center gap-2"><AgentMascot mascot="atlas" size={40} /><span className="text-sm font-semibold">Atlas</span></div>,
    dont: <div className="flex items-center gap-2"><AgentMascot mascot="atlas" size={40} /></div>,
  }],
  anatomy: [
    {
      height: 240,
      markers: [
        { target: '[data-anatomy] > :first-child', side: 'left' },
        { target: '[data-anatomy] > :last-child', side: 'right' },
      ],
      view: <div data-anatomy className="flex items-end gap-12"><AgentMascot mascot="atlas" size={56} /><AgentMascot mascot="atlas" variant="full" size={150} /></div>,
    },
  ],
  preview: <AgentMascot mascot="atlas" size={56} />,
}
