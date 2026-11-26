import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Funnel, Package, Storefront } from '@phosphor-icons/react'
import {
  AiStar,
  Button,
  DataTable,
  EmptyState,
  Pill,
  TableShell,
  type DataTableColumn,
  type FilterFacet,
} from '@navanta-ai/design-system'

type StoreLine = { store: string; region: 'South' | 'Mountain' | 'Northwest'; units: number; cover: number }

const STORE_LINES: StoreLine[] = [
  { store: 'Store 12 · Austin', region: 'South', units: 120, cover: 0.8 },
  { store: 'Store 18 · Dallas', region: 'South', units: 64, cover: 2.2 },
  { store: 'Store 22 · Houston', region: 'South', units: 88, cover: 1.6 },
  { store: 'Store 31 · Denver', region: 'Mountain', units: 40, cover: 2.4 },
  { store: 'Store 40 · Boise', region: 'Mountain', units: 0, cover: 4.0 },
  { store: 'Store 44 · Salt Lake City', region: 'Mountain', units: 26, cover: 3.1 },
  { store: 'Store 52 · Tacoma', region: 'Northwest', units: 0, cover: 3.6 },
  { store: 'Store 63 · Reno', region: 'Northwest', units: 12, cover: 5.1 },
  { store: 'Store 67 · Spokane', region: 'Northwest', units: 54, cover: 1.9 },
  { store: 'Store 71 · Portland', region: 'Northwest', units: 96, cover: 1.2 },
  { store: 'Store 75 · Eugene', region: 'Northwest', units: 18, cover: 2.8 },
  { store: 'Store 80 · Tucson', region: 'South', units: 72, cover: 1.4 },
]

const STORE_LINE_COLUMNS: DataTableColumn<StoreLine>[] = [
  { key: 'store', label: 'Store', cell: (line) => line.store },
  { key: 'region', label: 'Region', width: 140, cell: (line) => line.region },
  { key: 'units', label: 'Units to send', align: 'right', width: 140, cell: (line) => line.units },
  { key: 'cover', label: 'Cover', align: 'right', width: 110, cell: (line) => `${line.cover.toFixed(1)} wks` },
]

const storeKey = (line: StoreLine) => line.store

const STORE_SPLIT_TABS = [
  { id: 'split', label: 'Store split', badge: STORE_LINES.length },
  { id: 'weeks', label: 'Ship plan by week' },
]

const NO_SHIPMENTS = <EmptyState icon={<Package weight="duotone" />} title="No shipments yet" description="Shipments appear here once an order is released." />

const meta = {
  title: 'Components/Table/TableShell',
  component: TableShell,
  args: {
    title: 'Store split',
    icon: Storefront,
    totalItems: STORE_LINES.length,
    currentPage: 1,
    pageSize: 10,
    onPageChange: fn(),
    onPageSizeChange: fn(),
    onCustomize: fn(),
    customize: true,
    isLoading: false,
    children: <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={STORE_LINES.slice(0, 10)} rowKey={storeKey} />,
  },
  argTypes: {
    pageSize: { control: 'inline-radio', options: [10, 25, 50] },
    icon: { control: false },
    children: { control: false },
  },
  decorators: [(Story) => <div style={{ maxWidth: 960 }}><Story /></div>],
  parameters: { docs: { source: { type: 'code' } } },
} satisfies Meta<typeof TableShell>

export default meta
type Story = StoryObj<typeof meta>

/** Paging, search and the built-in Customize popover wired to one `visibleKeys` state. */
export const Default: Story = {
  render: (args) => {
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const [search, setSearch] = useState('')
    const [visibleKeys, setVisibleKeys] = useState<string[]>(STORE_LINE_COLUMNS.map((column) => column.key))
    const matching = STORE_LINES.filter((line) => line.store.toLowerCase().includes(search.trim().toLowerCase()))
    const pageRows = matching.slice((page - 1) * pageSize, page * pageSize)
    return (
      <TableShell
        {...args}
        totalItems={matching.length}
        currentPage={page}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        searchValue={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        searchPlaceholder="Search stores"
        isFiltered={search.trim() !== ''}
        noResultsState={<EmptyState title="No stores match" description="Try another store name." />}
        columns={STORE_LINE_COLUMNS}
        visibleKeys={visibleKeys}
        onVisibleKeysChange={setVisibleKeys}
      >
        <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} visibleKeys={visibleKeys} data={pageRows} rowKey={storeKey} />
      </TableShell>
    )
  },
}

/** `isLoading` goes on the shell only: the DataTable inside renders skeleton rows and the footer count is a skeleton. */
export const Loading: Story = {
  args: {
    title: 'Shipments',
    icon: Package,
    customize: false,
    totalItems: 0,
    isLoading: true,
    emptyState: NO_SHIPMENTS,
    children: <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={[]} rowKey={storeKey} />,
  },
}

/** No rows yet: the headings stay and the empty state is centred in the body. */
export const Empty: Story = {
  args: {
    title: 'Shipments',
    icon: Package,
    customize: false,
    totalItems: 0,
    emptyState: NO_SHIPMENTS,
    children: <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={[]} rowKey={storeKey} />,
  },
}

/** Search returned nothing: `noResultsState` shows instead of `emptyState`. */
export const NoResults: Story = {
  args: {
    totalItems: 0,
    searchValue: 'Store 99',
    onSearchChange: fn(),
    isFiltered: true,
    emptyState: NO_SHIPMENTS,
    noResultsState: <EmptyState title="No stores match “Store 99”" description="Check the store number or clear the search." />,
    children: <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={[]} rowKey={storeKey} />,
  },
}

/** Saved-view tabs, a heading action, a tabs accessory and the Customize list's suggestions. */
export const TabsAndSlots: Story = {
  render: (args) => {
    const [tab, setTab] = useState('split')
    const [search, setSearch] = useState('')
    const [visibleKeys, setVisibleKeys] = useState<string[]>(['store', 'region', 'units'])
    const shownColumns = visibleKeys.flatMap((key) => STORE_LINE_COLUMNS.filter((column) => column.key === key))
    return (
      <TableShell
        {...args}
        headingActions={
          <Button variant="ghost" size="sm" iconLeft={<Funnel size={16} weight="regular" />}>
            Filters
          </Button>
        }
        tabs={STORE_SPLIT_TABS}
        activeTab={tab}
        onTabChange={setTab}
        tabsAccessory={
          <>
            <Pill variant="info" size="sm">
              Approved
            </Pill>
            <Button size="sm" variant="outline">
              Re-allocate
            </Button>
          </>
        }
        searchValue={search}
        onSearchChange={setSearch}
        toolbarPaddingTop={10}
        columns={STORE_LINE_COLUMNS}
        visibleKeys={visibleKeys}
        onVisibleKeysChange={setVisibleKeys}
        customizeListOptions={{
          headingLabel: 'Columns',
          headingCase: 'sentence',
          suggestions: [{ key: 'cover', reason: 'Shows which stores run out first.' }],
          suggestionsHeading: (
            <>
              <AiStar size={14} />
              Suggested
            </>
          ),
        }}
      >
        <DataTable<StoreLine> columns={shownColumns} data={STORE_LINES.slice(0, 10)} rowKey={storeKey} />
      </TableShell>
    )
  },
}

/** A table named by the window above it, showing all its rows: no heading row, no pager. */
export const Bare: Story = {
  args: {
    title: 'Rules',
    isHeadingHidden: true,
    isPagerHidden: true,
    bodyMinHeight: 0,
    totalItems: 3,
    className: '!shadow-none border border-border',
    children: <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={STORE_LINES.slice(0, 3)} rowKey={storeKey} />,
  },
}

/** The unified filter band: search, a region dropdown, toggle chips and a boolean insight, with applied-filter chips. */
export const Facets: Story = {
  render: (args) => {
    const [search, setSearch] = useState('')
    const [region, setRegion] = useState<string | null>(null)
    const [coverBands, setCoverBands] = useState<string[]>(['short'])
    const [isShippingOnly, setIsShippingOnly] = useState(false)
    const coverBand = (line: StoreLine) => (line.cover < 2 ? 'short' : line.cover < 4 ? 'healthy' : 'long')
    const rows = STORE_LINES.filter(
      (line) =>
        line.store.toLowerCase().includes(search.trim().toLowerCase()) &&
        (region == null || line.region === region) &&
        (coverBands.length === 0 || coverBands.includes(coverBand(line))) &&
        (!isShippingOnly || line.units > 0),
    )
    const facets: FilterFacet[] = [
      {
        kind: 'toggle-group',
        key: 'cover',
        label: 'Cover',
        promoted: true,
        options: [
          { value: 'short', label: 'Under 2 wks', variant: 'danger' },
          { value: 'healthy', label: '2–4 wks', variant: 'success' },
          { value: 'long', label: 'Over 4 wks', variant: 'warning' },
        ],
        value: coverBands,
        onChange: setCoverBands,
      },
      {
        kind: 'toggle',
        key: 'shipping',
        label: 'Shipping this week',
        promoted: true,
        variant: 'info',
        active: isShippingOnly,
        onToggle: () => setIsShippingOnly((current) => !current),
      },
      {
        kind: 'select',
        key: 'region',
        label: 'Region',
        promoted: true,
        placeholder: 'All regions',
        options: [
          { value: 'South', label: 'South' },
          { value: 'Mountain', label: 'Mountain' },
          { value: 'Northwest', label: 'Northwest' },
        ],
        value: region,
        onChange: setRegion,
      },
    ]
    return (
      <TableShell
        {...args}
        totalItems={rows.length}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search stores"
        facets={facets}
        isFiltered
        noResultsState={<EmptyState title="No stores match these filters" />}
      >
        <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={rows.slice(0, 10)} rowKey={storeKey} />
      </TableShell>
    )
  },
}
