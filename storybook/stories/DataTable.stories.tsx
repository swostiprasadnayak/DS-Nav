import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { DataTable, Pill, type DataTableColumn } from '@navanta-ai/design-system'

interface Order {
  id: string
  dealer: string
  status: 'Open' | 'Shipped' | 'On hold'
  total: number
}

const orders: Order[] = [
  { id: 'SO-10421', dealer: 'Floor & More, Dalton', status: 'Open', total: 18240 },
  { id: 'SO-10422', dealer: 'Carpet Barn', status: 'Shipped', total: 6420.5 },
  { id: 'SO-10423', dealer: 'Allied Interiors', status: 'On hold', total: 2310 },
  { id: 'SO-10424', dealer: 'Summit Flooring', status: 'Open', total: 40975 },
]

const tone = { Open: 'info', Shipped: 'success', 'On hold': 'warning' } as const

const columns: DataTableColumn<Order>[] = [
  { key: 'id', label: 'Order', sortable: true, cell: (row) => row.id },
  { key: 'dealer', label: 'Dealer', sortable: true, cell: (row) => row.dealer },
  { key: 'status', label: 'Status', cell: (row) => <Pill variant={tone[row.status]}>{row.status}</Pill> },
  {
    key: 'total',
    label: 'Total',
    align: 'right',
    sortable: true,
    cell: (row) => row.total.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
  },
]

const meta = {
  title: 'Components/DataTable',
  component: DataTable,
  args: { columns, data: orders, rowKey: (row: Order) => row.id, onRowClick: fn(), sortMode: 'client' },
} satisfies Meta<typeof DataTable<Order>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Loading: Story = { args: { isLoading: true } }
export const Empty: Story = { args: { data: [], emptyState: 'No orders match these filters.' } }
