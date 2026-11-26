import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DataTable,
  Input,
  type DataTableColumn,
} from '@navanta-ai/design-system'

interface DuePurchaseOrder {
  id: string
  vendor: string
  units: number
}

const duePurchaseOrders: DuePurchaseOrder[] = [
  { id: 'PO-2041', vendor: 'Northwind Foods', units: 1200 },
  { id: 'PO-2043', vendor: 'Contoso Packaging', units: 640 },
  { id: 'PO-2050', vendor: 'Fabrikam Dairy', units: 2160 },
]

const columns: DataTableColumn<DuePurchaseOrder>[] = [
  { key: 'id', label: 'PO', width: 110, cell: (row) => row.id },
  { key: 'vendor', label: 'Vendor', cell: (row) => row.vendor },
  { key: 'units', label: 'Units', align: 'right', width: 90, cell: (row) => row.units.toLocaleString('en-US') },
]

const fillRateByWeek = [62, 74, 70, 81, 88, 84, 91, 95]

const meta = {
  title: 'Components/Card',
  component: Card,
  args: { padding: 'default', radius: 'xl', shadow: 'default', borderTone: 'default', hoverable: false },
  argTypes: {
    padding: { control: 'inline-radio', options: ['default', 'compact', 'none'] },
    radius: { control: 'inline-radio', options: ['xl', 'lg'] },
    shadow: { control: 'inline-radio', options: ['default', 'none'] },
    borderTone: { control: 'inline-radio', options: ['default', 'strong'] },
  },
  render: (args) => (
    <Card {...args} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Dealer credit limit</CardTitle>
        <CardDescription>Floor &amp; More, Dalton · account 40118</CardDescription>
        <CardAction>
          <Button variant="link" size="md" onClick={fn()}>History</Button>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input label="New limit (USD)" defaultValue="250,000" />
        <Input label="Reason" placeholder="e.g. Q4 stocking order" />
      </CardContent>
      <CardFooter className="flex-col gap-2 border-t">
        <Button variant="primary" size="md" fullWidth>Submit for approval</Button>
        <Button variant="outline" size="md" fullWidth>Cancel</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Hoverable: Story = { args: { hoverable: true } }
export const Flat: Story = { args: { shadow: 'none', borderTone: 'strong' } }

export const CompactWithFlushTable: Story = {
  args: { padding: 'compact', shadow: 'none', borderTone: 'strong' },
  render: (args) => (
    <Card {...args} className="w-full max-w-[520px] overflow-hidden">
      <CardHeader>
        <CardTitle size="sm">Purchase orders due</CardTitle>
        <CardDescription size="sm">Arriving in the next 14 days</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">Explain</Button>
        </CardAction>
      </CardHeader>
      <CardContent flush>
        <DataTable columns={columns} data={duePurchaseOrders} rowKey={(row) => row.id} rowHeight={44} />
      </CardContent>
    </Card>
  ),
}

export const CompactChart: Story = {
  args: { padding: 'compact', borderTone: 'strong' },
  render: (args) => (
    <Card {...args} className="w-full max-w-[340px]">
      <CardHeader>
        <CardTitle size="xs">Fill rate</CardTitle>
        <CardDescription size="xs">Last 8 weeks</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-[120px] items-end gap-2" aria-hidden="true">
          {fillRateByWeek.map((percent, week) => (
            <div key={week} className="flex-1 rounded-t-[4px] bg-[var(--chart-2)]" style={{ height: `${percent}%` }} />
          ))}
        </div>
      </CardContent>
    </Card>
  ),
}

export const InlinePanel: Story = {
  args: { radius: 'lg', padding: 14, shadow: 'none', borderTone: 'strong' },
  render: (args) => (
    <Card {...args} className="w-full max-w-[340px] gap-3">
      <CardTitle size="xs">Add demand</CardTitle>
      <Input placeholder="Units" />
      <div className="flex justify-end gap-2">
        <Button size="sm" variant="outline">Cancel</Button>
        <Button size="sm">Add</Button>
      </div>
    </Card>
  ),
}
