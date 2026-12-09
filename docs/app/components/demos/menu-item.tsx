'use client'

import React from 'react'
import { MenuItem, MenuItemRadio, MenuSeparator } from '@navanta-ai/design-system'
import { Copy, Trash, PencilSimple } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Menu = ({ children }: { children: React.ReactNode }) => (
  <div role="menu" aria-label="Row actions" className="flex w-[220px] flex-col rounded-[10px] border border-border bg-background p-2 shadow-[var(--shadow-menu)]">{children}</div>
)

export const menuItemDemos: ComponentDemos = {
  guide: [{
    do: <Menu><MenuItem leading={<PencilSimple size={16} />} title="Rename" /><MenuItem leading={<Copy size={16} />} title="Duplicate" /><MenuSeparator /><MenuItem leading={<Trash size={16} />} title="Delete" /></Menu>,
    dont: <Menu><MenuItem leading={<Trash size={16} />} title="Delete" /><MenuItem leading={<PencilSimple size={16} />} title="Rename" /><MenuItem leading={<Copy size={16} />} title="Duplicate" /></Menu>,
  }],
  a11y: [{
    do: <Menu><MenuItemRadio appearance="option" title="Week" isSelected /><MenuItemRadio appearance="option" title="Month" isSelected={false} /></Menu>,
    dont: <Menu><MenuItem title={<span className="text-[#59349c]">Week</span>} /><MenuItem title="Month" /></Menu>,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] [role=menuitem] svg', side: 'left' },
        { target: '[data-anatomy] [role=menuitem] > span:nth-child(2) > span:first-child', side: 'top' },
        { target: '[data-anatomy] [role=menuitem] > span:nth-child(2) > span:last-child', side: 'right' },
      ],
      view: <div data-anatomy className="scale-[1.5]"><Menu><MenuItem leading={<Copy size={16} />} title="Duplicate" description="Makes a draft copy" /></Menu></div>,
    },
  ],
  preview: <div className="origin-center scale-[0.75]"><Menu><MenuItem leading={<Copy size={16} />} title="Duplicate" /><MenuItem leading={<Trash size={16} />} title="Delete" /></Menu></div>,
}
