import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Storefront } from '@phosphor-icons/react'
import { PickSelect, type PickSelectOption, type PickSelectProps } from '@navanta-ai/design-system'

type Tier = 'AA' | 'A' | 'B' | 'C'

const TIER_OPTIONS: PickSelectOption<Tier>[] = [
  { value: 'AA', label: 'Tier AA' },
  { value: 'A', label: 'Tier A' },
  { value: 'B', label: 'Tier B' },
  { value: 'C', label: 'Tier C' },
]

/** PickSelect is controlled; keep the pick in local state so choosing an option shows. */
function StatefulPickSelect(props: PickSelectProps<Tier>) {
  const [picked, setPicked] = useState<Tier[]>([...props.picked])
  useEffect(() => setPicked([...props.picked]), [props.picked])
  return (
    <PickSelect
      {...props}
      picked={picked}
      onPickedChange={(next) => {
        setPicked(next)
        props.onPickedChange(next)
      }}
    />
  )
}

const meta = {
  title: 'Components/PickSelect',
  component: PickSelect,
  args: {
    label: 'Store tier',
    everyOptionLabel: 'All tiers',
    severalPickedLabel: (pickedCount: number) => `${pickedCount} tiers`,
    options: TIER_OPTIONS,
    picked: [],
    onPickedChange: fn(),
    minWidth: 120,
  },
  argTypes: {
    picked: { control: 'check', options: TIER_OPTIONS.map((option) => option.value) },
  },
  render: (args) => <StatefulPickSelect {...args} />,
} satisfies Meta<typeof PickSelect<Tier>>

export default meta
type Story = StoryObj<typeof meta>

export const NothingPicked: Story = {}
export const OnePicked: Story = { args: { picked: ['B'] } }
/** Several tiers were picked elsewhere (a column's filter menu); the select shows the count. */
export const SeveralPickedElsewhere: Story = { args: { picked: ['AA', 'C'] } }
export const WithIcons: Story = {
  args: {
    options: TIER_OPTIONS.map((option) => ({ ...option, icon: <Storefront size={14} /> })),
  },
}
