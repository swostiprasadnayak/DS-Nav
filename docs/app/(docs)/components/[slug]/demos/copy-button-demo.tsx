'use client'

import { CopyButton, type CopyButtonSize } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const VALUE = 'ORD-1847'

export function CopyButtonDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { CopyButton } from '@navanta-ai/design-system'\n\n<span className="inline-flex items-center gap-1">\n  ${VALUE}\n  <CopyButton value="${VALUE}"${props.isNamed ? ' label="order number"' : ''}${props.size !== 'sm' ? ` size="${props.size}"` : ''}${props.disabled ? ' disabled' : ''} />\n</span>`
        }
        renderPreview={(props) => (
          <span className="inline-flex items-center gap-1 text-[14px] text-foreground">
            {VALUE}
            <CopyButton
              value={VALUE}
              label={props.isNamed ? 'order number' : undefined}
              size={props.size as CopyButtonSize}
              disabled={Boolean(props.disabled)}
            />
          </span>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">In a record field · in a long value</span>
        <div className="flex flex-wrap items-start gap-10">
          <span className="flex flex-col gap-1">
            <span className="text-[13px] text-muted-foreground">Tracking</span>
            <span className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground">
              TRK-55012
              <CopyButton value="TRK-55012" label="tracking number" size="md" />
            </span>
          </span>
          <span className="flex w-[200px] items-start gap-1 text-[14px] text-foreground">
            <span className="min-w-0 [overflow-wrap:anywhere]">SHIP-2026-11-0042-NORTH-DOCK-07</span>
            <CopyButton value="SHIP-2026-11-0042-NORTH-DOCK-07" label="shipment reference" />
          </span>
        </div>
      </div>
    </div>
  )
}
