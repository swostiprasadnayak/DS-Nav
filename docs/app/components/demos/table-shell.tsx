'use client'

import React from 'react'
import { DataTable, EmptyState, TableShell, type DataTableColumn } from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

type Row = { id: string; to: string; units: number }
const ROWS: Row[] = [{ id: 'SH-2001', to: 'Savannah, GA', units: 120 }, { id: 'SH-2002', to: 'Reno, NV', units: 84 }, { id: 'SH-2003', to: 'Joliet, IL', units: 210 }]
const COLS: DataTableColumn<Row>[] = [
  { key: 'id', label: 'Shipment', width: 120, cell: (r) => r.id },
  { key: 'to', label: 'Destination', cell: (r) => r.to },
  { key: 'units', label: 'Units', align: 'right', width: 80, cell: (r) => r.units },
]

function Shell({ rows = ROWS, placeholder = 'Search shipment or city', empty = true }: { rows?: Row[]; placeholder?: string; empty?: boolean }) {
  const [q, setQ] = React.useState('')
  const [s, setS] = React.useState(10)
  return (
    <TableShell
      title="Shipments"
      icon={Package}
      customize={false}
      totalItems={rows.length}
      currentPage={1}
      onPageChange={() => {}}
      pageSize={s}
      onPageSizeChange={setS}
      searchValue={q}
      onSearchChange={setQ}
      searchPlaceholder={placeholder}
      bodyMinHeight={rows.length ? 0 : 160}
      emptyState={empty ? <EmptyState icon={<Package weight="duotone" />} title="No shipments yet" /> : undefined}
    >
      <DataTable<Row> columns={COLS} data={rows} rowKey={(r) => r.id} />
    </TableShell>
  )
}

/** Shrinks a 560px-wide shell to fit a Do/Don't box. */
const Fit = ({ children, h = 230 }: { children: React.ReactNode; h?: number }) => (
  <div className="relative overflow-hidden" style={{ width: 308, height: h }}>
    <div className="absolute left-0 top-0 w-[560px] origin-top-left scale-[0.55] rounded-xl border border-border">{children}</div>
  </div>
)

export const tableShellDemos: ComponentDemos = {
  guide: [{ do: <Fit><Shell /></Fit>, dont: <Fit><Shell placeholder="Search…" /></Fit> }],
  a11y: [{ do: <Fit h={200}><Shell rows={[]} /></Fit>, dont: <Fit h={200}><Shell rows={[]} empty={false} /></Fit> }],
  anatomy: [
    {
      height: 440,
      markers: [
        { target: '[data-anatomy] [class*="leading-[1.4]"]', side: 'left' },
        { target: '[data-anatomy] input', side: 'top' },
        { target: '[data-anatomy] table', side: 'left' },
        { target: '[data-anatomy] nav[aria-label=Pagination]', side: 'bottom' },
      ],
      view: <div data-anatomy className="w-[560px] rounded-xl border border-border"><Shell /></div>,
    },
  ],
  preview: <div className="relative h-[90px] w-[170px] overflow-hidden"><div className="absolute left-0 top-0 w-[560px] origin-top-left scale-[0.3] rounded-xl border border-border"><Shell /></div></div>,
}
