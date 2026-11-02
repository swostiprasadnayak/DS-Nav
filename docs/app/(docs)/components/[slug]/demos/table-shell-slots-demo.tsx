'use client'

import { useState } from 'react'
import { Funnel, Plus, Storefront } from '@phosphor-icons/react'
import {
  AiStar,
  Button,
  ColumnCustomizeList,
  DataTable,
  Pill,
  TableShell,
  type ColumnSuggestion,
  type DataTableColumn,
} from '@navanta-ai/design-system'
import { DynamicCodeBlock } from '@/app/components/dynamic-code-block'

type StoreLine = { store: string; region: string; units: number; cover: number }

const STORE_LINES: StoreLine[] = [
  { store: 'Store 12 · Austin', region: 'South', units: 120, cover: 0.8 },
  { store: 'Store 18 · Dallas', region: 'South', units: 64, cover: 2.2 },
  { store: 'Store 31 · Denver', region: 'Mountain', units: 40, cover: 2.4 },
  { store: 'Store 40 · Boise', region: 'Mountain', units: 0, cover: 4.0 },
]

const STORE_LINE_COLUMNS: DataTableColumn<StoreLine>[] = [
  { key: 'store', label: 'Store', cell: (line) => line.store },
  { key: 'region', label: 'Region', width: 140, cell: (line) => line.region },
  { key: 'units', label: 'Units to send', align: 'right', width: 140, cell: (line) => line.units },
  { key: 'cover', label: 'Cover', align: 'right', width: 110, cell: (line) => `${line.cover.toFixed(1)} wks` },
]

const COLUMN_SUGGESTIONS: ColumnSuggestion[] = [{ key: 'cover', reason: 'Shows which stores run out first.' }]

const STORE_SPLIT_TABS = [
  { id: 'split', label: 'Store split' },
  { id: 'weeks', label: 'Ship plan by week' },
]

const SLOTS_CODE = `import { TableShell, Button, Pill } from '@navanta-ai/design-system'

<TableShell
  title="Store split"
  headingActions={<Button variant="ghost" size="sm" iconLeft={<Funnel size={16} />}>Filters</Button>}
  tabs={tabs}
  activeTab={tab}
  onTabChange={setTab}
  tabsAccessory={<><Pill variant="info" size="sm">Approved</Pill><Button size="sm" variant="outline">Re-allocate</Button></>}
  searchValue={search}
  onSearchChange={setSearch}
  toolbarPaddingTop={10}
  customizeListOptions={{
    headingLabel: 'Columns',
    headingCase: 'sentence',
    suggestions: [{ key: 'cover', reason: 'Shows which stores run out first.' }],
    suggestionsHeading: <><AiStar size={14} />Suggested</>,
  }}
  columns={columns}
  visibleKeys={visibleKeys}
  onVisibleKeysChange={setVisibleKeys}
  …
/>

// A table that shows all its rows, named by the window above it:
<TableShell title="Rules" isHeadingHidden isPagerHidden bodyMinHeight={0} … />

// The Customize list on its own, in a panel of your own:
<ColumnCustomizeList columns={columns} visibleKeys={visibleKeys} onVisibleKeysChange={setVisibleKeys}
  headingLabel="Columns" headingCase="sentence" />`

function useStoreLinePaging() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  return { currentPage: page, onPageChange: setPage, pageSize, onPageSizeChange: setPageSize }
}

/** TableShell slots side by side: the default shell, and one using every new slot and switch. */
export function TableShellSlotsExample() {
  const defaultPaging = useStoreLinePaging()
  const configuredPaging = useStoreLinePaging()
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('split')
  const [visibleKeys, setVisibleKeys] = useState<string[]>(['store', 'region', 'units'])
  const [standaloneVisibleKeys, setStandaloneVisibleKeys] = useState<string[]>(['store', 'region', 'units'])
  const shownColumns = visibleKeys.flatMap((key) => STORE_LINE_COLUMNS.filter((column) => column.key === key))

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Slots · heading actions · tabs accessory · toolbar padding · no pager · Customize list options
      </span>
      <p className="text-sm text-muted-foreground">
        Left, the default shell. Right, the same table with <code>headingActions</code>, a <code>tabsAccessory</code>,{' '}
        <code>toolbarPaddingTop</code> and the Customize list&apos;s sentence-case heading and suggestions; below, a
        shell with <code>isHeadingHidden</code>, <code>isPagerHidden</code> and <code>bodyMinHeight</code>, and the
        exported <code>ColumnCustomizeList</code> on its own.
      </p>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="grid grid-cols-1 gap-6 bg-white p-6 dark:bg-background 2xl:grid-cols-2">
          <TableShell
            title="Store split"
            icon={Storefront}
            totalItems={STORE_LINES.length}
            {...defaultPaging}
            tabs={STORE_SPLIT_TABS}
            activeTab={tab}
            onTabChange={setTab}
            searchValue={search}
            onSearchChange={setSearch}
            columns={STORE_LINE_COLUMNS}
            visibleKeys={visibleKeys}
            onVisibleKeysChange={setVisibleKeys}
          >
            <DataTable<StoreLine> columns={shownColumns} data={STORE_LINES} rowKey={(line) => line.store} />
          </TableShell>
          <div data-demo="table-shell-slots">
            <TableShell
              title="Store split"
              icon={Storefront}
              totalItems={STORE_LINES.length}
              {...configuredPaging}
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
                suggestions: COLUMN_SUGGESTIONS,
                suggestionsHeading: (
                  <>
                    <AiStar size={14} />
                    Suggested
                  </>
                ),
              }}
            >
              <DataTable<StoreLine> columns={shownColumns} data={STORE_LINES} rowKey={(line) => line.store} />
            </TableShell>
          </div>
          <div data-demo="table-shell-bare">
            <TableShell
              title="Rules"
              isHeadingHidden
              isPagerHidden
              bodyMinHeight={0}
              totalItems={2}
              currentPage={1}
              onPageChange={() => undefined}
              pageSize={10}
              onPageSizeChange={() => undefined}
              className="!shadow-none border border-border"
            >
              <DataTable<StoreLine> columns={STORE_LINE_COLUMNS} data={STORE_LINES.slice(0, 2)} rowKey={(line) => line.store} />
            </TableShell>
          </div>
          <div
            className="w-fit rounded-[10px] border border-border bg-[var(--surface-base)] p-2"
            style={{ boxShadow: 'var(--shadow-dropdown)' }}
            data-demo="column-customize-list"
          >
            <ColumnCustomizeList
              columns={STORE_LINE_COLUMNS}
              visibleKeys={standaloneVisibleKeys}
              onVisibleKeysChange={setStandaloneVisibleKeys}
              headingLabel="Columns"
              headingCase="sentence"
              suggestions={COLUMN_SUGGESTIONS}
              suggestionsHeading={
                <>
                  <AiStar size={14} />
                  Suggested
                </>
              }
            >
              <Button size="sm" variant="ghost" iconLeft={<Plus size={12} weight="bold" />} className="mt-1 self-start">
                Build a column
              </Button>
            </ColumnCustomizeList>
          </div>
        </div>
        <div className="relative border-t border-border">
          <DynamicCodeBlock code={SLOTS_CODE} />
        </div>
      </div>
    </div>
  )
}
