import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { CaretRight, Package, PencilSimple, Trash, Truck } from '@phosphor-icons/react'
import {
  AiStar,
  Button,
  DataTable,
  Pill,
  type DataTableColumn,
  type DataTableColumnGroup,
  type DataTableGroup,
  type DataTableSortState,
} from '@navanta-ai/design-system'

/* ─── Store demand: a summary row leads, the stores follow ─── */

type StoreDemandRow =
  | { kind: 'total'; storeCount: number; lastFourWeeks: number; forecast: number; cover: number; shortUnits: number }
  | { kind: 'store'; rowNumber: number; store: string; region: string; lastFourWeeks: number; forecast: number; cover: number; shortUnits: number }

const STORE_DEMAND_ROWS: StoreDemandRow[] = [
  { kind: 'total', storeCount: 6, lastFourWeeks: 1284, forecast: 1410, cover: 3.1, shortUnits: 212 },
  { kind: 'store', rowNumber: 1, store: 'Store 12 · Austin', region: 'South', lastFourWeeks: 312, forecast: 344, cover: 0.8, shortUnits: 140 },
  { kind: 'store', rowNumber: 2, store: 'Store 18 · Dallas', region: 'South', lastFourWeeks: 228, forecast: 251, cover: 2.2, shortUnits: 24 },
  { kind: 'store', rowNumber: 3, store: 'Store 31 · Denver', region: 'Mountain', lastFourWeeks: 190, forecast: 205, cover: 2.4, shortUnits: 48 },
  { kind: 'store', rowNumber: 4, store: 'Store 40 · Boise', region: 'Mountain', lastFourWeeks: 176, forecast: 188, cover: 4.0, shortUnits: 0 },
  { kind: 'store', rowNumber: 5, store: 'Store 52 · Tacoma', region: 'Northwest', lastFourWeeks: 201, forecast: 230, cover: 3.6, shortUnits: 0 },
  { kind: 'store', rowNumber: 6, store: 'Store 63 · Reno', region: 'Northwest', lastFourWeeks: 177, forecast: 192, cover: 5.1, shortUnits: 0 },
]

const formatUnits = (units: number) => units.toLocaleString('en-US')
const demandRowKey = (row: StoreDemandRow) => (row.kind === 'total' ? 'total' : row.store)
const isTotalRow = (row: StoreDemandRow) => row.kind === 'total'

const STORE_DEMAND_COLUMNS: DataTableColumn<StoreDemandRow>[] = [
  {
    key: 'rowNumber',
    label: '#',
    width: 48,
    cell: (row) => (row.kind === 'store' ? <span className="tabular-nums text-[var(--text-secondary)]">{row.rowNumber}</span> : null),
  },
  {
    key: 'store',
    label: 'Store',
    minWidth: 210,
    maxWidth: 230,
    cell: (row) =>
      row.kind === 'total' ? (
        <span className="font-medium">{`All ${row.storeCount} stores`}</span>
      ) : (
        <span className="flex min-w-0 flex-col">
          <span className="truncate">{row.store}</span>
          <span className="text-[12px] text-[var(--text-secondary)]">{row.region}</span>
        </span>
      ),
  },
  {
    key: 'lastFourWeeks',
    label: 'Last 4 weeks',
    subLabel: 'sold',
    headerTooltip: { title: 'Units sold, last 4 weeks', explanation: 'Point-of-sale units over the four closed weeks.' },
    align: 'right',
    caretSide: 'leading',
    sortable: true,
    minWidth: 120,
    cell: (row) => <span className="tabular-nums">{formatUnits(row.lastFourWeeks)}</span>,
  },
  {
    key: 'forecast',
    label: 'Final forecast',
    subLabel: 'as planned',
    headerTooltip: { title: 'Final forecast', explanation: 'The next four weeks, events included.' },
    sortable: true,
    minWidth: 120,
    cell: (row) => <span className="tabular-nums">{formatUnits(row.forecast)}</span>,
  },
  {
    key: 'cover',
    label: 'Cover',
    align: 'right',
    caretSide: 'leading',
    sortable: true,
    minWidth: 96,
    cell: (row) => <span className="tabular-nums">{`${row.cover.toFixed(1)} wks`}</span>,
  },
  {
    key: 'shortUnits',
    label: 'Short',
    headerIcon: <AiStar size={14} variant="small" />,
    align: 'right',
    minWidth: 140,
    cell: (row) => <span className="tabular-nums">{formatUnits(row.shortUnits)}</span>,
  },
  { key: 'region', label: 'Region', minWidth: 160, cell: (row) => (row.kind === 'store' ? row.region : '—') },
  {
    key: 'note',
    label: 'Note',
    minWidth: 220,
    cell: (row) => (row.kind === 'store' && row.shortUnits > 0 ? 'Below the cover floor' : '—'),
  },
]

const reviewDemandAction = (row: StoreDemandRow) =>
  row.kind === 'total' ? null : (
    <Button size="sm" variant="outline" title={`${row.store} · its demand`}>
      Review demand
    </Button>
  )

const meta = {
  title: 'Components/Table/DataTable layouts',
  component: DataTable,
  args: {
    columns: STORE_DEMAND_COLUMNS,
    data: STORE_DEMAND_ROWS,
    rowKey: demandRowKey,
    sortMode: 'client',
    headerVariant: 'default',
    rowBorderColor: '#F1F3F5',
    rowHoverBg: 'var(--surface-hover)',
    cellPaddingX: 12,
    headerPaddingX: 12,
    rowHeight: 56,
    headerHeight: 44,
    onSortChange: fn(),
  },
  argTypes: {
    headerVariant: { control: 'inline-radio', options: ['default', 'filled', 'capsule'] },
    rowHoverTransition: { control: 'inline-radio', options: ['default', 'none'] },
    sortMode: { control: 'inline-radio', options: ['controlled', 'client'] },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[1040px] overflow-hidden rounded-xl border border-border bg-white dark:bg-background">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DataTable<StoreDemandRow>>

export default meta
type Story = StoryObj<typeof meta>

/** The portal look with nothing else configured. */
export const Default: Story = {}

/** Edge padding, row number and store pinned while the figures scroll, a summary row and pinned row actions. */
export const StickyColumnsAndPinnedActions: Story = {
  args: {
    edgePaddingX: 20,
    rowHoverTransition: 'none',
    stickyHeader: true,
    stickyLeadingColumnCount: 2,
    scrollEdgeShadow: true,
    isSummaryRow: isTotalRow,
    rowActions: reviewDemandAction,
    pinnedActions: { width: 220, buttonMaxWidth: 196 },
  },
}

/** Hover a row: the action cluster fades in at the row's end. */
export const RowActions: Story = { args: { rowActions: reviewDemandAction } }

/** `maxBodyHeight` bounds the scroll box; the headings stay up while the rows scroll under them. */
export const BoundedScrollBox: Story = {
  args: {
    columns: STORE_DEMAND_COLUMNS.slice(1, 5),
    stickyHeader: true,
    maxBodyHeight: 220,
    isSummaryRow: isTotalRow,
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
}

export const FilledHeader: Story = { args: { headerVariant: 'filled' } }
export const CapsuleHeader: Story = { args: { headerVariant: 'capsule' } }

/** Two-line headings with `subLabel`, `headerTooltip` and `headerIcon`; sort is controlled. */
export const RichHeadings: Story = {
  render: (args) => {
    const [sort, setSort] = useState<DataTableSortState>({ field: 'lastFourWeeks', dir: 'desc' })
    return <DataTable<StoreDemandRow> {...args} sortMode="controlled" sort={sort} onSortChange={setSort} />
  },
}

/* ─── Column groups over the order list ─── */

interface Order {
  id: string
  shipTo: string
  status: 'Open' | 'Delayed' | 'Delivered'
  warehouse: string
  qty: number
}

const ORDERS: Order[] = [
  { id: 'SO-10421', shipTo: 'Floor & More, Dalton', status: 'Open', warehouse: 'Savannah, GA', qty: 48 },
  { id: 'SO-10422', shipTo: 'Carpet Barn', status: 'Delivered', warehouse: 'Reno, NV', qty: 12 },
  { id: 'SO-10423', shipTo: 'Allied Interiors', status: 'Delayed', warehouse: 'Joliet, IL', qty: 120 },
  { id: 'SO-10424', shipTo: 'Summit Flooring', status: 'Open', warehouse: 'Tracy, CA', qty: 64 },
  { id: 'SO-10425', shipTo: 'Coastal Tile Supply', status: 'Open', warehouse: 'Savannah, GA', qty: 30 },
]

const ORDER_STATUS_TONE = { Open: 'info', Delayed: 'warning', Delivered: 'success' } as const

const ORDER_COLUMNS: DataTableColumn<Order>[] = [
  { key: 'id', label: 'Order', sortable: true, width: 120, cell: (row) => row.id },
  { key: 'shipTo', label: 'Ship to', sortable: true, cell: (row) => row.shipTo },
  { key: 'status', label: 'Status', width: 130, cell: (row) => <Pill variant={ORDER_STATUS_TONE[row.status]}>{row.status}</Pill> },
  { key: 'warehouse', label: 'Warehouse', width: 150, cell: (row) => row.warehouse },
  { key: 'qty', label: 'Qty', align: 'right', width: 80, sortable: true, cell: (row) => row.qty },
]

const ORDER_COLUMN_GROUPS: DataTableColumnGroup[] = [
  { key: 'shipment', label: 'Shipment', icon: Truck, columnKeys: ['shipTo'] },
  { key: 'fulfilment', label: 'Fulfilment', icon: Package, columnKeys: ['status', 'warehouse', 'qty'] },
]

const orderRowKey = (row: Order) => row.id

/** Header bands over runs of columns; Order belongs to no group, so its heading spans both header rows. */
export const ColumnGroups: Story = {
  render: () => (
    <DataTable<Order> columns={ORDER_COLUMNS} data={ORDERS} rowKey={orderRowKey} columnGroups={ORDER_COLUMN_GROUPS} />
  ),
}

/** Every tone a column group takes. */
export const ColumnGroupTones: Story = {
  render: () => (
    <DataTable<Order>
      columns={ORDER_COLUMNS}
      data={ORDERS}
      rowKey={orderRowKey}
      columnGroups={[
        { key: 'order', label: 'Order', tone: 'neutral', columnKeys: ['id'] },
        { key: 'shipment', label: 'Shipment', icon: Truck, tone: 'blue', columnKeys: ['shipTo'] },
        { key: 'status', label: 'Status', tone: 'iris', columnKeys: ['status'] },
        { key: 'fulfilment', label: 'Fulfilment', icon: Package, tone: 'green', columnKeys: ['warehouse', 'qty'] },
      ]}
    />
  ),
}

/** Row checkboxes with a bulk bar over the table while rows are picked; one row can't be picked. */
export const SelectionWithBulkBar: Story = {
  render: () => {
    const [selected, setSelected] = useState<Set<string>>(new Set(['SO-10421']))
    const toggleRow = (id: string) =>
      setSelected((current) => {
        const next = new Set(current)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        return next
      })
    return (
      <DataTable<Order>
        columns={ORDER_COLUMNS}
        data={ORDERS}
        rowKey={orderRowKey}
        selection={{
          selected,
          onToggleRow: toggleRow,
          onToggleAll: () => setSelected((current) => (current.size ? new Set() : new Set(ORDERS.map(orderRowKey)))),
          isRowDisabled: (row) => row.status === 'Delivered',
        }}
        renderBulkBar={(rows) => (
          <div className="mb-2 flex items-center gap-3 rounded-md border border-border bg-muted px-3 py-2 text-sm text-[var(--text-primary)]">
            <span className="font-medium">{rows.length} selected</span>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
                Clear
              </Button>
              <Button size="sm" variant="outline">
                Hold orders
              </Button>
              <Button size="sm" variant="primary">
                Release to warehouse
              </Button>
            </div>
          </div>
        )}
      />
    )
  },
}

/** A trailing slot toggles an inline editor under the row; hover actions on every row. */
export const ExpandableRows: Story = {
  render: () => {
    const [expandedId, setExpandedId] = useState<string | null>('SO-10423')
    return (
      <DataTable<Order>
        columns={ORDER_COLUMNS}
        data={ORDERS}
        rowKey={orderRowKey}
        isRowExpanded={(row) => row.id === expandedId}
        renderNestedRow={(row) => (
          <div className="bg-[var(--surface-sunken,#f4f4f5)] px-4 py-3 text-sm text-[var(--text-secondary)]">
            Hold or reroute <span className="font-medium text-[var(--text-primary)]">{row.id}</span> for {row.shipTo} — ships
            {` ${row.qty} units from ${row.warehouse}.`}
          </div>
        )}
        trailingSlots={[
          {
            id: 'expand',
            width: 44,
            cell: (row) => (
              <button
                type="button"
                aria-label={expandedId === row.id ? 'Collapse row' : 'Expand row'}
                className="flex size-6 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--surface-hover)]"
                onClick={() => setExpandedId((current) => (current === row.id ? null : row.id))}
              >
                <CaretRight size={14} weight="bold" style={{ transform: expandedId === row.id ? 'rotate(90deg)' : 'none' }} />
              </button>
            ),
          },
        ]}
        rowActions={() => (
          <>
            <Button size="sm" variant="outline" iconLeft={<PencilSimple size={14} />}>
              Edit
            </Button>
            <Button size="sm" variant="outline" iconLeft={<Trash size={14} />}>
              Cancel order
            </Button>
          </>
        )}
      />
    )
  },
}

/* ─── Row groups: store split ─── */

type SplitRow = { kind: 'total'; storeCount: number; units: number } | { kind: 'store'; store: string; units: number }

const ALLOCATED_STORES: SplitRow[] = [
  { kind: 'store', store: 'Store 12 · Austin', units: 120 },
  { kind: 'store', store: 'Store 18 · Dallas', units: 64 },
  { kind: 'store', store: 'Store 31 · Denver', units: 40 },
]
const UNALLOCATED_STORES: SplitRow[] = [
  { kind: 'store', store: 'Store 40 · Boise', units: 0 },
  { kind: 'store', store: 'Store 52 · Tacoma', units: 0 },
]
const SPLIT_COLUMNS: DataTableColumn<SplitRow>[] = [
  {
    key: 'store',
    label: 'Store',
    cell: (row) => (row.kind === 'total' ? <span className="font-medium">{`All ${row.storeCount} stores`}</span> : row.store),
  },
  { key: 'units', label: 'Units to send', align: 'right', width: 160, cell: (row) => <span className="tabular-nums">{row.units}</span> },
]
const splitRowKey = (row: SplitRow) => (row.kind === 'total' ? 'total' : row.store)
const storeCountLabel = (count: number) => `${count} ${count === 1 ? 'store' : 'stores'}`

/** Default bands: the caller draws each band's content. */
export const GroupedRows: Story = {
  render: () => (
    <DataTable<SplitRow>
      columns={SPLIT_COLUMNS}
      rowKey={splitRowKey}
      groups={[
        {
          key: 'allocated',
          header: <span className="block px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]">Allocated</span>,
          rows: ALLOCATED_STORES,
        },
        {
          key: 'unallocated',
          header: <span className="block px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]">Not allocated</span>,
          rows: UNALLOCATED_STORES,
        },
      ]}
    />
  ),
}

/** `bandAppearance: "section"` with collapsible bands, a hidden band for the total, and a summary row. */
export const CollapsibleSectionBands: Story = {
  render: () => {
    const [foldedGroupKeys, setFoldedGroupKeys] = useState<ReadonlySet<string>>(new Set())
    const toggleGroup = (groupKey: string) =>
      setFoldedGroupKeys((current) => {
        const next = new Set(current)
        if (next.has(groupKey)) next.delete(groupKey)
        else next.add(groupKey)
        return next
      })
    const sectionGroup = (groupKey: string, label: string, rows: SplitRow[]): DataTableGroup<SplitRow> => ({
      key: groupKey,
      bandAppearance: 'section',
      isCollapsible: true,
      isOpen: !foldedGroupKeys.has(groupKey),
      onToggle: () => toggleGroup(groupKey),
      header: `${label} · ${storeCountLabel(rows.length)}`,
      rows,
    })
    const totalRow: SplitRow = { kind: 'total', storeCount: ALLOCATED_STORES.length + UNALLOCATED_STORES.length, units: 224 }
    return (
      <DataTable<SplitRow>
        columns={SPLIT_COLUMNS}
        rowKey={splitRowKey}
        edgePaddingX={20}
        rowHeight={56}
        headerHeight={44}
        groups={[
          { key: 'total', header: null, isHeaderHidden: true, rows: [totalRow] },
          sectionGroup('allocated', 'Allocated', ALLOCATED_STORES),
          sectionGroup('unallocated', 'Not allocated', UNALLOCATED_STORES),
        ]}
        isSummaryRow={(row) => row.kind === 'total'}
      />
    )
  },
}

/** A group whose rows are filtered to none shows its own empty line. */
export const GroupWithEmptyState: Story = {
  render: () => (
    <DataTable<Order>
      columns={ORDER_COLUMNS}
      rowKey={orderRowKey}
      groups={[
        {
          key: 'review',
          header: <span className="block px-3 py-2 text-xs font-semibold uppercase text-[var(--text-secondary)]">Needs review</span>,
          rows: ORDERS.filter((order) => order.status === 'Open'),
          emptyState: <span className="block px-3 py-3 text-sm text-[var(--text-secondary)]">No orders need review.</span>,
        },
        {
          key: 'cleared',
          header: <span className="block px-3 py-2 text-xs font-semibold uppercase text-[var(--text-secondary)]">Pre-cleared</span>,
          rows: [],
          emptyState: <span className="block px-3 py-3 text-sm text-[var(--text-secondary)]">No pre-cleared orders.</span>,
        },
      ]}
    />
  ),
}

/** No heading row: a short list named by the panel above it. */
export const Headerless: Story = {
  render: () => (
    <DataTable<Order>
      columns={ORDER_COLUMNS.slice(0, 3)}
      data={ORDERS.slice(0, 3)}
      rowKey={orderRowKey}
      showHeader={false}
      ariaLabel="Orders on hold"
      rowHeight={52}
      rowBorderColor="transparent"
      rowHoverBg="transparent"
    />
  ),
}
