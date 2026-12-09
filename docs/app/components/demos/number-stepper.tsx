'use client'

import React from 'react'
import { NumberStepper } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

function Stepper({ start = '4', suffix, visible = true }: { start?: string; suffix?: string; visible?: boolean }) {
  const [v, setV] = React.useState(start)
  return (
    <div className="flex flex-col gap-1">
      {visible && <span className="px-0.5 text-xs text-muted-foreground">Weeks of cover</span>}
      <NumberStepper label="Weeks of cover" value={v} onChange={setV} step={1} minimum={1} maximum={12} unitSuffix={suffix} />
    </div>
  )
}

export const numberStepperDemos: ComponentDemos = {
  guide: [{ do: <Stepper suffix="wks" />, dont: <Stepper start="4 wks" /> }],
  a11y: [{ do: <Stepper suffix="wks" />, dont: <Stepper suffix="wks" visible={false} /> }],
  anatomy: [
    {
      height: 200,
      markers: [
        { target: '[data-anatomy] .ds-number-stepper > button:first-child', side: 'top' },
        { target: '[data-anatomy] [role=spinbutton]', side: 'bottom' },
        { target: '[data-anatomy] .ds-number-stepper > button:last-child', side: 'top' },
        { target: '[data-anatomy] .ds-number-stepper + span', side: 'right' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Stepper suffix="wks" visible={false} />
        </div>
      ),
    },
  ],
  preview: <Stepper suffix="wks" visible={false} />,
}
