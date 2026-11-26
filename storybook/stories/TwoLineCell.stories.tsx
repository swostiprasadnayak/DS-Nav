import type { Meta, StoryObj } from '@storybook/react-vite'
import { DataTable, TwoLineCell, type DataTableColumn } from '@navanta-ai/design-system'

interface Dealer {
  id: string
  name: string
  city: string
  openOrders: number
  balance: number
}

const dealers: Dealer[] = [
  { id: 'D-118', name: 'Floor & More', city: 'Dalton, GA', openOrders: 6, balance: 18240 },
  { id: 'D-204', name: 'Carpet Barn', city: 'Chattanooga, TN', openOrders: 2, balance: 6420.5 },
  { id: 'D-311', name: 'Allied Interiors and Commercial Flooring Supply', city: 'Atlanta, GA', openOrders: 11, balance: 40975 },
]

const usd = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const meta = {
  title: 'Components/Table/TwoLineCell',
  component: TwoLineCell,
  args: {
    title: 'Floor & More',
    subtitle: 'Dalton, GA · D-118',
    titleWeight: 'regular',
    align: 'left',
    lineGap: 0,
    lineHeight: 'default',
    truncate: false,
    tabularNumbers: false,
  },
  argTypes: {
    titleWeight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold'] },
    align: { control: 'inline-radio', options: ['left', 'right'] },
    lineHeight: { control: 'inline-radio', options: ['default', 'inherit'] },
    titleColor: { control: 'color' },
  },
} satisfies Meta<typeof TwoLineCell>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const TitleOnly: Story = { args: { subtitle: undefined } }
export const Semibold: Story = { args: { titleWeight: 'semibold' } }
export const RightAlignedFigure: Story = { args: { title: '$18,240.00', subtitle: '6 open orders', align: 'right', tabularNumbers: true } }
export const Truncated: Story = {
  args: { title: 'Allied Interiors and Commercial Flooring Supply', subtitle: 'Atlanta, GA · D-311 · Key account since 2014', truncate: true },
  decorators: [(Story) => <div className="w-[200px]"><Story /></div>],
}
export const CustomColorAndGap: Story = { args: { title: 'Past due', subtitle: '42 days', titleColor: '#b91c1c', lineGap: 4 } }

const columns: DataTableColumn<Dealer>[] = [
  { key: 'name', label: 'Dealer', cell: (row) => <TwoLineCell title={row.name} subtitle={`${row.city} · ${row.id}`} truncate /> },
  {
    key: 'balance',
    label: 'Balance',
    align: 'right',
    cell: (row) => <TwoLineCell title={usd(row.balance)} subtitle={`${row.openOrders} open orders`} align="right" tabularNumbers />,
  },
]

export const InADataTable: Story = {
  render: () => (
    <div className="max-w-[560px]">
      <DataTable columns={columns} data={dealers} rowKey={(row) => row.id} />
    </div>
  ),
}
