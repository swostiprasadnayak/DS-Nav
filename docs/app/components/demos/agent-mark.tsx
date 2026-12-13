'use client'

import React from 'react'
import { AgentMark } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Named = () => (
  <span className="flex items-center gap-2">
    <AgentMark agent="iris" size="md" />
    <span className="text-sm font-medium">Iris</span>
  </span>
)

export const agentMarkDemos: ComponentDemos = {
  guide: [{
    do: <Named />,
    dont: <span className="flex items-center gap-2"><AgentMark agent="iris" size="xs" /><AgentMark agent="mercer" size="lg" /><AgentMark agent="tova" size="sm" /></span>,
  }],
  a11y: [{
    do: <Named />,
    dont: <AgentMark agent="iris" size="md" />,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] > :first-child', side: 'left' },
        { target: '[data-anatomy] > :last-child', side: 'right' },
      ],
      view: <div data-anatomy className="flex items-center gap-12"><AgentMark agent="iris" size="xl" /><AgentMark size="xl" /></div>,
    },
  ],
  preview: <span className="flex items-center gap-3"><AgentMark agent="atlas" size="lg" /><AgentMark agent="mercer" size="lg" /><AgentMark size="lg" /></span>,
}
