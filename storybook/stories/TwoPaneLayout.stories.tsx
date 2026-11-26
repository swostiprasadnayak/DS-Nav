import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  SelectableList,
  SelectableListItem,
  SwapButton,
  TwoPaneCard,
  TwoPaneLayout,
  TwoPaneListBody,
  type TwoPaneLayoutProps,
} from '@navanta-ai/design-system'
import { SidebarSimple } from '@phosphor-icons/react'

const skus = Array.from({ length: 14 }, (_, index) => ({
  id: `sku-${index}`,
  code: `FS${5300 + index * 7}`,
  context: `Over plan at ${(index % 4) + 1} stores`,
}))

function FoldButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-7 place-items-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--muted)]"
    >
      <SidebarSimple size={16} />
    </button>
  )
}

/** A SKU list beside its detail card; the list folds away and back. */
function PlannerLayout(args: TwoPaneLayoutProps) {
  const [isListOpen, setIsListOpen] = useState(args.isListOpen ?? true)
  const [selectedId, setSelectedId] = useState<string | null>(skus[0].id)
  const selected = skus.find((sku) => sku.id === selectedId)
  return (
    <TwoPaneLayout
      {...args}
      detailLabel={selected?.code ?? args.detailLabel}
      isListOpen={isListOpen}
      list={
        <>
          <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 pb-3 pt-3.5">
            <span className="text-sm font-semibold">SKUs</span>
            <FoldButton label="Fold the list away" onClick={() => setIsListOpen(false)} />
          </div>
          <TwoPaneListBody>
            <SelectableList selectedId={selectedId} onSelect={setSelectedId} appearance="inset" maxHeight="none">
              {skus.map((sku) => (
                <SelectableListItem key={sku.id} itemId={sku.id} primary={sku.code} secondary={sku.context} />
              ))}
            </SelectableList>
          </TwoPaneListBody>
        </>
      }
      detail={
        <TwoPaneCard className="min-h-[420px] px-5 py-4">
          <span className="flex items-center gap-2 text-sm font-semibold">
            {!isListOpen && <FoldButton label="Show the list" onClick={() => setIsListOpen(true)} />}
            {selected?.code ?? 'Nothing picked'}
          </span>
          <span className="text-xs text-[var(--text-secondary)]">{selected?.context}</span>
        </TwoPaneCard>
      }
    />
  )
}

const meta = {
  title: 'Components/TwoPaneLayout',
  component: TwoPaneLayout,
  args: {
    listLabel: 'SKUs',
    detailLabel: 'Detail',
    list: null,
    detail: null,
    isListOpen: true,
    listWidth: 300,
    stickyTop: 16,
    listHeight: '420px',
  },
  argTypes: { list: { control: false }, detail: { control: false }, swap: { control: false } },
  decorators: [(Story) => <div className="w-full rounded-lg bg-[var(--surface-grey)] p-6"><Story /></div>],
  render: (args) => <PlannerLayout key={String(args.isListOpen)} {...args} />,
} satisfies Meta<typeof TwoPaneLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ListFolded: Story = { args: { isListOpen: false } }
export const NarrowList: Story = { args: { listWidth: 240 } }
export const WithSwapButton: Story = {
  args: {
    swap: (
      <SwapButton
        canSwap={false}
        onSwap={fn()}
        label="Swap the list and the table"
        disabledReason="Swap needs SKUs in the table"
      />
    ),
  },
}
