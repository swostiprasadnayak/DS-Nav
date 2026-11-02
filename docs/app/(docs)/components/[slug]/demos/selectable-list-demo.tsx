'use client'

import { useState } from 'react'
import { Avatar, Pill, SelectableList, SelectableListItem, type SelectableListAppearance } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

type SkuEntry = {
  id: string
  sku: string
  context: string
  mode: { label: string; variant: 'info' | 'warning' | 'neutral' }
  isTransferOpportunity: boolean
}

const SKU_ENTRIES: SkuEntry[] = [
  { id: 'sku-1', sku: 'FS5380', context: 'Dallas DC · 120 for 340 needed', mode: { label: 'Short', variant: 'warning' }, isTransferOpportunity: true },
  { id: 'sku-2', sku: 'ES4421', context: 'Reno DC · 80 for 80 needed', mode: { label: 'Covered', variant: 'neutral' }, isTransferOpportunity: false },
  { id: 'sku-3', sku: 'BQ2386', context: 'Memphis DC · 12 for 96 needed', mode: { label: 'Short', variant: 'warning' }, isTransferOpportunity: false },
  { id: 'sku-4', sku: 'CH2600', context: 'Newark DC · 64 for 40 needed', mode: { label: 'Fair share', variant: 'info' }, isTransferOpportunity: true },
  { id: 'sku-5', sku: 'ME3104', context: 'Tacoma DC · 200 for 150 needed', mode: { label: 'Covered', variant: 'neutral' }, isTransferOpportunity: false },
]

function SkuList({ appearance }: { appearance: SelectableListAppearance }) {
  const [selectedId, setSelectedId] = useState<string | null>(SKU_ENTRIES[0].id)
  return (
    <nav aria-label="SKUs" className="flex w-[320px] flex-col overflow-hidden rounded-xl border border-border bg-[var(--surface-base)]">
      <SelectableList
        selectedId={selectedId}
        onSelect={setSelectedId}
        appearance={appearance}
        maxHeight={320}
        footer={`First ${SKU_ENTRIES.length} of 1,204 — search to narrow`}
      >
        {SKU_ENTRIES.map((entry) => (
          <SelectableListItem
            key={entry.id}
            itemId={entry.id}
            primary={entry.sku}
            secondary={entry.context}
            trailing={
              <>
                {entry.isTransferOpportunity && (
                  <Pill size="sm" variant="neutral">
                    Transfer
                  </Pill>
                )}
                <Pill size="sm" variant={entry.mode.variant}>
                  {entry.mode.label}
                </Pill>
              </>
            }
          />
        ))}
      </SelectableList>
    </nav>
  )
}

type StoreEntry = { id: string; name: string; initials: string; place: string; shortUnits: number }

const STORE_ENTRIES: StoreEntry[] = [
  { id: 'store-7485', name: 'Riverside Commons', initials: 'RC', place: '7485 · Woodstock, GA', shortUnits: 14 },
  { id: 'store-8303', name: 'Lakeview Galleria', initials: 'LG', place: '8303 · Bloomington, MN', shortUnits: 9 },
  { id: 'store-7431', name: 'Pine Hill Outlets', initials: 'PH', place: '7431 · Tannersville, PA', shortUnits: 0 },
]

const STORE_LIST_CODE = `import { Avatar, Pill, SelectableList, SelectableListItem } from '@navanta-ai/design-system'

<SelectableList selectedId={selectedId} onSelect={setSelectedId} appearance="inset">
  {stores.map((store, index) => (
    <SelectableListItem
      key={store.id}
      itemId={store.id}
      serialNumber={index + 1}
      leading={<Avatar size="sm" initials={store.initials} />}
      primary={store.name}
      secondary={store.place}
      hasTabularFigures={false}
      trailing={<Pill variant="danger" fill="light">{store.shortUnits} short</Pill>}
      details={<StoreDetails store={store} />}
      detailsLabel={\`Details of \${store.name}\`}
      aria-label={store.name}
    />
  ))}
</SelectableList>`

function StoreList({ hasRowExtras }: { hasRowExtras: boolean }) {
  const [selectedId, setSelectedId] = useState<string | null>(STORE_ENTRIES[0].id)
  return (
    <nav aria-label="Stores" className="flex w-[320px] flex-col overflow-hidden rounded-xl border border-border bg-[var(--surface-base)]">
      <SelectableList selectedId={selectedId} onSelect={setSelectedId} appearance="inset" maxHeight="none">
        {STORE_ENTRIES.map((store, index) => (
          <SelectableListItem
            key={store.id}
            itemId={store.id}
            serialNumber={hasRowExtras ? index + 1 : undefined}
            leading={<Avatar size="sm" initials={store.initials} />}
            primary={store.name}
            secondary={store.place}
            hasTabularFigures={!hasRowExtras}
            trailing={
              store.shortUnits > 0 ? (
                <Pill variant="danger" fill={hasRowExtras ? 'light' : 'soft'}>
                  {store.shortUnits} short
                </Pill>
              ) : undefined
            }
            details={
              hasRowExtras ? (
                <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs tabular-nums">
                  <dt className="text-[var(--text-secondary)]">Store</dt>
                  <dd className="m-0 font-medium">{store.name}</dd>
                  <dt className="text-[var(--text-secondary)]">Number</dt>
                  <dd className="m-0 font-medium">{store.place.split(' · ')[0]}</dd>
                  <dt className="text-[var(--text-secondary)]">Short</dt>
                  <dd className="m-0 font-medium">{store.shortUnits} units</dd>
                </dl>
              ) : undefined
            }
            detailsLabel={`Details of ${store.name}`}
            aria-label={store.name}
          />
        ))}
      </SelectableList>
    </nav>
  )
}

export function SelectableListDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { Pill, SelectableList, SelectableListItem } from '@navanta-ai/design-system'\n\n<nav aria-label="SKUs">\n  <SelectableList selectedId={selectedId} onSelect={setSelectedId}${props.appearance === 'inset' ? ' appearance="inset"' : ''} footer="First 50 of 1,204 — search to narrow">\n    {skus.map((sku) => (\n      <SelectableListItem\n        key={sku.id}\n        itemId={sku.id}\n        primary={sku.code}\n        secondary={sku.context}\n        trailing={<Pill size="sm" variant="warning">Short</Pill>}\n      />\n    ))}\n  </SelectableList>\n</nav>`
        }
        renderPreview={(props) => (
          <SkuList key={String(props.appearance)} appearance={props.appearance === 'inset' ? 'inset' : 'divided'} />
        )}
      />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Serial numbers · details popover · proportional figures
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => STORE_LIST_CODE}
          renderPreview={() => (
            <div className="flex flex-wrap items-start gap-6">
              <StoreList hasRowExtras={false} />
              <StoreList hasRowExtras />
            </div>
          )}
        />
      </div>
    </div>
  )
}
