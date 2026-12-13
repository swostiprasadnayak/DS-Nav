import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { CopyButton } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/CopyButton',
  component: CopyButton,
  args: {
    value: 'ORD-1847',
    label: 'order number',
    size: 'sm',
    disabled: false,
    onCopy: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  render: (args) => (
    <span className="inline-flex items-center gap-1 text-[14px] text-foreground">
      {args.value}
      <CopyButton {...args} />
    </span>
  ),
} satisfies Meta<typeof CopyButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** No `label`: the button is named after the value ("Copy TRK-55012"). */
export const NamedByValue: Story = { args: { value: 'TRK-55012', label: undefined } }

/** `md` (14px icon), for record fields. */
export const Medium: Story = { args: { size: 'md', value: 'INV-30219', label: 'invoice number' } }

export const Disabled: Story = { args: { disabled: true } }

export const LongValue: Story = {
  args: { value: 'SHIP-2026-11-0042-NORTH-DOCK-07', label: 'shipment reference' },
  decorators: [(Story) => <div style={{ width: 220 }}><Story /></div>],
  render: (args) => (
    <span className="flex min-w-0 items-start gap-1 text-[14px] text-foreground">
      <span className="min-w-0 [overflow-wrap:anywhere]">{args.value}</span>
      <CopyButton {...args} />
    </span>
  ),
}

/** The row's own click does not fire when the copy button is pressed. */
export const InsideClickableRow: Story = {
  args: { onClick: fn() },
  render: (args) => (
    <div
      onClick={() => console.info('Row opened')}
      className="flex w-[320px] items-center justify-between rounded-md border border-border px-3 py-2 text-[14px] text-foreground hover:bg-muted"
    >
      <span className="inline-flex items-center gap-1">
        {args.value}
        <CopyButton {...args} />
      </span>
      <span className="text-muted-foreground">Open</span>
    </div>
  ),
}
