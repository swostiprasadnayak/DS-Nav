import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { BulkActionBar, Button } from '@navanta-ai/design-system'
import { Check, Export, Trash } from '@phosphor-icons/react'

const meta = {
  title: 'Components/BulkActionBar',
  component: BulkActionBar,
  args: {
    selectedLabel: '3 selected · 120 units',
    onClear: fn(),
    clearLabel: 'Clear',
    children: (
      <Button size="sm" iconLeft={<Check size={14} weight="bold" />} onClick={fn()}>
        Approve 3 orders
      </Button>
    ),
  },
  argTypes: { children: { control: false } },
  decorators: [(Story) => <div className="w-full max-w-[720px] overflow-hidden rounded-lg border border-border"><Story /></div>],
} satisfies Meta<typeof BulkActionBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithoutClear: Story = { args: { selectedLabel: '12 selected', onClear: undefined, children: <Button size="sm">Override · 12 lines</Button> } }
export const SeveralActions: Story = {
  args: {
    selectedLabel: '8 dealers selected',
    clearLabel: 'Deselect all',
    children: (
      <>
        <Button size="sm" variant="outline" iconLeft={<Export size={14} />}>Export</Button>
        <Button size="sm" variant="destructive" iconLeft={<Trash size={14} />}>Remove from rule</Button>
      </>
    ),
  },
}
export const NothingSelected: Story = {
  args: {
    selectedLabel: '0 selected',
    children: <Button size="sm" disabled iconLeft={<Check size={14} weight="bold" />}>Approve 0 orders</Button>,
  },
}
