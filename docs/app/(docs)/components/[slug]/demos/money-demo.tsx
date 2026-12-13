'use client'

import { Money, type MoneySize, type MoneyWeight } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const ROWS = [
  { id: 'INV-30219', amount: 122700, currency: 'USD' },
  { id: 'INV-30220', amount: 1090000, currency: 'JPY' },
  { id: 'INV-30221', amount: 4980.5, currency: 'EUR' },
  { id: 'INV-30222', amount: null, currency: 'GBP' },
]

export function MoneyDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { Money } from '@navanta-ai/design-system'\n\n<Money amount={122700} currency="USD"${props.size !== 'md' ? ` size="${props.size}"` : ''}${props.weight !== 'regular' ? ` weight="${props.weight}"` : ''}${props.isLoading ? ' isLoading' : ''} />`
        }
        renderPreview={(props) => (
          <Money
            amount={122700}
            currency="USD"
            size={props.size as MoneySize}
            weight={props.weight as MoneyWeight}
            isLoading={Boolean(props.isLoading)}
          />
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">A column of mixed currencies · fractionDigits=2 · one empty</span>
        <div className="flex w-[280px] flex-col gap-2">
          {ROWS.map((row) => (
            <div key={row.id} className="flex items-center justify-between text-[14px]">
              <span className="text-muted-foreground">{row.id}</span>
              <Money amount={row.amount} currency={row.currency} fractionDigits={2} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
