'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowSquareOut, Package } from '@phosphor-icons/react'
import {
  DataTable,
  EmptyState,
  Switch,
  TableShell,
  type DataTableColumn,
} from '@navanta-ai/design-system'
import { TableShellPlayground } from '@/app/components/table-shell-playground'
import { DynamicCodeBlock } from '@/app/components/dynamic-code-block'
import type { ComponentMeta } from '@/lib/component-registry'
import { TableShellSlotsExample } from './table-shell-slots-demo'

type Shipment = { id: string; destination: string; units: number }

const SHIPMENTS: Shipment[] = Array.from({ length: 23 }, (_, shipmentIndex) => ({
  id: `SH-${2001 + shipmentIndex}`,
  destination: ['Savannah, GA', 'Reno, NV', 'Joliet, IL', 'Tracy, CA'][shipmentIndex % 4],
  units: 40 + ((shipmentIndex * 37) % 260),
}))

const SHIPMENT_COLUMNS: DataTableColumn<Shipment>[] = [
  { key: 'id', label: 'Shipment', width: 140, cell: (shipment) => shipment.id },
  { key: 'destination', label: 'Destination', cell: (shipment) => shipment.destination },
  { key: 'units', label: 'Units', align: 'right', width: 100, cell: (shipment) => shipment.units },
]

const LOADING_CODE = `import { TableShell, DataTable, EmptyState } from '@navanta-ai/design-system'

const { data, isLoading } = useShipments({ page, pageSize })

// Pass isLoading ONCE, on the shell — the DataTable inside inherits it.
<TableShell
  title="Shipments"
  totalItems={data?.total ?? 0}
  currentPage={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={setPageSize}
  isLoading={isLoading}
  emptyState={<EmptyState title="No shipments yet" />}
>
  <DataTable columns={columns} data={data?.rows ?? []} rowKey={(row) => row.id} />
</TableShell>`

/**
 * TableShell + DataTable loading: isLoading goes on the shell only. While loading the
 * empty state is held back, the footer shows a count skeleton instead of
 * "No results", and the DataTable renders a full page of skeleton rows.
 */
function TableShellLoadingExample() {
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const visibleShipments = isLoading ? [] : SHIPMENTS.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Loading state · TableShell + DataTable
      </span>
      <p className="text-sm text-muted-foreground">
        <code>isLoading</code> is passed to <code>TableShell</code> only. The empty state never flashes, the footer
        shows a count skeleton instead of &ldquo;No results&rdquo;, the toolbar stays usable, and the{' '}
        <code>DataTable</code> inside renders one skeleton row per page slot.
      </p>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="border-b border-border bg-[#fafafa] px-4 py-3 dark:bg-muted/10">
          <Switch label="Loading" checked={isLoading} onCheckedChange={setIsLoading} />
        </div>
        <div className="bg-white p-6 dark:bg-background">
          <TableShell
            title="Shipments"
            icon={Package}
            customize={false}
            totalItems={isLoading ? 0 : SHIPMENTS.length}
            currentPage={page}
            onPageChange={setPage}
            pageSize={pageSize}
            onPageSizeChange={setPageSize}
            isLoading={isLoading}
            emptyState={<EmptyState icon={<Package weight="duotone" />} title="No shipments yet" />}
          >
            <DataTable<Shipment>
              columns={SHIPMENT_COLUMNS}
              data={visibleShipments}
              rowKey={(shipment) => shipment.id}
            />
          </TableShell>
        </div>
        <div className="relative border-t border-border">
          <DynamicCodeBlock code={LOADING_CODE} />
        </div>
      </div>
    </div>
  )
}

export function TableShellDemo({ meta: _ }: { meta: ComponentMeta }) {
  return (
    <div className="flex flex-col gap-10">
      <div className="space-y-3">
        <div className="flex justify-end gap-4">
          <Link
            href="/playground/product-catalog"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-link)] hover:underline"
          >
            Product Catalog template
            <ArrowSquareOut size={14} weight="bold" />
          </Link>
          <Link
            href="/playground/table-shell"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-link)] hover:underline"
          >
            Open full-page playground
            <ArrowSquareOut size={14} weight="bold" />
          </Link>
        </div>
        <TableShellPlayground />
      </div>
      <TableShellLoadingExample />
      <TableShellSlotsExample />
    </div>
  )
}
