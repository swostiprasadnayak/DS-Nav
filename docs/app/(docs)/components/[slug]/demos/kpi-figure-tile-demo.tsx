'use client'

import { KpiFigureTile, type KpiFigureTileTone } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

export function KpiFigureTileDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { KpiFigureTile } from '@navanta-ai/design-system'\n\n<KpiFigureTile\n  label="Short SKUs"\n  value="12"\n  foot="4 store lines open · 0 with no DC stock"${props.tone !== 'neutral' ? `\n  tone="${props.tone}"` : ''}${props.isLead ? '\n  isLead' : ''}${props.isOpenable ? '\n  onOpen={openShortSkus}' : ''}${props.isLoading ? '\n  isLoading' : ''}\n/>`
        }
        renderPreview={(props) => (
          <div style={{ width: 300 }}>
            <KpiFigureTile
              label="Short SKUs"
              value="12"
              foot="4 store lines open · 0 with no DC stock"
              tone={props.tone as KpiFigureTileTone}
              isLead={Boolean(props.isLead)}
              isLoading={Boolean(props.isLoading)}
              onOpen={props.isOpenable ? () => undefined : undefined}
            />
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">A row: the lead tile, each tone, openable (hover and Tab to it), loading</span>
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
          <KpiFigureTile isLead label="Gap to plan" value="-$1.2M" foot="Both axes, this quarter" tone="warning" />
          <KpiFigureTile label="Auto-released lines" value="1.5K" foot="DC covers every store · no review needed" tone="positive" onOpen={() => undefined} />
          <KpiFigureTile label="Unmet demand" value="5 units" foot="Carries to next week" onOpen={() => undefined} />
          <KpiFigureTile label="Short SKUs" value="" foot="" isLoading onOpen={() => undefined} />
        </div>
      </div>
    </div>
  )
}
