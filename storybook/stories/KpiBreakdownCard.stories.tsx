import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { KpiBreakdownCard, NumberStepper } from '@navanta-ai/design-system'
import { ArrowCounterClockwise } from '@phosphor-icons/react'

const factCardBorder = 'var(--color-iris-200, #DECDFF)'

/** A compact card whose value is a stepper, with a reset link in the label row. */
function TrendFigureCard() {
  const [trend, setTrend] = useState('1.10')
  return (
    <KpiBreakdownCard
      density="compact"
      borderColor={factCardBorder}
      title="Trend"
      value={trend}
      subtitle="Sales against forecast"
      headerAside={
        trend !== '1.00' ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--text-link)] hover:underline"
            onClick={() => setTrend('1.00')}
          >
            <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
            Original
          </button>
        ) : undefined
      }
      valueSlot={
        <NumberStepper
          value={trend}
          onChange={setTrend}
          step={0.05}
          minimum={0.5}
          maximum={2}
          decimalPlaces={2}
          valuePrefix="×"
          inputWidth={44}
          stepGlyphSize={12}
          label="Trend"
        />
      }
    />
  )
}

const meta = {
  title: 'Components/KPI/KpiBreakdownCard',
  component: KpiBreakdownCard,
  args: {
    title: 'Days of supply',
    value: '47',
    subtitle: '32 DOS · 12 SS · 3 service level',
    info: 'Days the on-hand stock covers at the current forecast',
    density: 'default',
    isLoading: false,
  },
  argTypes: {
    density: { control: 'inline-radio', options: ['default', 'compact'] },
    borderColor: { control: 'color' },
    valueNextColor: { control: 'color' },
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof KpiBreakdownCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithUnit: Story = { args: { title: 'Stores waiting', value: '5', valueUnit: 'stores', subtitle: 'Approved, not yet shipped', info: undefined } }
export const Loading: Story = { args: { isLoading: true } }
export const Compact: Story = { args: { density: 'compact', borderColor: factCardBorder, title: 'Net requirement', value: '1,240 units', subtitle: undefined, info: undefined } }
export const CompactValueNext: Story = {
  args: { density: 'compact', borderColor: factCardBorder, title: 'Weeks of supply', value: '4.2 wks', valueNext: '6.0 wks', subtitle: 'Default next colour', info: undefined },
}
export const CompactNextColourAndCaption: Story = {
  args: {
    density: 'compact',
    borderColor: factCardBorder,
    title: 'Weeks of supply',
    value: '4.2 wks',
    valueNext: '6.0 wks',
    valueNextColor: 'var(--color-iris-700, #59349c)',
    nextCaption: 'Once the transfer lands',
    subtitle: undefined,
    info: undefined,
  },
}
export const CompactValueLink: Story = {
  args: { density: 'compact', borderColor: factCardBorder, title: 'Open PO', value: 'PO-2041', onValueClick: fn(), subtitle: undefined, info: undefined },
}
export const CompactValueSlot: Story = { render: () => <TrendFigureCard /> }
