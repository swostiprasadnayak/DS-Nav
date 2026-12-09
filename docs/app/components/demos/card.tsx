'use client'

import React from 'react'
import { Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Demand = ({ w = 280 }: { w?: number }) => (
  <Card style={{ width: w }}>
    <CardHeader>
      <CardTitle>Demand this week</CardTitle>
      <CardDescription data-part="desc">Rincon, all SKUs</CardDescription>
      <CardAction><Button size="sm" variant="outline" tabIndex={-1}>Open</Button></CardAction>
    </CardHeader>
    <CardContent data-part="content" className="text-sm">1,240 units · up 8%</CardContent>
  </Card>
)

export const cardDemos: ComponentDemos = {
  guide: [{
    do: <Demand w={260} />,
    dont: (
      <Card style={{ width: 260 }}>
        <CardHeader><CardTitle>Demand</CardTitle></CardHeader>
        <CardContent><Card><CardContent className="text-sm">1,240 units</CardContent></Card></CardContent>
      </Card>
    ),
  }],
  a11y: [{
    do: <Demand w={260} />,
    dont: <div role="button" tabIndex={-1} className="cursor-pointer"><Card style={{ width: 260 }}><CardHeader><CardTitle>Demand this week</CardTitle></CardHeader><CardContent className="text-sm">1,240 units</CardContent></Card></div>,
  }],
  anatomy: [
    {
      height: 280,
      markers: [
        { target: '[data-anatomy] h3', side: 'left' },
        { target: '[data-anatomy] [data-part=desc]', side: 'left' },
        { target: '[data-anatomy] button', side: 'right' },
        { target: '[data-anatomy] [data-part=content]', side: 'left' },
      ],
      view: <div data-anatomy><Demand w={340} /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.55]"><Demand /></div>,
}
