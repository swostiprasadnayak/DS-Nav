'use client'

import React from 'react'
import { KpiFigureTile } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Row = ({ children }: { children: React.ReactNode }) => <div className="grid w-[300px] grid-cols-2 gap-2">{children}</div>

export const kpiFigureTileDemos: ComponentDemos = {
  guide: [{
    do: <Row><KpiFigureTile label="Spend" value="$1.2M" foot="−4% vs plan" isLead /><KpiFigureTile label="Savings" value="$84k" foot="+12% vs plan" /></Row>,
    dont: <Row><KpiFigureTile label="Spend" value="$1.2M" foot="Spend" /><KpiFigureTile label="Savings" value="$84k" foot="Savings" /></Row>,
  }],
  a11y: [{
    do: <Row><KpiFigureTile label="Late lines" value="38" foot="+5, worse than last week" tone="critical" /><KpiFigureTile label="Savings" value="$84k" foot="+12% vs plan" /></Row>,
    dont: <Row><KpiFigureTile label="Late lines" value="38" foot="This week" tone="critical" /><KpiFigureTile label="Savings" value="$84k" foot="This week" tone="positive" /></Row>,
  }],
  anatomy: [
    {
      height: 240,
      markers: [
        { target: '[data-anatomy] .ds-kpi-figure-tile > span:nth-child(1)', side: 'left' },
        { target: '[data-anatomy] .ds-kpi-figure-tile > span:nth-child(2)', side: 'right' },
        { target: '[data-anatomy] .ds-kpi-figure-tile > span:nth-child(3)', side: 'left' },
      ],
      view: <div data-anatomy className="w-[220px] scale-[1.3]"><KpiFigureTile label="Savings" value="$84k" foot="+12% vs plan" /></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.6]"><Row><KpiFigureTile label="Spend" value="$1.2M" foot="vs plan" isLead /><KpiFigureTile label="Savings" value="$84k" foot="vs plan" /></Row></div>,
}
