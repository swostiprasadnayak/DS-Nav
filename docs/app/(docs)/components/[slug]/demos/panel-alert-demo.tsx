'use client'

import { Button, PanelAlert } from '@navanta-ai/design-system'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

type AlertType = 'danger' | 'warning' | 'info' | 'success' | 'cancelled' | 'neutral'

const COPY: Record<AlertType, { title: string; description: string }> = {
  danger: {
    title: 'Payment failed',
    description: 'The card on file was declined during capture.',
  },
  warning: {
    title: 'Shipment delayed',
    description: 'Carrier reported a weather hold in transit.',
  },
  info: {
    title: 'Tracking enabled',
    description: 'Live tracking updates will appear here as they arrive.',
  },
  success: {
    title: 'Delivered on time',
    description: 'The order arrived within the promised window.',
  },
  cancelled: {
    title: 'Order cancelled',
    description: 'This order was cancelled before fulfilment.',
  },
  neutral: {
    title: 'Prices held until Friday',
    description: 'Quotes after that need a new review.',
  },
}

export function PanelAlertDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <ComponentPreview
      meta={meta}
      codeTemplate={(props) => {
        const type = (props.type as AlertType) || 'warning'
        const c = COPY[type] ?? COPY.warning
        return `import { Button, PanelAlert } from '@navanta-ai/design-system'
import { ArrowCounterClockwise } from '@phosphor-icons/react'

export default function Example() {
  return (
    <PanelAlert
      type="${type}"
      title="${c.title}"
      description="${c.description}"
    />
  )
}

// A done bar: no description, an Undo at the end
<PanelAlert
  type="success"
  title="Approved"
  action={<Button variant="outline" size="sm" iconLeft={<ArrowCounterClockwise size={14} />} onClick={undo}>Undo</Button>}
/>`
      }}
      renderPreview={(props) => {
        const type = (props.type as AlertType) || 'warning'
        const c = COPY[type] ?? COPY.warning
        return (
          <div className="flex w-full max-w-[400px] flex-col gap-3">
            <PanelAlert
              type={type}
              title={c.title}
              description={c.description}
            />
            <PanelAlert
              type="success"
              title="Approved"
              action={<Button variant="outline" size="sm" iconLeft={<ArrowCounterClockwise size={14} />} onClick={() => {}}>Undo</Button>}
            />
          </div>
        )
      }}
    />
  )
}
