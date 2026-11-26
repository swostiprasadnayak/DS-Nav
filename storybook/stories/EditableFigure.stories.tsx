import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  EditableFigure,
  SegmentedControl,
  type EditableFigureProps,
  type EditableFigureSpec,
} from '@navanta-ai/design-system'

const TREND_SPEC: EditableFigureSpec = {
  figureName: 'trend',
  decimalPlaces: 2,
  minimum: 0.5,
  maximum: 1.5,
  step: 0.01,
  formatValue: (value) => `×${value.toFixed(2)}`,
}

const CARTON = 12
const BUY_SPEC: EditableFigureSpec = {
  figureName: 'buy',
  decimalPlaces: 0,
  minimum: 0,
  maximum: 5000,
  step: CARTON,
  formatValue: (value) => value.toLocaleString('en-US'),
  validate: (value) => (value % CARTON === 0 ? null : `Whole cartons of ${CARTON}`),
}

const REASONS = ['Store event or promotion', 'Local knowledge', 'Weather or season', 'Other']
const ORIGINAL_TREND = 0.91

/** EditableFigure is controlled; keep the applied value in local state so Apply shows. */
function StatefulEditableFigure(props: EditableFigureProps) {
  const [value, setValue] = useState(props.value)
  useEffect(() => setValue(props.value), [props.value])
  return (
    <EditableFigure
      {...props}
      value={value}
      onApply={(next, reason) => {
        setValue(next ?? props.originalValue)
        props.onApply(next, reason)
      }}
    />
  )
}

function SpreadField() {
  const [spread, setSpread] = useState('mix')
  return (
    <span className="flex flex-col" style={{ gap: 4 }}>
      <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>Reaches the stores</span>
      <SegmentedControl
        size="sm"
        radius="md"
        fullWidth
        aria-label="How the trend reaches the stores"
        options={[
          { value: 'mix', label: 'Each in its own mix' },
          { value: 'even', label: 'Evenly' },
        ]}
        value={spread}
        onValueChange={setSpread}
      />
    </span>
  )
}

const meta = {
  title: 'Components/EditableFigure',
  component: EditableFigure,
  args: {
    label: 'FS5380',
    value: ORIGINAL_TREND,
    originalValue: ORIGINAL_TREND,
    note: 'Original trend',
    hint: 'Across its 40 stores',
    spec: TREND_SPEC,
    reasons: REASONS,
    isDanger: false,
    onApply: fn(),
    onOpen: fn(),
  },
  argTypes: {
    spec: { control: false },
    hint: { control: 'text' },
    fieldBeforeReason: { control: false },
  },
  decorators: [(Story) => <div style={{ minHeight: 340 }}><Story /></div>],
  render: (args) => <StatefulEditableFigure {...args} />,
} satisfies Meta<typeof EditableFigure>

export default meta
type Story = StoryObj<typeof meta>

/** Click the figure to open the editor card. */
export const Default: Story = {}
export const Adjusted: Story = { args: { value: 1.07, note: `Original ${TREND_SPEC.formatValue(ORIGINAL_TREND)}` } }
export const Danger: Story = { args: { isDanger: true } }
/** An extra question drawn above the reason. */
export const WithFieldBeforeReason: Story = { args: { fieldBeforeReason: <SpreadField /> } }
/** A carton step with a rule: presses land on multiples of 12, a typed 250 breaks the rule. */
export const CartonStepWithRule: Story = {
  args: {
    value: 240,
    originalValue: 240,
    note: 'Original buy',
    hint: (value: number) => `${value / CARTON} cartons`,
    spec: BUY_SPEC,
  },
}
