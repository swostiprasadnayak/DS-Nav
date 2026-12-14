import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ColumnFilterMenu, DataTable, type DataTableColumn, type DataTableSortState as SortState } from '@navanta-ai/design-system'

const STATUS_OPTIONS = [
  { value: 'open', label: 'Open' },
  { value: 'delayed', label: 'Delayed' },
  { value: 'delivered', label: 'Delivered' },
]

/** Eight values (more than seven), so the menu adds a search field. */
const WAREHOUSE_OPTIONS = [
  'Savannah, GA',
  'Reno, NV',
  'Joliet, IL',
  'Tracy, CA',
  'Dalton, GA',
  'Dallas, TX',
  'Columbus, OH',
  'Allentown, PA',
].map((warehouse) => ({ value: warehouse, label: warehouse }))

const meta = {
  title: 'Components/Table/ColumnFilterMenu',
  component: ColumnFilterMenu,
  args: {
    label: 'Status',
    activeDir: null,
    options: STATUS_OPTIONS,
    selected: [],
    sortable: true,
    sortKind: 'text',
    onSort: fn(),
    onToggle: fn(),
    onClear: fn(),
  },
  argTypes: {
    activeDir: { control: 'inline-radio', options: [null, 'asc', 'desc'] },
    sortKind: { control: 'inline-radio', options: ['text', 'date', 'number', 'severity'] },
  },
  // The menu lives in a column heading; keep it state-backed so ticking a value shows.
  render: (args) => {
    const [selected, setSelected] = useState<string[]>(args.selected)
    const [activeDir, setActiveDir] = useState(args.activeDir)
    return (
      <div className="flex h-11 w-[220px] items-center border-b border-border px-3 text-[13px] font-semibold">
        <ColumnFilterMenu
          {...args}
          selected={selected}
          activeDir={activeDir}
          onSort={(dir) => {
            setActiveDir(dir)
            args.onSort(dir)
          }}
          onToggle={(value) => {
            setSelected((current) => (current.includes(value) ? current.filter((v) => v !== value) : [...current, value]))
            args.onToggle(value)
          }}
          onClear={() => {
            setSelected([])
            args.onClear()
          }}
        />
      </div>
    )
  },
} satisfies Meta<typeof ColumnFilterMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
/** A filter and a sort applied: the funnel turns the accent colour. */
export const Active: Story = { args: { selected: ['delayed'], activeDir: 'desc' } }
/** A long value list gets a search field. */
export const WithSearch: Story = { args: { label: 'Warehouse', options: WAREHOUSE_OPTIONS } }
export const DateSort: Story = {
  args: { label: 'Ship date', sortKind: 'date', options: [{ value: 'this-week', label: 'This week' }, { value: 'next-week', label: 'Next week' }] },
}
export const FilterOnly: Story = { args: { sortable: false } }

interface Shipment {
  id: string
  status: 'open' | 'delayed' | 'delivered'
}

const SHIPMENTS: Shipment[] = [
  { id: 'SH-1001', status: 'open' },
  { id: 'SH-1002', status: 'delayed' },
  { id: 'SH-1003', status: 'delivered' },
]

/**
 * The menu in a header cell that sorts on click. Opening the menu, ticking a
 * value or clearing it leaves the sort alone; only the menu's own Sort rows sort.
 */
export const InSortableHeader: Story = {
  render: () => {
    const [sort, setSort] = useState<SortState>({ field: null, dir: 'asc' })
    const [selected, setSelected] = useState<string[]>([])
    const columns: DataTableColumn<Shipment>[] = [
      { key: 'id', label: 'Shipment', cell: (row) => row.id },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        cell: (row) => STATUS_OPTIONS.find((option) => option.value === row.status)?.label,
        headerCell: () => (
          <ColumnFilterMenu
            label="Status"
            activeDir={sort.field === 'status' ? sort.dir : null}
            options={STATUS_OPTIONS}
            selected={selected}
            onSort={(dir) => setSort({ field: 'status', dir })}
            onToggle={(value) =>
              setSelected((current) => (current.includes(value) ? current.filter((v) => v !== value) : [...current, value]))
            }
            onClear={() => setSelected([])}
          />
        ),
      },
    ]
    const rows = selected.length ? SHIPMENTS.filter((row) => selected.includes(row.status)) : SHIPMENTS
    return (
      <div className="w-[360px]">
        <DataTable columns={columns} data={rows} rowKey={(row) => row.id} sort={sort} onSortChange={setSort} sortMode="client" />
      </div>
    )
  },
}
