'use client'

import { ProductCell, ToneIconTile } from '@navanta-ai/design-system'
import { Armchair, Lamp } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const noop = () => {}

export function ProductCellDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { ProductCell } from '@navanta-ai/design-system'\n\n<ProductCell\n  code="SKU-48213"\n  name="Oak side table, natural"\n  thumbnail={<ToneIconTile icon={Armchair} tone="amber" />}${props.link === 'href' || props.link === 'both' ? `\n  href="/items/48213"` : ''}${props.link === 'onOpen' || props.link === 'both' ? `\n  onOpen={openItem}` : ''}${props.isLoading ? '\n  isLoading' : ''}\n/>`
        }
        renderPreview={(props) => (
          <div style={{ width: 260 }}>
            <ProductCell
              code="SKU-48213"
              name="Oak side table, natural"
              thumbnail={<ToneIconTile icon={Armchair} tone="amber" />}
              href={props.link === 'href' || props.link === 'both' ? '#' : undefined}
              onOpen={props.link === 'onOpen' || props.link === 'both' ? noop : undefined}
              isLoading={Boolean(props.isLoading)}
            />
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Photo that fails · plain code · long text cut</span>
        <div className="flex flex-wrap items-center gap-10">
          <div style={{ width: 220 }}><ProductCell code="SKU-50117" name="Brass floor lamp" imageSrc="data:image/png;base64,broken" onOpen={noop} /></div>
          <div style={{ width: 220 }}><ProductCell code="SKU-50118" name="Linen shade" thumbnail={<ToneIconTile icon={Lamp} tone="blue" />} /></div>
          <div style={{ width: 180 }}><ProductCell code="SKU-48213-NATURAL-OAK-LARGE" name="Oak side table with two drawers, natural, large" thumbnail={<ToneIconTile icon={Armchair} tone="amber" />} onOpen={noop} /></div>
        </div>
      </div>
    </div>
  )
}
