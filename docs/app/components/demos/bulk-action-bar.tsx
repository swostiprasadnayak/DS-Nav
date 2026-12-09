'use client'

import React from 'react'
import { BulkActionBar, Button } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="w-[300px] overflow-hidden rounded-lg border border-border">{children}</div>
const noop = () => {}

export const bulkActionBarDemos: ComponentDemos = {
  guide: [{
    do: <W><BulkActionBar selectedLabel="3 selected" onClear={noop}><Button size="sm" tabIndex={-1}>Approve</Button></BulkActionBar></W>,
    dont: <W><BulkActionBar selectedLabel="3 selected"><Button size="sm" tabIndex={-1}>Approve</Button><Button size="sm" tabIndex={-1}>Hold</Button><Button size="sm" tabIndex={-1}>Move</Button></BulkActionBar></W>,
  }],
  a11y: [{
    do: <W><BulkActionBar selectedLabel="3 selected" onClear={noop}><Button size="sm" tabIndex={-1}>Approve 3</Button></BulkActionBar></W>,
    dont: <W><BulkActionBar selectedLabel="3 selected" onClear={noop}><Button size="sm" tabIndex={-1}>Go</Button></BulkActionBar></W>,
  }],
  anatomy: [
    {
      height: 180,
      markers: [
        { target: '[data-anatomy] > div > div > span:first-child', side: 'top' },
        { target: '[data-anatomy] button:first-of-type', side: 'bottom' },
        { target: '[data-anatomy] button:last-of-type', side: 'top' },
      ],
      view: <div data-anatomy className="scale-[1.3]"><W><BulkActionBar selectedLabel="3 selected" onClear={noop}><Button size="sm" tabIndex={-1}>Approve</Button></BulkActionBar></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.7]"><W><BulkActionBar selectedLabel="3 selected" onClear={noop}><Button size="sm" tabIndex={-1}>Approve</Button></BulkActionBar></W></div>,
}
