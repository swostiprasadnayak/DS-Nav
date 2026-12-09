'use client'

import { useState } from 'react'
import { PickSelect } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

type Tier = 'A' | 'B' | 'C'
const TIER_OPTIONS = [
  { value: 'A' as const, label: 'Tier A' },
  { value: 'B' as const, label: 'Tier B' },
  { value: 'C' as const, label: 'Tier C' },
]

export function TierPick({ initiallyPicked }: { initiallyPicked: Tier[] }) {
  const [pickedTiers, setPickedTiers] = useState<Tier[]>(initiallyPicked)
  return (
    <PickSelect
      label="Store tier"
      everyOptionLabel="All tiers"
      severalPickedLabel={(pickedCount) => `${pickedCount} tiers`}
      options={TIER_OPTIONS}
      picked={pickedTiers}
      onPickedChange={setPickedTiers}
      minWidth={120}
    />
  )
}

export function PickSelectDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={() =>
          `import { PickSelect } from '@navanta-ai/design-system'\n\n<PickSelect\n  label="Store tier"\n  everyOptionLabel="All tiers"\n  severalPickedLabel={(count) => \`\${count} tiers\`}\n  options={tierOptions}\n  picked={pickedTiers}\n  onPickedChange={setPickedTiers}\n  minWidth={120}\n/>`
        }
        renderPreview={() => <TierPick initiallyPicked={[]} />}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Nothing picked · one picked · several picked elsewhere (a column's filter)</span>
        <div className="flex flex-wrap items-center gap-4">
          <TierPick initiallyPicked={[]} />
          <TierPick initiallyPicked={['B']} />
          <TierPick initiallyPicked={['A', 'C']} />
        </div>
      </div>
    </div>
  )
}
