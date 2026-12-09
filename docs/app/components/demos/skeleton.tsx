'use client'

import React from 'react'
import { Skeleton, SkeletonGroup } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Card = () => (
  <div className="flex w-[240px] items-start gap-3">
    <Skeleton variant="circular" />
    <div className="flex-1"><Skeleton variant="text" count={3} /></div>
  </div>
)

export const skeletonDemos: ComponentDemos = {
  guide: [{ do: <SkeletonGroup label="Loading supplier"><Card /></SkeletonGroup>, dont: <div className="w-[240px]"><Skeleton variant="rounded" height={64} /></div> }],
  a11y: [{ do: <SkeletonGroup label="Loading supplier"><Card /></SkeletonGroup>, dont: <Card /> }],
  anatomy: [
    {
      height: 260,
      markers: [
        { target: '[data-anatomy] .rounded-full', side: 'left' },
        { target: '[data-anatomy] .flex-1 > div:first-child', side: 'right' },
        { target: '[data-anatomy] .rounded-lg', side: 'right' },
      ],
      view: (
        <div data-anatomy className="flex w-[260px] flex-col gap-4">
          <Card />
          <Skeleton variant="rounded" height={64} />
        </div>
      ),
    },
  ],
  preview: <div className="origin-center scale-[0.7]"><Card /></div>,
}
