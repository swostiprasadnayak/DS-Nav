'use client'

import React from 'react'
import { ChristySuggestions, type SuggestionOption } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const OPTS: SuggestionOption[] = [
  { label: 'Expedite via Globex', detail: '+$120 freight · arrives Fri', credit: 'Recommended', creditColor: '#10b981' },
  { label: 'Wait for primary vendor', detail: 'No added cost · arrives next Wed' },
]
const MANY: SuggestionOption[] = ['Expedite via Globex', 'Wait for primary vendor', 'Split shipment', 'Cancel the line', 'Ask the buyer'].map((label) => ({ label, detail: 'See details' }))

function Pick({ options, confirm }: { options: SuggestionOption[]; confirm: string }) {
  const [i, setI] = React.useState(0)
  return <div className="w-[300px]"><ChristySuggestions mode="selection" options={options} selectedIdx={i} onSelect={setI} onConfirm={() => {}} confirmLabel={confirm} /></div>
}

export const christySuggestionsDemos: ComponentDemos = {
  guide: [{ do: <Pick options={OPTS} confirm="Expedite" />, dont: <Pick options={MANY} confirm="Confirm choice" /> }],
  a11y: [{ do: <Pick options={OPTS} confirm="Expedite" />, dont: <Pick options={OPTS} confirm="Confirm choice" /> }],
  anatomy: [
    {
      height: 420,
      markers: [
        { target: '[data-anatomy] > div > div:first-child', side: 'left' },
        { target: '[data-anatomy] label', side: 'right' },
        { target: '[data-anatomy] > div > button, [data-anatomy] button:last-of-type', side: 'left' },
      ],
      view: <div data-anatomy className="w-[300px]"><ChristySuggestions mode="selection" options={OPTS} selectedIdx={0} onSelect={() => {}} onConfirm={() => {}} confirmLabel="Expedite" /></div>,
    },
  ],
  preview: <div className="w-[260px] origin-center scale-[0.55]"><ChristySuggestions mode="selection" options={OPTS} selectedIdx={0} onSelect={() => {}} onConfirm={() => {}} confirmLabel="Expedite" /></div>,
}
