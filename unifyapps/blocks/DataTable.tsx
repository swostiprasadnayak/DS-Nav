import type { ReactNode } from 'react'
import { DataTable, Pill, type DataTableColumn } from './ds'
import { defaultsOf } from './spec'
import spec from './DataTable.props.json'

type Row = Record<string, unknown>
type PillTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral'

export interface DataTableBlockColumn {
  key: string
  label: string
  align?: 'left' | 'right' | 'center'
  sortable?: boolean
  width?: number
  format?: 'text' | 'number' | 'currency' | 'percent' | 'date' | 'pill'
  tones?: Record<string, PillTone>
}

export interface DataTableBlockProps {
  columns?: DataTableBlockColumn[]
  rows?: Row[]
  rowKey?: string
  currency?: string
  emptyMessage?: string
  isLoading?: boolean
  value?: Row | null
  /** UnifyApps: updateData({ value: row }) then emitOnChange, when a row is clicked. */
  onChange?: (row: Row) => void
}

const NUMERIC_FORMATS = new Set(['number', 'currency', 'percent'])

function formatCell(raw: unknown, column: DataTableBlockColumn, currency: string): ReactNode {
  if (raw === null || raw === undefined || raw === '') return '—'
  const number = typeof raw === 'number' ? raw : Number(raw)
  switch (column.format) {
    case 'number':
      return Number.isFinite(number) ? number.toLocaleString() : String(raw)
    case 'currency':
      return Number.isFinite(number) ? number.toLocaleString(undefined, { style: 'currency', currency }) : String(raw)
    case 'percent':
      // A fraction: 0.42 reads 42%.
      return Number.isFinite(number) ? number.toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 1 }) : String(raw)
    case 'date': {
      const date = new Date(raw as string | number)
      return Number.isNaN(date.getTime()) ? String(raw) : date.toLocaleDateString()
    }
    case 'pill':
      return <Pill variant={column.tones?.[String(raw)] ?? 'neutral'}>{String(raw)}</Pill>
    default:
      return String(raw)
  }
}

export default function DataTableBlock(props: DataTableBlockProps) {
  const { columns, rows, rowKey, currency, emptyMessage, isLoading, onChange } = { ...defaultsOf(spec), ...props } as DataTableBlockProps
  const key = rowKey || 'id'

  const tableColumns: DataTableColumn<Row>[] = (Array.isArray(columns) ? columns : []).map((column) => ({
    key: column.key,
    label: column.label,
    sortable: column.sortable,
    width: column.width,
    align: column.align ?? (column.format && NUMERIC_FORMATS.has(column.format) ? 'right' : 'left'),
    cell: (row) => formatCell(row[column.key], column, currency || 'USD'),
  }))

  return (
    <DataTable<Row>
      columns={tableColumns}
      data={Array.isArray(rows) ? rows : []}
      rowKey={(row) => String(row[key])}
      sortMode="client"
      isLoading={isLoading}
      emptyState={emptyMessage}
      onRowClick={(row) => onChange?.(row)}
    />
  )
}
