'use client'

import React, { useState } from 'react'
import { ReasonPicker, Textarea, type ReasonPickerProps } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const REASONS = ['Price too high', 'Already covered', 'Other']

/** A picker that keeps its own reason and note, for the static pages. */
function Picker({ initial = '', initialNote = '', ...props }: Omit<ReasonPickerProps, 'reasons' | 'value' | 'onChange'> & { initial?: string; initialNote?: string }) {
  const [value, setValue] = useState(initial)
  const [note, setNote] = useState(initialNote)
  return <ReasonPicker {...props} reasons={REASONS} value={value} onChange={setValue} note={note} onNoteChange={setNote} />
}

export const reasonPickerDemos: ComponentDemos = {
  guide: [
    {
      do: <div className="w-[240px]"><Picker initial="Other" initialNote="Buyer asked to wait" /></div>,
      dont: <div className="w-[240px]"><Textarea label="Reason" placeholder="Why are you rejecting this?" rows={2} /></div>,
    },
  ],
  a11y: [
    {
      do: <div className="w-[240px]"><Picker isRequired error="Pick a reason" /></div>,
      dont: <div className="w-[240px]"><Picker isRequired error /></div>,
    },
  ],
  anatomy: [
    {
      height: 300,
      markers: [
        { target: '[data-anatomy] .ds-reason-picker__label', side: 'left' },
        { target: '[data-anatomy] [role="combobox"]', side: 'right' },
        { target: '[data-anatomy] input', side: 'left' },
        { target: '[data-anatomy] .ds-reason-picker__error', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="w-[220px] scale-[1.4]">
          <Picker initial="Other" error="Say why" />
        </div>
      ),
    },
  ],
  preview: (
    <div className="w-[220px]">
      <Picker initial="Already covered" />
    </div>
  ),
}
