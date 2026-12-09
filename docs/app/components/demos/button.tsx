'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { CaretDown, Plus, Sparkle, Trash } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Row = ({ children }: { children: React.ReactNode }) => <div className="flex items-center gap-2">{children}</div>
const Note = ({ children }: { children: React.ReactNode }) => <div className="mt-1.5 text-[12px] text-[var(--text-secondary)]">{children}</div>
const Bubble = ({ children }: { children: React.ReactNode }) => (
  <span className="mb-1.5 rounded-md bg-[#161616] px-2 py-1 text-[11px] text-white">{children}</span>
)

export const buttonDemos: ComponentDemos = {
  guide: [
    {
      do: <Row><Button variant="outline" size="sm">Cancel</Button><Button size="sm">Save</Button></Row>,
      dont: <Row><Button size="sm">Save</Button><Button size="sm">Send</Button><Button size="sm">Export</Button></Row>,
    },
    {
      do: <Button size="sm">Send request</Button>,
      dont: <Button size="sm">Click here to send this request</Button>,
    },
    {
      do: <Button variant="christy" size="sm" iconLeft={<Sparkle weight="fill" />}>Draft with Christy</Button>,
      dont: <Button variant="christy" size="sm">Save</Button>,
    },
  ],
  a11y: [
    {
      do: (
        <div className="flex flex-col items-center">
          <Bubble>Delete row</Bubble>
          <Button variant="outline" size="icon" aria-label="Delete row"><Trash size={16} /></Button>
        </div>
      ),
      dont: <Button variant="outline" size="icon" tabIndex={-1}><Trash size={16} /></Button>,
    },
    {
      do: <Button variant="outline" size="sm" className="ring-2 ring-ring ring-offset-2 ring-offset-background">Save</Button>,
      dont: <Button variant="outline" size="sm">Save</Button>,
    },
    {
      do: <div className="flex flex-col items-center"><Button size="sm" disabled>Send</Button><Note>Add a supplier first</Note></div>,
      dont: <Button size="sm" disabled>Send</Button>,
    },
  ],
  anatomy: [
    {
      markers: [
        { target: '[data-anatomy] > button', side: 'left' },
        { target: '[data-anatomy] > button > span:nth-child(1)', side: 'top' },
        { target: '[data-part="label"]', side: 'bottom' },
        { target: '[data-anatomy] > button > span:nth-child(3)', side: 'top' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Button variant="outline" iconLeft={<Plus />} iconRight={<CaretDown />} tabIndex={-1}>
            <span data-part="label">Add item</span>
          </Button>
        </div>
      ),
    },
    {
      markers: [
        { target: '[data-anatomy] > button', side: 'left' },
        { target: '[data-anatomy] > button > svg', side: 'top' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Button variant="outline" size="icon" aria-label="Add" tabIndex={-1}><Plus size={16} /></Button>
        </div>
      ),
    },
  ],
  preview: <Row><Button variant="outline" size="sm">Cancel</Button><Button size="sm">Save</Button></Row>,
}
