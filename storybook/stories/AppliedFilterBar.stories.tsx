import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AppliedFilterBar, type AppliedFilterBarProps, type AppliedFilterChip } from '@navanta-ai/design-system'

const statements = [
  'Platform is Neutra',
  'Region is Texas',
  'Sub-category is Smartwatches, Hybrid watches and Leather straps for the spring range',
]

const chips: AppliedFilterChip[] = statements.map((statement) => ({
  id: statement,
  label: statement,
  openTitle: `${statement} — open Filters`,
  onOpen: fn(),
  onRemove: fn(),
}))

/** Removes a chip on click (and still reports it), so the bar behaves as on a page. */
function FilterBand({ chips: initialChips, onClearAll, ...props }: AppliedFilterBarProps) {
  const [shown, setShown] = useState(initialChips)
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border bg-[var(--surface-base)]">
      <AppliedFilterBar
        {...props}
        chips={shown.map((chip) => ({
          ...chip,
          onRemove: () => {
            chip.onRemove()
            setShown((current) => current.filter((candidate) => candidate.id !== chip.id))
          },
        }))}
        onClearAll={() => {
          onClearAll()
          setShown([])
        }}
      />
      {shown.length === 0 && (
        <button type="button" className="m-3 text-sm text-[var(--text-link)]" onClick={() => setShown(initialChips)}>
          Put the filters back
        </button>
      )}
    </div>
  )
}

const meta = {
  title: 'Components/AppliedFilterBar',
  component: AppliedFilterBar,
  args: { chips, appearance: 'default', onClearAll: fn(), 'aria-label': 'Filters on' },
  argTypes: { appearance: { control: 'inline-radio', options: ['default', 'pill'] } },
  render: (args) => <FilterBand key={`${args.appearance}-${args.chips.length}`} {...args} />,
} satisfies Meta<typeof AppliedFilterBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Pill: Story = { args: { appearance: 'pill' } }
export const SingleFilter: Story = { args: { chips: chips.slice(0, 1) } }
export const CustomLabels: Story = { args: { label: 'Showing dealers where:', clearAllLabel: 'Reset' } }
export const StaticChips: Story = {
  name: 'Pill · chips without onOpen',
  args: { appearance: 'pill', chips: chips.map(({ onOpen: _onOpen, ...chip }) => chip) },
}
