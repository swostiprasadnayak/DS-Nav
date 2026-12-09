'use client'

import React from 'react'
import { Toast } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

const noop = () => {}
const T = (p: React.ComponentProps<typeof Toast>) => <div className="w-[300px]"><Toast duration={1e9} onClose={noop} {...p} /></div>

export const toastDemos: ComponentDemos = {
  guide: [{ do: <T type="success" title="PO 4502 approved" />, dont: <T type="success" title="Success!" /> }],
  a11y: [{
    do: <T type="error" title="PO 4502 not sent" message="The supplier portal is down. Try again." />,
    dont: <T type="error" title="Error" message="Something went wrong while processing your request. The operation could not be completed at this time. Please contact your administrator if the problem persists." />,
  }],
  anatomy: [
    {
      height: 240,
      markers: [
        { target: '[data-anatomy] [role=alert] > span', side: 'left' },
        { target: '[data-anatomy] .font-semibold', side: 'top' },
        { target: '[data-anatomy] .opacity-90', side: 'bottom' },
        { target: '[data-anatomy] button', side: 'right' },
      ],
      view: <div data-anatomy className="w-[300px] scale-[1.4]"><Toast type="success" title="PO 4502 approved" message="Sent to Rincon." duration={1e9} onClose={noop} /></div>,
    },
  ],
  preview: <div className="w-[220px] origin-center scale-[0.8]"><Toast type="success" title="PO 4502 approved" duration={1e9} onClose={noop} /></div>,
}
