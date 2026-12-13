'use client'

import { PanelInfoGrid } from '@navanta-ai/design-system'
import { Package, Truck, MapPin, CurrencyDollar, Hash, Buildings, CalendarBlank } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

export function PanelInfoGridDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        hideKnobs
        codeTemplate={() => `import { PanelInfoGrid } from '@navanta-ai/design-system'
import { Package, Truck, MapPin, CurrencyDollar } from '@phosphor-icons/react'

export default function Example() {
  return (
    <PanelInfoGrid
      title="Order details"
      rows={[
        { label: 'Order', value: 'ORD-1847', icon: Package },
        { label: 'Carrier', value: 'FedEx', icon: Truck },
        { label: 'Destination', value: 'Austin, TX', icon: MapPin },
        { label: 'Total', value: '$4,980.00', icon: CurrencyDollar },
        { label: 'Tracking', value: 'Open tracking', icon: Truck, link: true, href: '#' },
      ]}
    />
  )
}`}
        renderPreview={() => (
          <div className="w-full max-w-[400px]">
            <PanelInfoGrid
              title="Order details"
              rows={[
                { label: 'Order', value: 'ORD-1847', icon: Package },
                { label: 'Carrier', value: 'FedEx', icon: Truck },
                { label: 'Destination', value: 'Austin, TX', icon: MapPin },
                { label: 'Total', value: '$4,980.00', icon: CurrencyDollar },
                { label: 'Tracking', value: 'Open tracking', icon: Truck, link: true, href: '#' },
              ]}
            />
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          layout=&quot;stacked&quot; · copy, link, source, danger
        </span>
        <div className="w-full max-w-[560px]">
          <PanelInfoGrid
            layout="stacked"
            columns={2}
            title="Order"
            rows={[
              { label: 'Order number', value: 'ORD-1847', icon: Hash, copyValue: 'ORD-1847' },
              { label: 'Supplier', value: 'Globex', icon: Buildings, onSelect: () => {} },
              { label: 'Ship to', value: '1200 Harbor Way, Dock 4, Riverside', icon: MapPin, source: 'From the order' },
              { label: 'Due', value: '12 Mar', icon: CalendarBlank, tone: 'danger' },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
