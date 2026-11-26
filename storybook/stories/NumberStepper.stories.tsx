import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { NumberStepper, type NumberStepperProps } from '@navanta-ai/design-system'

/** NumberStepper is controlled; keep its text in local state so the stories can be clicked and typed into. */
function StatefulNumberStepper(props: NumberStepperProps) {
  const [value, setValue] = useState(props.value)
  useEffect(() => setValue(props.value), [props.value])
  return (
    <NumberStepper
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = {
  title: 'Components/NumberStepper',
  component: NumberStepper,
  args: {
    value: '4',
    onChange: fn(),
    step: 1,
    minimum: 0,
    maximum: 52,
    startValue: 4,
    unitSuffix: 'wks',
    label: 'Target weeks of supply',
    isDisabled: false,
    isInvalid: false,
    isFittingContainer: false,
    isSnappedToStep: false,
  },
  argTypes: {
    step: { control: 'select', options: [0.1, 1, 12] },
  },
  render: (args) => <StatefulNumberStepper {...args} />,
} satisfies Meta<typeof NumberStepper>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const DecimalStep: Story = { args: { value: '4.0', step: 0.1 } }
export const Empty: Story = { args: { value: '' } }
export const AtMinimum: Story = { args: { value: '0' } }
export const AtMaximum: Story = { args: { value: '52' } }
export const Disabled: Story = { args: { isDisabled: true } }
export const Invalid: Story = { args: { value: '60', isInvalid: true } }

export const MultiplierWithPrefix: Story = {
  args: {
    value: '1.30',
    step: 0.01,
    minimum: 0.5,
    maximum: 1.5,
    decimalPlaces: 2,
    valuePrefix: '×',
    inputWidth: 44,
    stepGlyphSize: 12,
    unitSuffix: undefined,
    startValue: undefined,
    label: 'Trend',
    decreaseLabel: 'Lower the trend by 0.01',
    increaseLabel: 'Raise the trend by 0.01',
  },
}

export const EditorSize: Story = {
  args: { value: '120', maximum: 999, height: 32, inputWidth: 64, stepGlyphSize: 12, unitSuffix: 'units', label: 'Units' },
}

export const FittingContainer: Story = {
  args: { value: '120', maximum: 999, inputWidth: 64, isFittingContainer: true, unitSuffix: undefined, label: 'Units' },
  decorators: [(Story) => <div style={{ width: 120 }}><Story /></div>],
}

/** Step 12 from 30: the default moves to 42, a snapped stepper to 36 (the next whole carton). */
export const SnappedToCartons: Story = {
  args: { value: '30', step: 12, maximum: 600, isSnappedToStep: true, unitSuffix: 'units', startValue: undefined, label: 'Buy' },
}
