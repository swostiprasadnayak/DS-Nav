'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { Funnel } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

export const filterBuilderWindowDemos: ComponentDemos = {
  guide: [
    {
      do: <Button size="sm" variant="outline"><Funnel size={14} />Filters · 2</Button>,
      dont: <Button size="icon-sm" variant="ghost"><Funnel size={14} /></Button>,
    },
  ],
  preview: <Button size="sm" variant="outline" tabIndex={-1}><Funnel size={14} />Filters · 2</Button>,
}
