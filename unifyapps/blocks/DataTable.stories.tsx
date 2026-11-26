import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import DataTableBlock from './DataTable'
import { argTypesOf, defaultsOf } from './spec'
import spec from './DataTable.props.json'

const columns = [
  { key: 'id', label: 'Order', sortable: true },
  { key: 'dealer', label: 'Dealer', sortable: true },
  { key: 'status', label: 'Status', format: 'pill', tones: { Open: 'info', Shipped: 'success', 'On hold': 'warning' } },
  { key: 'placed', label: 'Placed', format: 'date', sortable: true },
  { key: 'total', label: 'Total', format: 'currency', sortable: true },
] as const

const rows = [
  { id: 'SO-10421', dealer: 'Floor & More, Dalton', status: 'Open', placed: '2026-11-02', total: 18240 },
  { id: 'SO-10422', dealer: 'Carpet Barn', status: 'Shipped', placed: '2026-10-28', total: 6420.5 },
  { id: 'SO-10423', dealer: 'Allied Interiors', status: 'On hold', placed: '2026-11-11', total: 2310 },
]

const meta = {
  title: 'UnifyApps/DataTable',
  component: DataTableBlock,
  tags: ['unifyapps'],
  args: { ...defaultsOf(spec), columns: [...columns], rows, onChange: fn() },
  argTypes: argTypesOf(spec),
} satisfies Meta<typeof DataTableBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Empty: Story = { args: { rows: [], emptyMessage: 'No orders match these filters.' } }
export const Loading: Story = { args: { isLoading: true } }
