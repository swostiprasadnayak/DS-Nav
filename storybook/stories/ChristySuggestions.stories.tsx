import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ChristySuggestions, type SuggestionOption } from '@navanta-ai/design-system'

const OPTIONS: SuggestionOption[] = [
  { label: 'Expedite via Globex', detail: '+$120 freight · arrives Fri', credit: 'Recommended', creditColor: '#10b981' },
  { label: 'Wait for primary vendor', detail: 'No added cost · arrives next Wed' },
  { label: 'Split shipment', detail: '+$60 freight · partial Fri, rest Mon' },
]

const REASONING = ['Primary vendor lead time slipped 4 days', 'Globex has the full quantity in stock today']

const SUMMARY = 'Christy recommends expediting through the secondary vendor to hit the delivery window.'

/** The selection mode's props: the controls drive this mode; the other modes are shown by their own stories. */
type SelectionArgs = Extract<React.ComponentProps<typeof ChristySuggestions>, { mode: 'selection' }>

const meta = {
  title: 'Components/Panel/ChristySuggestions',
  component: ChristySuggestions,
  args: {
    mode: 'selection',
    summary: SUMMARY,
    reasoning: REASONING,
    options: OPTIONS,
    recommendedIdx: 0,
    selectedIdx: 0,
    onSelect: fn(),
    confirmLabel: 'Confirm choice',
    onConfirm: fn(),
    phase: 'idle',
  },
  argTypes: {
    mode: { control: false },
    phase: { control: 'inline-radio', options: ['idle', 'confirming', 'confirmed'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
} satisfies Meta<SelectionArgs>

export default meta
type Story = StoryObj<typeof meta>

function SelectionExample() {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const [phase, setPhase] = React.useState<'idle' | 'confirming' | 'confirmed'>('idle')
  if (phase === 'confirmed') {
    return (
      <div className="flex flex-col gap-3">
        <ChristySuggestions
          mode="confirmed"
          confirmedLabel={`Confirmed: ${OPTIONS[selectedIdx].label}`}
          detail={OPTIONS[selectedIdx].detail}
          reasoning={REASONING}
        />
        <button type="button" onClick={() => setPhase('idle')} className="self-start text-[13px] text-[var(--text-accent-dark)] hover:underline">
          Choose again
        </button>
      </div>
    )
  }
  return (
    <ChristySuggestions
      mode="selection"
      summary={SUMMARY}
      reasoning={REASONING}
      options={OPTIONS}
      recommendedIdx={0}
      selectedIdx={selectedIdx}
      onSelect={setSelectedIdx}
      confirmLabel="Confirm choice"
      onConfirm={() => setPhase('confirmed')}
      phase={phase}
    />
  )
}

/** Pick an option and confirm it: the band moves to its confirmed state. */
export const Selection: Story = { render: () => <SelectionExample /> }

/** The selection state, driven by the controls. */
export const SelectionControlled: Story = {}

export const Confirming: Story = { args: { phase: 'confirming', selectedIdx: 0 } }

export const Confirmed: Story = {
  render: () => (
    <ChristySuggestions mode="confirmed" confirmedLabel="Confirmed: Expedite via Globex" detail="+$120 freight · arrives Fri" reasoning={REASONING} />
  ),
}

export const Static: Story = {
  render: () => (
    <ChristySuggestions mode="static" summary={SUMMARY} reasoning={REASONING}>
      <p className="text-[13px] font-medium text-[var(--text-primary)]">Expedite 40 cartons of oak plank via Globex · arrives Friday</p>
    </ChristySuggestions>
  ),
}
