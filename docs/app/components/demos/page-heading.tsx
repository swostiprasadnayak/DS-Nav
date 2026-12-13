'use client'

import React from 'react'
import { Button, PageHeading } from '@navanta-ai/design-system'
import { UploadSimple } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Upload = () => (
  <Button variant="outline" size="sm" iconLeft={<UploadSimple />} tabIndex={-1}>
    Upload a document
  </Button>
)

export const pageHeadingDemos: ComponentDemos = {
  guide: [{
    do: <div className="w-[380px]"><PageHeading title="Supply gaps" actions={<Upload />} /></div>,
    dont: <div className="w-[300px]"><PageHeading title="Here are all the supply gaps we found for you this week" subtitle="Lines short this week." /></div>,
  }],
  a11y: [{
    do: <PageHeading title="Supply gaps" />,
    dont: <PageHeading title="SUPPLY GAPS" />,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] svg', side: 'left' },
        { target: '[data-anatomy] h2', side: 'top' },
        { target: '[data-anatomy] button', side: 'bottom' },
      ],
      view: <div data-anatomy className="w-[360px] scale-[1.3]"><PageHeading title="Supply gaps" actions={<Upload />} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.75]"><PageHeading title="Supply gaps" /></div>,
}
