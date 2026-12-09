'use client'

import { useState } from 'react'
import { PickPopover, type PickPopoverOption } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const STORES = [
  { id: 'store-7485', name: 'Riverside Mall · 7485', place: 'Woodstock, GA · Tier AA', initials: 'RM' },
  { id: 'store-8303', name: 'Lakeside Center · 8303', place: 'Bloomington, MN · Tier A', initials: 'LC' },
  { id: 'store-7431', name: 'Hilltop Outlets · 7431', place: 'Tannersville, PA · Tier A', initials: 'HO' },
  { id: 'store-7419', name: 'Harbor Commons · 7419', place: 'Smithfield, NC · Tier B', initials: 'HC' },
] as const

function StoreMark({ initials }: { initials: string }) {
  return (
    <span className="inline-grid size-7 shrink-0 place-items-center rounded-full bg-[var(--muted)] text-[11px] font-semibold text-[var(--text-secondary)]">
      {initials}
    </span>
  )
}

const STORE_OPTIONS: PickPopoverOption[] = STORES.map((store) => ({
  value: store.id,
  label: store.name,
  caption: store.place,
  leading: <StoreMark initials={store.initials} />,
}))

export function StorePicker({ isStatic }: { isStatic?: boolean }) {
  const [storeId, setStoreId] = useState<string>(STORES[0].id)
  const store = STORES.find((candidate) => candidate.id === storeId) ?? STORES[0]
  return (
    <PickPopover
      options={isStatic ? STORE_OPTIONS.slice(0, 1) : STORE_OPTIONS}
      value={storeId}
      onPick={setStoreId}
      label="Change the store"
      searchLabel="Search store"
      listLabel="stores"
      noMatchLabel="No store matches"
    >
      <StoreMark initials={store.initials} />
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 1 }}>
        <span className="truncate" style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{store.name}</span>
        <span className="truncate" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{store.place}</span>
      </span>
    </PickPopover>
  )
}

const USAGE = `import { PickPopover } from '@navanta-ai/design-system'

<PickPopover
  options={stores.map((store) => ({ value: store.id, label: store.name, caption: store.place, leading: <StoreAvatar store={store} /> }))}
  value={storeId}
  onPick={setStoreId}
  label="Change the store"
  searchLabel="Search store"
  listLabel="stores"
  noMatchLabel="No store matches"
>
  <StoreAvatar store={current} />
  <span>…name over place…</span>
</PickPopover>`

export function PickPopoverDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} hideKnobs defaultChildren="" codeTemplate={() => USAGE} renderPreview={() => <StorePicker />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Several options (hover, Tab, press, open) · one option: the box only names it
        </span>
        <div className="flex flex-wrap items-start gap-4">
          <StorePicker />
          <StorePicker isStatic />
        </div>
      </div>
    </div>
  )
}
