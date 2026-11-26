import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PickPopover, type PickPopoverOption, type PickPopoverProps } from '@navanta-ai/design-system'

const STORES = [
  { id: 'store-7485', name: 'Riverside Mall · 7485', place: 'Woodstock, GA · Tier AA', initials: 'RM' },
  { id: 'store-8303', name: 'Lakeside Center · 8303', place: 'Bloomington, MN · Tier A', initials: 'LC' },
  { id: 'store-7431', name: 'Hilltop Outlets · 7431', place: 'Tannersville, PA · Tier A', initials: 'HO' },
  { id: 'store-7419', name: 'Harbor Commons · 7419', place: 'Smithfield, NC · Tier B', initials: 'HC' },
  { id: 'store-7502', name: 'Prairie Point · 7502', place: 'Wichita, KS · Tier B', initials: 'PP' },
]

function StoreMark({ initials }: { initials: string }) {
  return (
    <span className="inline-grid size-7 shrink-0 place-items-center rounded-full bg-[var(--muted)] text-[11px] font-semibold text-[var(--text-secondary)]">
      {initials}
    </span>
  )
}

const STORE_OPTIONS: PickPopoverOption[] = STORES.map((store) => ({
  value: store.id,
  label: store.name,
  caption: store.place,
  leading: <StoreMark initials={store.initials} />,
}))

/** The box shows the current store, drawn by the caller. */
function CurrentStore({ storeId }: { storeId: string }) {
  const store = STORES.find((candidate) => candidate.id === storeId) ?? STORES[0]
  return (
    <>
      <StoreMark initials={store.initials} />
      <span className="flex min-w-0 flex-1 flex-col" style={{ gap: 1 }}>
        <span className="truncate" style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{store.name}</span>
        <span className="truncate" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{store.place}</span>
      </span>
    </>
  )
}

/** PickPopover is controlled; keep the current store in local state so a pick shows in the box. */
function StatefulPickPopover(props: Omit<PickPopoverProps, 'children'>) {
  const [storeId, setStoreId] = useState(props.value)
  useEffect(() => setStoreId(props.value), [props.value])
  return (
    <PickPopover
      {...props}
      value={storeId}
      onPick={(next) => {
        setStoreId(next)
        props.onPick(next)
      }}
    >
      <CurrentStore storeId={storeId} />
    </PickPopover>
  )
}

const meta = {
  title: 'Components/PickPopover',
  component: PickPopover,
  args: {
    options: STORE_OPTIONS,
    value: STORES[0].id,
    onPick: fn(),
    label: 'Change the store',
    searchLabel: 'Search store',
    listLabel: 'stores',
    noMatchLabel: 'No store matches',
    children: null,
  },
  argTypes: {
    value: { control: 'select', options: STORES.map((store) => store.id) },
    children: { control: false },
    isStatic: { control: 'boolean' },
  },
  decorators: [(Story) => <div style={{ width: 300, minHeight: 460 }}><Story /></div>],
  render: ({ children: _children, ...args }) => <StatefulPickPopover {...args} />,
} satisfies Meta<typeof PickPopover>

export default meta
type Story = StoryObj<typeof meta>

/** Click the box to open the search panel. */
export const Default: Story = {}
export const AnotherStoreCurrent: Story = { args: { value: 'store-7419' } }
/** With one option there is nothing to change to: the box only names it. */
export const SingleOption: Story = { args: { options: STORE_OPTIONS.slice(0, 1) } }
export const Static: Story = { args: { isStatic: true } }
