'use client'

import React from 'react'
import { AGENT_PROFILES, AgentNameTag } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const agentNameTagDemos: ComponentDemos = {
  guide: [{
    do: <AgentNameTag agent="mercer" />,
    dont: <AgentNameTag agent="iris" name="Late" mark="none" />,
  }],
  a11y: [{
    do: <AgentNameTag agent="mercer" />,
    dont: <span aria-hidden="true" className="inline-block size-3 rounded-full" style={{ background: AGENT_PROFILES.mercer.tint?.body }} />,
  }],
  anatomy: [
    {
      height: 160,
      markers: [
        { target: '[data-anatomy] svg', side: 'left' },
        { target: '[data-anatomy] .truncate', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[2]"><AgentNameTag agent="mercer" /></div>,
    },
  ],
  preview: <span className="flex flex-wrap gap-2"><AgentNameTag agent="atlas" /><AgentNameTag agent="mercer" /><AgentNameTag agent="tova" /></span>,
}
