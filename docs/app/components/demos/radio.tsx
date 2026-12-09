'use client'

import React from 'react'
import { Radio } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const Set = ({ name, legend, opts, row }: { name: string; legend?: string; opts: string[]; row?: boolean }) => {
  const body = (
    <div className={row ? 'flex gap-3' : 'flex flex-col gap-3'}>
      {opts.map((o, i) => <Radio key={o} name={name} label={o} defaultChecked={i === 0} />)}
    </div>
  )
  return legend ? (
    <fieldset>
      <legend className="mb-2 text-xs text-muted-foreground">{legend}</legend>
      {body}
    </fieldset>
  ) : body
}

const PLANTS = ['Rincon', 'Calhoun', 'York']
const MANY = ['Rincon', 'Calhoun', 'York', 'Dalton', 'Cartersville', 'Adairsville', 'Chatsworth']

export const radioDemos: ComponentDemos = {
  guide: [
    {
      do: <Set name="g1-do" legend="Ship from" opts={PLANTS} />,
      dont: <Set name="g1-dont" opts={PLANTS} />,
    },
    {
      do: <Set name="g2-do" legend="Ship from" opts={PLANTS} />,
      dont: <Set name="g2-dont" legend="Ship from" opts={MANY} row />,
    },
  ],
  a11y: [
    {
      do: <Set name="a1-do" legend="Ship from" opts={PLANTS} />,
      dont: <Set name="a1-dont" opts={PLANTS} />,
    },
  ],
  anatomy: [
    {
      height: 220,
      markers: [
        { target: '[data-anatomy] input', side: 'left' },
        { target: '[data-anatomy] input + div', side: 'top' },
        { target: '[data-anatomy] label', side: 'right' },
        { target: '[data-anatomy] p', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Radio name="anatomy-radio" label="Ship from Rincon" helperText="2 days" defaultChecked tabIndex={-1} />
        </div>
      ),
    },
  ],
  preview: (
    <div className="flex flex-col gap-2">
      <Radio name="preview-radio" label="Rincon" defaultChecked tabIndex={-1} />
      <Radio name="preview-radio" label="York" tabIndex={-1} />
    </div>
  ),
}
