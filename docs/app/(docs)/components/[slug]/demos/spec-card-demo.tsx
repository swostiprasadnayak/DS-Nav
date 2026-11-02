'use client'

import { Watch } from '@phosphor-icons/react'
import { Pill, SpecCard, SpecList } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const SPEC_ROWS = [
  ['Platform', 'Neutra'],
  ['Sub-category', 'Chronograph'],
  ['Price', '$145.00'],
  ['Launched', null],
  ['Stores carrying it', '38 of 40'],
] as const

function Lead() {
  return (
    <span className="grid flex-none place-items-center rounded-lg" style={{ width: 40, height: 40, background: 'var(--muted)' }}>
      <Watch size={22} weight="duotone" />
    </span>
  )
}

export function SpecCardDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { Pill, SpecCard, SpecList } from '@navanta-ai/design-system'\n\n<SpecCard lead={<Swatch />} title="ES4701" tag={<Pill variant="neutral" size="sm">Core</Pill>} subtitle="Neutra Chronograph Brown Leather">\n  <SpecList rows={[['Platform', 'Neutra'], ['Launched', null] /* left out */]}${props.isRuledAbove ? ' isRuledAbove' : ''} />\n</SpecCard>`
        }
        renderPreview={(props) => (
          <div className="rounded-[10px] border border-border bg-[var(--surface-base)] p-3" style={{ width: 300 }}>
            <SpecCard lead={<Lead />} title="ES4701" tag={<Pill variant="neutral" size="sm">Core</Pill>} subtitle="Neutra Chronograph Brown Leather Watch">
              <SpecList rows={SPEC_ROWS} isRuledAbove={Boolean(props.isRuledAbove)} />
            </SpecCard>
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">SpecList alone · ruled above, under a figure of the page's own</span>
        <div className="flex flex-col gap-2.5 rounded-[10px] border border-border p-3" style={{ width: 300 }}>
          <span style={{ fontSize: 13 }}>61 units over plan at 3 stores</span>
          <SpecList rows={[['Final forecast', '61.37 units'], ['Sales, last 4 weeks', '49 units']]} isRuledAbove />
        </div>
      </div>
    </div>
  )
}
