import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  FILTER_COMPARISON,
  FilterBuilderWindow,
  type FilterBuilderSaved,
  type FilterBuilderWindowProps,
  type FilterCondition,
  type FilterField,
  type FilterSavedEntry,
} from '@navanta-ai/design-system'
import { Storefront, Tag, Truck } from '@phosphor-icons/react'

const FIELDS: FilterField[] = [
  {
    key: 'brand',
    label: 'Brand',
    icon: Tag,
    group: 'Product',
    options: [
      { value: 'oakridge', label: 'Oakridge', note: '120 SKUs' },
      { value: 'meridian', label: 'Meridian', note: '84 SKUs' },
      { value: 'stonepath', label: 'Stonepath', note: '46 SKUs' },
    ],
  },
  {
    key: 'category',
    label: 'Category',
    icon: Truck,
    group: 'Product',
    options: [
      { value: 'hardwood', label: 'Hardwood' },
      { value: 'carpet', label: 'Carpet' },
      { value: 'tile', label: 'Tile' },
    ],
  },
  {
    key: 'store',
    label: 'Store',
    icon: Storefront,
    group: 'Location',
    options: [
      { value: '12', label: 'Store 12', caption: '12 · Austin, TX' },
      { value: '18', label: 'Store 18', caption: '18 · Dallas, TX' },
      { value: '31', label: 'Store 31', caption: '31 · Denver, CO' },
    ],
  },
]
const FIGURES = [
  { key: 'sales', label: 'Sales' },
  { key: 'onHand', label: 'On hand' },
]
const LIST_OPTIONS = [
  { value: 'sku', label: 'SKU' },
  { value: 'style', label: 'Style' },
]
const TABLE_OPTIONS = [{ value: 'store', label: 'Store' }]

const STARTING_CONDITIONS: FilterCondition[] = [
  { id: 1, field: 'brand', comparison: FILTER_COMPARISON.Is, value: '', values: ['oakridge'] },
  { id: 2, field: 'category', comparison: FILTER_COMPARISON.IsNot, value: '', values: ['carpet', 'tile'] },
  { id: 3, field: 'sales', comparison: FILTER_COMPARISON.MoreThan, value: '20', values: [] },
]

function describe(condition: FilterCondition): string {
  const field = FIELDS.find((candidate) => candidate.key === condition.field)
  if (!field) return `${FIGURES.find((figure) => figure.key === condition.field)?.label ?? condition.field} > ${condition.value}`
  const labels = condition.values.map((value) => field.options.find((option) => option.value === value)?.label ?? value)
  return `${field.label} ${condition.comparison === FILTER_COMPARISON.IsNot ? 'is not' : 'is'} ${labels.join(' or ')}`
}

type SavedFilter = FilterSavedEntry & { conditions: FilterCondition[] }

/** Holds the rows, the panes and the saved filters, as a page would; opens on load and from the Filters button. */
function FilterBuilderExample({ withPanes, withSaved, ...args }: FilterBuilderWindowProps & { withPanes?: boolean; withSaved?: boolean }) {
  const [homePosition, setHomePosition] = React.useState<{ x: number; y: number } | null>(args.homePosition)
  const [conditions, setConditions] = React.useState<FilterCondition[]>([...args.conditions])
  const [listValue, setListValue] = React.useState('sku')
  const [saved, setSaved] = React.useState<SavedFilter[]>([
    { id: 1, name: 'Oakridge hardwood', description: 'Brand is Oakridge · Category is Hardwood', conditions: [] },
  ])
  const [loadedId, setLoadedId] = React.useState<number | null>(null)
  const ready = conditions.filter((condition) => condition.field && (condition.values.length > 0 || condition.value.trim() !== ''))
  const loaded = saved.find((entry) => entry.id === loadedId)
  const signature = (rows: readonly FilterCondition[]) => rows.map(describe).join('|')

  const savedProps: FilterBuilderSaved = {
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
    onUpdate: () =>
      setSaved(saved.map((entry) => (entry.id === loadedId ? { ...entry, conditions: ready, description: ready.map(describe).join(' · ') } : entry))),
    onUse: (id) => {
      setLoadedId(id)
      setConditions(saved.find((entry) => entry.id === id)?.conditions ?? [])
    },
    onForget: (id) => {
      setSaved(saved.filter((entry) => entry.id !== id))
      if (id === loadedId) setLoadedId(null)
    },
  }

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
          {...args}
          homePosition={homePosition}
          onClose={() => {
            setHomePosition(null)
            args.onClose()
          }}
          conditions={conditions}
          onConditionsChange={(next) => {
            setConditions(next)
            args.onConditionsChange(next)
          }}
          panes={
            withPanes
              ? {
                  list: { label: 'List', note: `${ready.length ? 12 : 370} in it`, value: listValue, options: LIST_OPTIONS, onChange: setListValue },
                  table: { label: 'Table', note: 'for the one picked', value: 'store', options: TABLE_OPTIONS, onChange: () => undefined },
                  swapDisabledReason: 'Swap needs SKUs in the table',
                }
              : undefined
          }
          saved={withSaved ? savedProps : undefined}
        />
      )}
    </>
  )
}

const meta = {
  title: 'Components/FilterBuilderWindow',
  component: FilterBuilderWindow,
  args: {
    homePosition: { x: 16, y: 64 },
    title: 'Filters',
    fields: FIELDS,
    figures: FIGURES,
    quickFieldKeys: ['brand', 'category', 'store'],
    conditions: [],
    onClose: fn(),
    onConditionsChange: fn(),
  },
  argTypes: {
    fields: { control: false },
    figures: { control: false },
    conditions: { control: false },
    panes: { control: false },
    saved: { control: false },
  },
  parameters: {
    // A floating window portalled to <body>: give each story its own frame on the docs page.
    docs: { story: { inline: false, height: '620px' } },
  },
  render: (args) => <FilterBuilderExample {...args} withPanes withSaved />,
} satisfies Meta<typeof FilterBuilderWindow>

export default meta
type Story = StoryObj<typeof meta>

/** Empty: the quick-start chips. */
export const Empty: Story = {}

/** Two field rows joined by “And”, and a figure row. */
export const WithConditions: Story = { args: { conditions: STARTING_CONDITIONS } }

export const WithCreateWithAi: Story = {
  args: { createWithAi: { label: 'Create your own with the assistant', onCreate: fn() } },
}

/** No pane pickers and no saved filters: only the conditions. */
export const ConditionsOnly: Story = {
  args: { conditions: STARTING_CONDITIONS },
  render: (args) => <FilterBuilderExample {...args} />,
}
