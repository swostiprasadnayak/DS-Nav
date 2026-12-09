'use client'

import React from 'react'
import { Dropzone } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div className="w-[280px]">{children}</div>
const noop = () => {}

export const dropzoneDemos: ComponentDemos = {
  guide: [
    {
      do: <W><Dropzone label="Drop the price list here" description="CSV or XLSX, up to 10 MB" accept=".csv,.xlsx" onFilesAdded={noop} /></W>,
      dont: <W><Dropzone label="Upload files" onFilesAdded={noop} /></W>,
    },
  ],
  a11y: [
    {
      do: <W><Dropzone label="Drop the price list here" description="CSV or XLSX, up to 10 MB" onFilesAdded={noop} /></W>,
      dont: <W><Dropzone label="Upload files" onFilesAdded={noop} /></W>,
    },
  ],
  anatomy: [
    {
      height: 280,
      markers: [
        { target: '[data-anatomy] [role=button]', side: 'left' },
        { target: '[data-anatomy] [role=button] svg', side: 'right' },
        { target: '[data-anatomy] [role=button] span.font-medium', side: 'right' },
        { target: '[data-anatomy] [role=button] span.text-muted-foreground', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="w-[300px] scale-[1.3]">
          <Dropzone label="Drop the price list here" description="CSV or XLSX, up to 10 MB" onFilesAdded={noop} />
        </div>
      ),
    },
  ],
  preview: <div className="w-[180px] origin-center scale-[0.8]"><Dropzone label="Drop a file" onFilesAdded={noop} /></div>,
}
