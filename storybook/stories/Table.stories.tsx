import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Receipt } from '@phosphor-icons/react'
import { EmptyState, Table, type TableStatusKey } from '@navanta-ai/design-system'

interface SalesOrder {
  id: string
  dealer: string
  city: string
  initials: string
  status: TableStatusKey
  orderedOn: string
  total: number
}

const SALES_ORDERS: SalesOrder[] = [
  { id: 'SO-10421', dealer: 'Floor & More', city: 'Dalton, GA', initials: 'FM', status: 'open', orderedOn: '2026-11-02', total: 18240 },
  { id: 'SO-10422', dealer: 'Carpet Barn', city: 'Reno, NV', initials: 'CB', status: 'shipped', orderedOn: '2026-10-28', total: 6420.5 },
  { id: 'SO-10423', dealer: 'Allied Interiors', city: 'Joliet, IL', initials: 'AI', status: 'on-hold', orderedOn: '2026-10-21', total: 2310 },
  { id: 'SO-10424', dealer: 'Summit Flooring', city: 'Tracy, CA', initials: 'SF', status: 'delivered', orderedOn: '2026-10-14', total: 40975 },
  { id: 'SO-10425', dealer: 'Coastal Tile Supply', city: 'Savannah, GA', initials: 'CT', status: 'cancelled', orderedOn: '2026-10-09', total: 980 },
]

const formatMoney = (amount: number) => amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

const SimpleRows = () => (
  <>
    <Table.Header>
      <Table.Row>
        <Table.HeadCell>Order</Table.HeadCell>
        <Table.HeadCell>Dealer</Table.HeadCell>
        <Table.HeadCell>City</Table.HeadCell>
        <Table.HeadCell align="right">Total</Table.HeadCell>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {SALES_ORDERS.map((order) => (
        <Table.Row key={order.id}>
          <Table.Cell mono>{order.id}</Table.Cell>
          <Table.Cell>{order.dealer}</Table.Cell>
          <Table.Cell>{order.city}</Table.Cell>
          <Table.Cell align="right">{formatMoney(order.total)}</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </>
)

/**
 * @deprecated The compound Table is retired in favour of DataTable and is removed in v0.5.0.
 * Kept here because TableShell and existing screens still use it.
 */
const meta = {
  title: 'Components/Table/Table (deprecated)',
  component: Table,
  args: { variant: 'default', striped: false, hoverable: true, compact: false, stickyHeader: false, children: <SimpleRows /> },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'borderless'] },
    rowHeight: { control: 'select', options: [undefined, 'auto', 44, 56] },
    children: { control: false },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Striped: Story = { args: { striped: true } }
export const Compact: Story = { args: { compact: true } }

/** The standard cell variants: id, party, status dots, pill, date. */
export const CellVariants: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.HeadCell>#</Table.HeadCell>
          <Table.HeadCell>Order</Table.HeadCell>
          <Table.HeadCell>Ship to</Table.HeadCell>
          <Table.HeadCell>Status</Table.HeadCell>
          <Table.HeadCell>Priority</Table.HeadCell>
          <Table.HeadCell>Ordered</Table.HeadCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {SALES_ORDERS.map((order, index) => (
          <Table.Row key={order.id}>
            <Table.Cell variant="serial" value={String(index + 1)} />
            <Table.Cell variant="id" value={order.id} href={`#${order.id}`} />
            <Table.Cell variant="party" title={order.dealer} subtitle={order.city} avatar={{ initials: order.initials }} />
            <Table.Cell variant="status" status={order.status} />
            <Table.Cell
              variant="pill"
              label={order.total > 10000 ? 'Large order' : 'Standard'}
              pillVariant={order.total > 10000 ? 'info' : 'neutral'}
            />
            <Table.Cell variant="date" date={order.orderedOn} now={new Date('2026-11-26')} />
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  ),
}

/** Sortable headings with a selected row. */
export const SortableHeadings: Story = {
  render: (args) => {
    const [direction, setDirection] = useState<'asc' | 'desc'>('desc')
    const sorted = [...SALES_ORDERS].sort((a, b) => (direction === 'asc' ? a.total - b.total : b.total - a.total))
    return (
      <Table {...args}>
        <Table.Header>
          <Table.Row>
            <Table.HeadCell>Order</Table.HeadCell>
            <Table.HeadCell ai>Dealer</Table.HeadCell>
            <Table.HeadCell
              align="right"
              sortable
              sortDirection={direction}
              onSort={() => setDirection((current) => (current === 'asc' ? 'desc' : 'asc'))}
            >
              Total
            </Table.HeadCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {sorted.map((order) => (
            <Table.Row key={order.id} selected={order.id === 'SO-10423'}>
              <Table.Cell mono>{order.id}</Table.Cell>
              <Table.Cell>{order.dealer}</Table.Cell>
              <Table.Cell align="right">{formatMoney(order.total)}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    )
  },
}

/** Borderless key/value rows, as in a statement's net requirement breakdown. */
export const BorderlessKeyValue: Story = {
  args: { variant: 'borderless', rowHeight: 'auto', compact: true, 'aria-label': 'Net requirement' },
  render: (args) => (
    <div style={{ maxWidth: 640 }}>
      <Table {...args}>
        <Table.Body>
          {[
            { label: 'Forecast, next 4 weeks', value: '1,410', explanation: 'Final forecast, events included' },
            { label: 'Less stock on hand', value: '− 860', explanation: 'Across 6 stores' },
            { label: 'Less open orders', value: '− 338', explanation: 'SO-10421, SO-10424' },
            { label: 'Net requirement', value: '212', explanation: 'Units to order', isResult: true },
          ].map((step) => (
            <Table.Row key={step.label} style={step.isResult ? { borderTop: '1px solid var(--border)' } : undefined}>
              <Table.Cell isRowHeader className={step.isResult ? 'font-semibold' : undefined}>
                {step.label}
              </Table.Cell>
              <Table.Cell align="right" className={step.isResult ? 'font-semibold tabular-nums' : 'tabular-nums'}>
                {step.value}
              </Table.Cell>
              <Table.Cell align="left" className="text-[13px]">
                {step.explanation}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </div>
  ),
}

/** No rows: `Table.Empty` keeps the headings and centres an empty state. */
export const Empty: Story = {
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Row>
          <Table.HeadCell>Order</Table.HeadCell>
          <Table.HeadCell>Dealer</Table.HeadCell>
          <Table.HeadCell align="right">Total</Table.HeadCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Empty minHeight={240}>
          <EmptyState icon={<Receipt weight="duotone" />} title="No orders this week" description="New dealer orders show up here." />
        </Table.Empty>
      </Table.Body>
    </Table>
  ),
}
