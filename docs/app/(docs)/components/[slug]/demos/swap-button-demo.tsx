'use client'

import { useState } from 'react'
import { SwapButton } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const SWAP_LABEL = 'Swap the list and the table'

export function SwapPair({ canSwap }: { canSwap: boolean }) {
  const [isSwapped, setIsSwapped] = useState(false)
  const cards = isSwapped ? ['Stores', 'SKUs'] : ['SKUs', 'Stores']
  return (
    <div className="flex items-start" style={{ gap: 16 }}>
      {cards.map((cardName, index) => (
        <div
          key={cardName}
          className="relative rounded-xl bg-[var(--surface-base)] p-4 text-sm font-semibold"
          style={{ width: 200, height: 96, boxShadow: '0 0 1px rgba(0,0,0,0.25), 0 1px 4px rgba(0,0,0,0.06)' }}
        >
          {cardName}
          {index === 0 && (
            <SwapButton canSwap={canSwap} onSwap={() => setIsSwapped((current) => !current)} label={SWAP_LABEL} disabledReason="Swap needs SKUs in the table" />
          )}
        </div>
      ))}
    </div>
  )
}

export function SwapButtonDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { SwapButton } from '@navanta-ai/design-system'\n\n<SwapButton\n  canSwap={${props.canSwap}}\n  onSwap={swapListAndTable}\n  label="${SWAP_LABEL}"\n  disabledReason="Swap needs SKUs in the table"${props.placement === 'inline' ? '\n  placement="inline"' : ''}\n/>`
        }
        renderPreview={(props) =>
          props.placement === 'inline' ? (
            <span className="flex items-center gap-2 text-sm font-semibold">
              <SwapButton placement="inline" canSwap={Boolean(props.canSwap)} onSwap={() => undefined} label={SWAP_LABEL} disabledReason="Swap needs SKUs in the table" />
              Stores
            </span>
          ) : (
            <SwapPair key={String(props.canSwap)} canSwap={Boolean(props.canSwap)} />
          )
        }
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Enabled (click: the arrows turn once; not under reduced motion) · disabled (hover for the reason)</span>
        <div className="flex flex-wrap items-center gap-6">
          <SwapButton placement="inline" canSwap onSwap={() => undefined} label={SWAP_LABEL} disabledReason="" />
          <SwapButton placement="inline" canSwap={false} onSwap={() => undefined} label={SWAP_LABEL} disabledReason="Swap needs SKUs in the table" />
        </div>
      </div>
    </div>
  )
}
