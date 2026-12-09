'use client'

import { useState } from 'react'
import { Storefront, Tag, Watch } from '@phosphor-icons/react'
import {
  Button,
  FILTER_COMPARISON,
  FilterBuilderWindow,
  type FilterCondition,
  type FilterField,
  type FilterSavedEntry,
} from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const FIELDS: FilterField[] = [
  {
    key: 'brand',
    label: 'Brand',
    icon: Tag,
    group: 'Product',
    options: [
      { value: 'north', label: 'Northline', note: '120 SKUs' },
      { value: 'meridian', label: 'Meridian', note: '84 SKUs' },
    ],
  },
  {
    key: 'platform',
    label: 'Platform',
    icon: Watch,
    group: 'Product',
    options: [
      { value: 'analog', label: 'Analog' },
      { value: 'digital', label: 'Digital' },
      { value: 'hybrid', label: 'Hybrid' },
    ],
  },
  {
    key: 'store',
    label: 'Store',
    icon: Storefront,
    group: 'Location',
    options: [
      { value: '7485', label: 'Riverside Mall', caption: '7485 · Woodstock, GA' },
      { value: '8303', label: 'Lakeside Center', caption: '8303 · Bloomington, MN' },
    ],
  },
]
const FIGURES = [{ key: 'sales', label: 'Sales' }]
const LIST_OPTIONS = [
  { value: 'sku', label: 'SKU' },
  { value: 'style', label: 'Style' },
]
const TABLE_OPTIONS = [{ value: 'store', label: 'Store' }]

function describe(condition: FilterCondition): string {
  const field = FIELDS.find((candidate) => candidate.key === condition.field)
  if (!field) return `${FIGURES.find((figure) => figure.key === condition.field)?.label ?? condition.field} > ${condition.value}`
  const labels = condition.values.map((value) => field.options.find((option) => option.value === value)?.label ?? value)
  return `${field.label} ${condition.comparison === FILTER_COMPARISON.IsNot ? 'is not' : 'is'} ${labels.join(' or ')}`
}

export function FilterBuilderExample({ startConditions = [] }: { startConditions?: FilterCondition[] }) {
  const [homePosition, setHomePosition] = useState<{ x: number; y: number } | null>(null)
  const [conditions, setConditions] = useState<FilterCondition[]>(startConditions)
  const [listValue, setListValue] = useState('sku')
  const [saved, setSaved] = useState<(FilterSavedEntry & { conditions: FilterCondition[] })[]>([])
  const [loadedId, setLoadedId] = useState<number | null>(null)
  const ready = conditions.filter((condition) => condition.field && (condition.values.length > 0 || condition.value.trim() !== ''))
  const loaded = saved.find((entry) => entry.id === loadedId)
  const signature = (rows: readonly FilterCondition[]) => rows.map(describe).join('|')
  return (
    <>
      <Button
        variant="outline"
        data-filter-builder-trigger=""
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          setHomePosition((current) => (current ? null : { x: box.left, y: box.bottom + 8 }))
        }}
      >
        Filters
      </Button>
      {homePosition && (
        <FilterBuilderWindow
          homePosition={homePosition}
          onClose={() => setHomePosition(null)}
          fields={FIELDS}
          figures={FIGURES}
          quickFieldKeys={['brand', 'platform', 'store']}
          conditions={conditions}
          onConditionsChange={setConditions}
          panes={{
            list: { label: 'List', note: `${ready.length ? 12 : 370} in it`, value: listValue, options: LIST_OPTIONS, onChange: setListValue },
            table: { label: 'Table', note: 'for the one picked', value: 'store', options: TABLE_OPTIONS, onChange: () => undefined },
            swapDisabledReason: 'Swap needs SKUs in the table',
          }}
          saved={{
            entries: saved,
            loadedId,
            isLoadedEdited: Boolean(loaded) && signature(loaded?.conditions ?? []) !== signature(ready),
            canSave: ready.length > 0,
            suggestName: () => ready.map(describe).join(' · ').slice(0, 60),
            onSave: (name) => {
              const id = Math.max(0, ...saved.map((entry) => entry.id)) + 1
              setSaved([...saved, { id, name, description: ready.map(describe).join(' · '), conditions: ready }])
              setLoadedId(id)
            },
            onUpdate: () => setSaved(saved.map((entry) => (entry.id === loadedId ? { ...entry, conditions: ready, description: ready.map(describe).join(' · ') } : entry))),
            onUse: (id) => {
              setLoadedId(id)
              setConditions(saved.find((entry) => entry.id === id)?.conditions ?? [])
            },
            onForget: (id) => {
              setSaved(saved.filter((entry) => entry.id !== id))
              if (id === loadedId) setLoadedId(null)
            },
          }}
          createWithAi={{ label: 'Create your own with the assistant', onCreate: () => undefined }}
        />
      )}
    </>
  )
}

const USAGE = `import { FilterBuilderWindow } from '@navanta-ai/design-system'

{homePosition && (
  <FilterBuilderWindow
    homePosition={homePosition}
    onClose={closeFilters}
    fields={fields}
    figures={figures}
    quickFieldKeys={['brand', 'platform', 'store']}
    conditions={conditions}
    onConditionsChange={setConditions}
    panes={{ list, table, onSwap, swapDisabledReason: 'Swap needs SKUs in the table' }}
    saved={{ entries, loadedId, isLoadedEdited, canSave, suggestName, onSave, onUpdate, onUse, onForget }}
    createWithAi={{ label: 'Create your own with Iris', onCreate: openAssistant }}
    triggerSelector="[data-filters-trigger]"
  />
)}`

export function FilterBuilderWindowDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} hideKnobs defaultChildren="" codeTemplate={() => USAGE} renderPreview={() => <FilterBuilderExample />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Empty (quick-start chips) · two rows joined by “And” and a figure row (drag the heading; double-click sends it home; Save to keep it)
        </span>
        <div className="flex flex-wrap items-start gap-4">
          <FilterBuilderExample />
          <FilterBuilderExample
            startConditions={[
              { id: 1, field: 'brand', comparison: FILTER_COMPARISON.Is, value: '', values: ['north'] },
              { id: 2, field: 'platform', comparison: FILTER_COMPARISON.IsNot, value: '', values: ['analog', 'digital'] },
              { id: 3, field: 'sales', comparison: FILTER_COMPARISON.MoreThan, value: '20', values: [] },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
