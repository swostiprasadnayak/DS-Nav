'use client'

import React from 'react'
import { DataTable, Pill, TableShell, TextLinkButton, type DataTableColumn } from '@navanta-ai/design-system'
import type { ComponentDemos } from './types'

type Order = { id: string; supplier: string; units: number; value: string; late: boolean }
const ORDERS: Order[] = [
  { id: 'PO-10482', supplier: 'Acme Co', units: 120, value: '$4,800', late: true },
  { id: 'PO-10491', supplier: 'Delta Ltd', units: 64, value: '$2,150', late: false },
]
const key = (r: Order) => r.id
const noop = () => {}

const Mini = ({ columns, data = ORDERS, onRowClick, emptyState, width = 280 }: { columns: DataTableColumn<Order>[]; data?: Order[]; onRowClick?: (r: Order) => void; emptyState?: React.ReactNode; width?: number }) => (
  <div style={{ width }} className="overflow-hidden rounded-md border border-[#e4e4e7] bg-white text-left dark:border-border dark:bg-background">
    <DataTable columns={columns} data={data} rowKey={key} rowHeight={36} headerHeight={36} ariaLabel="Orders" onRowClick={onRowClick} emptyState={emptyState} reserveRowCount={data.length ? undefined : 2} />
  </div>
)

const po: DataTableColumn<Order> = { key: 'id', label: 'PO', cell: (r) => r.id }
const poLink: DataTableColumn<Order> = { key: 'id', label: 'PO', stopRowClick: true, cell: (r) => <TextLinkButton onClick={noop}>{r.id}</TextLinkButton> }
const units = (align?: 'left' | 'right'): DataTableColumn<Order> => ({ key: 'units', label: 'Units', align, cell: (r) => r.units })
const value: DataTableColumn<Order> = { key: 'value', label: 'Value', align: 'right', cell: (r) => r.value }
const supplier: DataTableColumn<Order> = { key: 'supplier', label: 'Supplier', cell: (r) => r.supplier }
const status: DataTableColumn<Order> = { key: 'late', label: 'Status', align: 'right', cell: (r) => <Pill variant={r.late ? 'danger' : 'neutral'}>{r.late ? 'Late' : 'On time'}</Pill> }
const dot: DataTableColumn<Order> = { key: 'late', label: 'Status', align: 'right', cell: (r) => <span className="inline-block size-2.5 rounded-full" style={{ background: r.late ? '#dc2626' : '#a1a1aa' }} /> }
const Empty = <div className="py-4 text-center text-[13px] text-[var(--text-secondary)]">No late orders</div>

export const dataTableDemos: ComponentDemos = {
  guide: [
    { do: <Mini columns={[po, units('left'), value]} />, dont: <Mini columns={[po, units('right'), value]} /> },
    { do: <Mini columns={[po, supplier]} data={[]} emptyState={Empty} />, dont: <Mini columns={[po, supplier]} data={[]} emptyState={<span />} /> },
    { do: <Mini columns={[poLink, supplier]} onRowClick={noop} />, dont: <Mini columns={[po, supplier]} onRowClick={noop} /> },
  ],
  a11y: [
    { do: <Mini columns={[poLink, supplier]} onRowClick={noop} />, dont: <Mini columns={[po, supplier]} onRowClick={noop} /> },
    { do: <Mini columns={[po, status]} />, dont: <Mini columns={[po, dot]} /> },
  ],
  anatomy: [
    {
      height: 320,
      markers: [
        { target: '[data-anatomy] thead tr', side: 'left' },
        { target: '[data-anatomy] thead th:nth-child(1) span', side: 'top' },
        { target: '[data-anatomy] thead th:nth-child(2) svg', side: 'top' },
        { target: '[data-anatomy] tbody tr:nth-child(1)', side: 'left' },
        { target: '[data-anatomy] tbody tr:nth-child(2) td:nth-child(2)', side: 'bottom' },
      ],
      view: (
        <div data-anatomy className="w-[300px] scale-[1.35] overflow-hidden rounded-md border border-[#e4e4e7] bg-white dark:border-border dark:bg-background">
          <DataTable
            columns={[po, { ...units('left'), sortable: true }, value]}
            data={ORDERS}
            rowKey={key}
            rowHeight={44}
            headerHeight={40}
            ariaLabel="Orders"
            sort={{ field: 'units', dir: 'desc' }}
            onSortChange={noop}
          />
        </div>
      ),
    },
  ],
  preview: <div className="pointer-events-none origin-center scale-[0.6]"><Mini columns={[po, supplier, value]} /></div>,
}

export const tableShellPreview = (
  <div className="relative h-[92px] w-[190px] overflow-hidden rounded-sm">
    <div className="absolute left-0 top-0 w-[420px] origin-top-left scale-[0.45]">
    <TableShell title="Open orders" totalItems={2} currentPage={1} onPageChange={noop} pageSize={10} onPageSizeChange={noop}>
      <DataTable columns={[po, supplier, value]} data={ORDERS} rowKey={key} rowHeight={36} headerHeight={36} ariaLabel="Open orders" />
    </TableShell>
    </div>
  </div>
)
