'use client'

import { Megaphone, Percent, Storefront, Tag, Watch } from '@phosphor-icons/react'
import { ToneIcon, ToneIconTile, type ToneIconTone } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const TONES: readonly ToneIconTone[] = ['iris', 'rose', 'blue', 'amber', 'green']

export function ToneIconDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { Watch } from '@phosphor-icons/react'\nimport { ToneIcon } from '@navanta-ai/design-system'\n\n<ToneIcon icon={Watch} tone="${props.tone}" size={${props.size}} />`
        }
        renderPreview={(props) => <ToneIcon icon={Watch} tone={props.tone as ToneIconTone} size={Number(props.size)} />}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Every tone · 14, 16 and 18px</span>
        <div className="flex flex-wrap items-end gap-8">
          {TONES.map((tone) => (
            <span key={tone} className="flex flex-col items-center gap-2">
              <span className="flex items-end gap-3">
                <ToneIcon icon={Storefront} tone={tone} size={14} />
                <ToneIcon icon={Storefront} tone={tone} size={16} />
                <ToneIcon icon={Storefront} tone={tone} size={18} />
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{tone}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">ToneIconTile · a kind marker at the start of a row</span>
        <div className="flex flex-col gap-3">
          {[
            { icon: Tag, tone: 'amber' as const, name: 'Holiday gifting', kind: 'Promotion' },
            { icon: Megaphone, tone: 'iris' as const, name: 'Spring launch', kind: 'Campaign' },
            { icon: Percent, tone: 'blue' as const, name: 'End of season', kind: 'Clearance' },
          ].map((event) => (
            <span key={event.name} className="flex items-center" style={{ gap: 10 }}>
              <ToneIconTile icon={event.icon} tone={event.tone} />
              <span className="flex flex-col" style={{ gap: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>{event.name}</span>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{event.kind}</span>
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
