'use client'

import { useState } from 'react'
import {
  AiStar,
  Button,
  DataTable,
  type DataTableColumn,
  type DataTableGroup,
  type DataTableSortState,
} from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

/** A store's demand line: a summary row leads the table, the stores follow. */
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

const ROW_NUMBER_COLUMN_WIDTH = 48
const PINNED_ACTIONS_WIDTH = 220
/** A pinned action button ends in an ellipsis 24px short of its column. */
const PINNED_ACTION_BUTTON_MAX_WIDTH = PINNED_ACTIONS_WIDTH - 24

const formatUnits = (units: number) => units.toLocaleString('en-US')

/** The portal's table look: a clean header, 56px rows, faint dividers and a soft hover. */
const PORTAL_TABLE_APPEARANCE = {
  headerVariant: 'default' as const,
  rowBorderColor: '#F1F3F5',
  rowHoverBg: 'var(--surface-hover)',
  cellPaddingX: 12,
  headerPaddingX: 12,
  rowHeight: 56,
  headerHeight: 44,
}

function storeDemandColumns(): DataTableColumn<StoreDemandRow>[] {
  return [
    {
      key: 'rowNumber',
      label: '#',
      width: ROW_NUMBER_COLUMN_WIDTH,
      headerCell: () => <span className="text-[13px] font-semibold text-[var(--text-secondary)]">#</span>,
      cell: (row) =>
        row.kind === 'store' ? (
          <span className="text-[13px] tabular-nums text-[var(--text-secondary)]">{row.rowNumber}</span>
        ) : null,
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
    {
      key: 'region',
      label: 'Region',
      minWidth: 160,
      cell: (row) => (row.kind === 'store' ? row.region : '—'),
    },
    {
      key: 'note',
      label: 'Note',
      minWidth: 220,
      cell: (row) => (row.kind === 'store' && row.shortUnits > 0 ? 'Below the cover floor' : '—'),
    },
  ]
}

const LAYOUT_FEATURES_CODE = `import { DataTable, Button } from '@navanta-ai/design-system'

<DataTable
  columns={columns}            // Column.subLabel / headerTooltip / headerIcon on the figures
  data={rows}
  rowKey={(row) => row.id}
  headerHeight={44}
  rowBorderColor="#F1F3F5"
  rowHoverBg="var(--surface-hover)"
  edgePaddingX={20}            // first and last cells inset 20px
  rowHoverTransition="none"    // the hover fill lands at once
  stickyHeader                 // headings stay up in the table's scroll box
  stickyLeadingColumnCount={2} // row number + store stay put
  scrollEdgeShadow             // a soft edge once the figures scroll under them
  isSummaryRow={(row) => row.kind === 'total'}
  rowActions={(row) => row.kind === 'total' ? null : <Button size="sm" variant="outline">Review demand</Button>}
  pinnedActions={{ width: 220, buttonMaxWidth: 196 }}
/>`

const ROW_GROUPS_CODE = `import { DataTable, type DataTableGroup } from '@navanta-ai/design-system'

const groups: DataTableGroup<Row>[] = [
  { key: 'total', header: null, isHeaderHidden: true, rows: [totalRow] },
  {
    key: 'allocated',
    bandAppearance: 'section',
    isCollapsible: true,
    isOpen: !folded.has('allocated'),
    onToggle: () => toggle('allocated'),
    header: \`Allocated · \${allocated.length} stores\`,
    rows: allocated,
  },
  // …
]

<DataTable columns={columns} groups={groups} rowKey={(row) => row.id} isSummaryRow={(row) => row.kind === 'total'} />`

const HEADINGS_CODE = `const columns: DataTableColumn<Row>[] = [
  { key: 'forecast', label: 'Final forecast', subLabel: 'as planned', sortable: true, align: 'right', caretSide: 'leading',
    headerTooltip: { title: 'Final forecast', explanation: 'The next four weeks, events included.' }, cell: … },
  { key: 'insight', label: 'Insight', headerIcon: <AiStar size={14} variant="small" />, cell: … },
]`

type SplitRow =
  | { kind: 'total'; storeCount: number; units: number }
  | { kind: 'store'; store: string; units: number }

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

/** Pluralised store count for a band label. */
const storeCountLabel = (count: number) => `${count} ${count === 1 ? 'store' : 'stores'}`

function RowGroupBandsExample() {
  const [foldedGroupKeys, setFoldedGroupKeys] = useState<ReadonlySet<string>>(new Set())
  const toggleGroup = (groupKey: string) =>
    setFoldedGroupKeys((current) => {
      const next = new Set(current)
      if (next.has(groupKey)) next.delete(groupKey)
      else next.add(groupKey)
      return next
    })
  const totalRow: SplitRow = { kind: 'total', storeCount: ALLOCATED_STORES.length + UNALLOCATED_STORES.length, units: 224 }
  const sectionGroup = (groupKey: string, label: string, rows: SplitRow[]): DataTableGroup<SplitRow> => ({
    key: groupKey,
    bandAppearance: 'section',
    isCollapsible: true,
    isOpen: !foldedGroupKeys.has(groupKey),
    onToggle: () => toggleGroup(groupKey),
    header: `${label} · ${storeCountLabel(rows.length)}`,
    rows,
  })
  const groups: DataTableGroup<SplitRow>[] = [
    { key: 'total', header: null, isHeaderHidden: true, rows: [totalRow] },
    sectionGroup('allocated', 'Allocated', ALLOCATED_STORES),
    sectionGroup('unallocated', 'Not allocated', UNALLOCATED_STORES),
  ]
  return (
    <div className="grid w-full grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">Default — the caller draws each band</span>
        <div className="overflow-hidden rounded-lg border border-border bg-white dark:bg-background">
          <DataTable<SplitRow>
            {...PORTAL_TABLE_APPEARANCE}
            columns={SPLIT_COLUMNS}
            rowKey={(row) => (row.kind === 'total' ? 'total' : row.store)}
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
        </div>
      </div>
      <div className="flex flex-col gap-2" data-demo="section-bands">
        <span className="text-xs text-muted-foreground">
          bandAppearance=&quot;section&quot; · isCollapsible · isHeaderHidden · isSummaryRow
        </span>
        <div className="overflow-hidden rounded-lg border border-border bg-white dark:bg-background">
          <DataTable<SplitRow>
            {...PORTAL_TABLE_APPEARANCE}
            edgePaddingX={20}
            columns={SPLIT_COLUMNS}
            rowKey={(row) => (row.kind === 'total' ? 'total' : row.store)}
            groups={groups}
            isSummaryRow={(row) => row.kind === 'total'}
          />
        </div>
      </div>
    </div>
  )
}

function StoreDemandTable({ isConfigured }: { isConfigured: boolean }) {
  const [sort, setSort] = useState<DataTableSortState>({ field: 'lastFourWeeks', dir: 'desc' })
  const rowActions = (row: StoreDemandRow) =>
    row.kind === 'total' ? null : (
      <Button size="sm" variant="outline" title={`${row.store} · its demand`}>
        Review demand
      </Button>
    )
  const rowKey = (row: StoreDemandRow) => (row.kind === 'total' ? 'total' : row.store)
  if (!isConfigured) {
    return (
      <DataTable<StoreDemandRow>
        {...PORTAL_TABLE_APPEARANCE}
        columns={storeDemandColumns()}
        data={STORE_DEMAND_ROWS}
        rowKey={rowKey}
        sort={sort}
        onSortChange={setSort}
        rowActions={rowActions}
      />
    )
  }
  return (
    <DataTable<StoreDemandRow>
      {...PORTAL_TABLE_APPEARANCE}
      edgePaddingX={20}
      rowHoverTransition="none"
      columns={storeDemandColumns()}
      data={STORE_DEMAND_ROWS}
      rowKey={rowKey}
      sort={sort}
      onSortChange={setSort}
      stickyHeader
      stickyLeadingColumnCount={2}
      scrollEdgeShadow
      isSummaryRow={(row) => row.kind === 'total'}
      rowActions={rowActions}
      pinnedActions={{ width: PINNED_ACTIONS_WIDTH, buttonMaxWidth: PINNED_ACTION_BUTTON_MAX_WIDTH }}
    />
  )
}

/** Demos for the DataTable layout features: edge padding, sticky header and columns, pinned actions, summary rows, rich headings and section bands. */
export function DataTableLayoutFeatures({ meta }: { meta: ComponentMeta }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Edge padding · sticky header and columns · pinned actions · summary row
        </span>
        <p className="text-sm text-[var(--text-secondary)]">
          The same table twice. Below it is configured: 20px edge padding, the row number and store pinned while the
          figures scroll (a soft edge appears once they do), the total drawn as a summary row, and the hover action in a
          column of its own pinned to the right edge — scroll to the end and every row shows it under its
          &quot;Action&quot; heading.
        </p>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => LAYOUT_FEATURES_CODE}
          renderPreview={() => (
            <div className="flex w-full flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs text-muted-foreground">Default</span>
                <div className="w-full max-w-[1040px] overflow-hidden rounded-xl border border-border bg-white dark:bg-background">
                  <StoreDemandTable isConfigured={false} />
                </div>
              </div>
              <div className="flex flex-col gap-2" data-demo="layout-features">
                <span className="text-xs text-muted-foreground">Configured</span>
                <div className="w-full max-w-[1040px] overflow-hidden rounded-xl border border-border bg-white dark:bg-background">
                  <StoreDemandTable isConfigured />
                </div>
              </div>
            </div>
          )}
        />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Bounded scroll box · sticky header
        </span>
        <p className="text-sm text-[var(--text-secondary)]">
          <code>maxBodyHeight</code> holds the table to 220px; the headings stay up while the rows scroll under them.
        </p>
        <div
          className="w-full max-w-[720px] overflow-hidden rounded-xl border border-border bg-white dark:bg-background"
          data-demo="bounded-body"
        >
          <DataTable<StoreDemandRow>
            {...PORTAL_TABLE_APPEARANCE}
            columns={storeDemandColumns().slice(1, 5)}
            data={STORE_DEMAND_ROWS}
            rowKey={(row) => (row.kind === 'total' ? 'total' : row.store)}
            stickyHeader
            maxBodyHeight={220}
            isSummaryRow={(row) => row.kind === 'total'}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Headings · subLabel · headerTooltip · headerIcon
        </span>
        <p className="text-sm text-[var(--text-secondary)]">
          Hover a two-line heading for its tooltip. A two-line heading that sorts draws the small arrow pair; a one-line
          heading keeps the 14px caret.
        </p>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => HEADINGS_CODE}
          renderPreview={() => (
            <div className="w-full overflow-hidden rounded-xl border border-border bg-white dark:bg-background" data-demo="headings">
              <StoreDemandTable isConfigured={false} />
            </div>
          )}
        />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Row groups · section bands · collapsible
        </span>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => ROW_GROUPS_CODE}
          renderPreview={() => <RowGroupBandsExample />}
        />
      </div>
    </>
  )
}
