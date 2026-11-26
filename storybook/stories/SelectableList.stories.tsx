import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Avatar,
  Pill,
  SelectableList,
  SelectableListItem,
  type SelectableListProps,
} from '@navanta-ai/design-system'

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

type StoreEntry = { id: string; name: string; initials: string; place: string; shortUnits: number }

const STORE_ENTRIES: StoreEntry[] = [
  { id: 'store-7485', name: 'Riverside Commons', initials: 'RC', place: '7485 · Woodstock, GA', shortUnits: 14 },
  { id: 'store-8303', name: 'Lakeview Galleria', initials: 'LG', place: '8303 · Bloomington, MN', shortUnits: 9 },
  { id: 'store-7431', name: 'Pine Hill Outlets', initials: 'PH', place: '7431 · Tannersville, PA', shortUnits: 0 },
]

const skuRows = SKU_ENTRIES.map((entry) => (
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
))

function storeRows({ hasRowExtras }: { hasRowExtras: boolean }) {
  return STORE_ENTRIES.map((store, index) => (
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
  ))
}

/** SelectableList is controlled; keep the selection in local state so a click moves it. */
function StatefulSelectableList(props: SelectableListProps) {
  const [selectedId, setSelectedId] = useState(props.selectedId)
  useEffect(() => setSelectedId(props.selectedId), [props.selectedId])
  return (
    <nav aria-label="List" className="flex w-[320px] flex-col overflow-hidden rounded-xl border border-border bg-[var(--surface-base)]">
      <SelectableList
        {...props}
        selectedId={selectedId}
        onSelect={(itemId) => {
          setSelectedId(itemId)
          props.onSelect(itemId)
        }}
      />
    </nav>
  )
}

const meta = {
  title: 'Components/SelectableList',
  component: SelectableList,
  subcomponents: { SelectableListItem },
  args: {
    selectedId: SKU_ENTRIES[0].id,
    onSelect: fn(),
    appearance: 'divided',
    maxHeight: 320,
    footer: `First ${SKU_ENTRIES.length} of 1,204 — search to narrow`,
    shouldDeferSelection: false,
    children: skuRows,
  },
  argTypes: {
    appearance: { control: 'inline-radio', options: ['divided', 'inset'] },
    selectedId: { control: 'select', options: [null, ...SKU_ENTRIES.map((entry) => entry.id)] },
    children: { control: false },
  },
  render: (args) => <StatefulSelectableList {...args} />,
} satisfies Meta<typeof SelectableList>

export default meta
type Story = StoryObj<typeof meta>

export const Divided: Story = {}
export const Inset: Story = { args: { appearance: 'inset' } }
export const NothingSelected: Story = { args: { selectedId: null } }
export const WithoutFooter: Story = { args: { footer: undefined } }

export const StoresInset: Story = {
  args: {
    appearance: 'inset',
    selectedId: STORE_ENTRIES[0].id,
    maxHeight: 'none',
    footer: undefined,
    children: storeRows({ hasRowExtras: false }),
  },
  argTypes: { selectedId: { control: 'select', options: [null, ...STORE_ENTRIES.map((store) => store.id)] } },
}

/** Serial numbers, proportional figures and an info button that opens the row's details. */
export const StoresWithSerialNumbersAndDetails: Story = {
  args: {
    appearance: 'inset',
    selectedId: STORE_ENTRIES[0].id,
    maxHeight: 'none',
    footer: undefined,
    children: storeRows({ hasRowExtras: true }),
  },
  argTypes: { selectedId: { control: 'select', options: [null, ...STORE_ENTRIES.map((store) => store.id)] } },
}

export const ExceptionAndAllRow: Story = {
  args: {
    selectedId: 'all',
    footer: undefined,
    children: [
      <SelectableListItem key="all" itemId="all" primary="All SKUs" secondary="1,204 across 6 DCs" isPrimaryEmphasized />,
      <SelectableListItem
        key="fs5380"
        itemId="sku-1"
        primary="FS5380"
        primaryColor="var(--text-danger-vivid)"
        secondary="Dallas DC · 220 short"
        trailing={<Pill size="sm" variant="danger">Exception</Pill>}
      />,
      ...skuRows.slice(1),
    ],
  },
}
