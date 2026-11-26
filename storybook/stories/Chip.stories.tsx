import { useState, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Chip } from '@navanta-ai/design-system'
import { Lightning, Tag, Warning, WarningCircle } from '@phosphor-icons/react'

type Variant = 'info' | 'danger' | 'warning' | 'neutral'

const iconFor: Record<Variant, ReactNode> = {
  info: <Lightning weight="duotone" />,
  danger: <WarningCircle weight="duotone" />,
  warning: <Warning weight="duotone" />,
  neutral: <Tag weight="duotone" />,
}

const filters: { key: Variant; label: string; count: number }[] = [
  { key: 'danger', label: 'Critical', count: 4 },
  { key: 'warning', label: 'High', count: 7 },
  { key: 'info', label: 'High demand', count: 12 },
  { key: 'neutral', label: 'Standard', count: 23 },
]

function FilterGroup() {
  const [selected, setSelected] = useState<Set<Variant>>(() => new Set(['danger']))
  const toggle = (key: Variant) =>
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => (
        <Chip key={f.key} selected={selected.has(f.key)} variant={f.key} icon={iconFor[f.key]} count={f.count} onClick={() => toggle(f.key)}>
          {f.label}
        </Chip>
      ))}
    </div>
  )
}

const meta = {
  title: 'Components/Chip',
  component: Chip,
  args: { children: 'Critical', variant: 'danger', selected: false, icon: iconFor.danger, count: 4, onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: ['info', 'danger', 'warning', 'neutral', 'success'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Chip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Selected: Story = { args: { selected: true } }
export const Info: Story = { args: { variant: 'info', icon: iconFor.info, children: 'High demand', count: 12 } }
export const WarningChip: Story = { name: 'Warning', args: { variant: 'warning', icon: iconFor.warning, children: 'High', count: 7 } }
export const Neutral: Story = { args: { variant: 'neutral', icon: iconFor.neutral, children: 'Standard', count: 23 } }
export const WithoutIconOrCount: Story = { args: { icon: undefined, count: undefined, children: 'Open orders' } }
export const Disabled: Story = { args: { disabled: true } }
export const FilterGroupInteractive: Story = { name: 'Filter group', render: () => <FilterGroup /> }
