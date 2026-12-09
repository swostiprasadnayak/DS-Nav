'use client'

import React from 'react'
import { PageHeading } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

export const pageHeadingDemos: ComponentDemos = {
  guide: [{
    do: <PageHeading title="Supply gaps" subtitle="Lines short this week." />,
    dont: <div className="w-[300px]"><PageHeading title="Here are all the supply gaps we found for you this week" subtitle="Lines short this week." /></div>,
  }],
  a11y: [{
    do: <PageHeading title="Supply gaps" subtitle="Lines short this week." />,
    dont: <PageHeading title="SUPPLY GAPS" subtitle="LINES SHORT THIS WEEK." />,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] svg', side: 'left' },
        { target: '[data-anatomy] h2', side: 'top' },
        { target: '[data-anatomy] p', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[1.5]"><PageHeading title="Supply gaps" subtitle="Lines short this week." /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.75]"><PageHeading title="Supply gaps" subtitle="Lines short this week." /></div>,
}
