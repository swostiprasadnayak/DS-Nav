'use client'

import React from 'react'
import { ProductCell, ToneIconTile } from '@navanta-ai/design-system'
import { Armchair } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const W = ({ children }: { children: React.ReactNode }) => <div style={{ width: 240 }}>{children}</div>
const Mark = () => <ToneIconTile icon={Armchair} tone="amber" />
const noop = () => {}

export const productCellDemos: ComponentDemos = {
  guide: [{
    do: <W><ProductCell code="SKU-48213" name="Oak side table, natural" thumbnail={<Mark />} onOpen={noop} /></W>,
    dont: <W><ProductCell code="Oak side table, natural" thumbnail={<Mark />} onOpen={noop} /></W>,
  }],
  a11y: [{
    do: <W><ProductCell code="SKU-48213" name="Oak side table, natural" thumbnail={<Mark />} href="#" className="[&_a]:underline" /></W>,
    dont: <W><ProductCell code="SKU-48213" name="Oak side table, natural" thumbnail={<Mark />} href="#" className="[&_a]:!no-underline" /></W>,
  }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-product-cell__thumbnail', side: 'left' },
        { target: '[data-anatomy] .ds-product-cell__code', side: 'top' },
        { target: '[data-anatomy] .ds-product-cell__text > span:last-child', side: 'bottom' },
      ],
      view: <div data-anatomy className="scale-[1.8]"><W><ProductCell code="SKU-48213" name="Oak side table, natural" thumbnail={<Mark />} onOpen={noop} /></W></div>,
    },
  ],
  preview: <div className="origin-center scale-[1.1]"><W><ProductCell code="SKU-48213" name="Oak side table" thumbnail={<Mark />} onOpen={noop} /></W></div>,
}
