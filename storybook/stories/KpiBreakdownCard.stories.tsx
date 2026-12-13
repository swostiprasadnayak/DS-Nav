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
    infoPlacement: { control: 'inline-radio', options: ['title', 'value'] },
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

/* ─── The whole card opens (onOpen / href), info beside the value, AI-attributed figures ─── */

export const OpensOnClick: Story = { args: { title: 'Need review', value: '24', subtitle: '9 major · 15 minor', info: undefined, onOpen: fn() } }
export const AsLink: Story = { args: { title: 'Returned', value: '7', subtitle: '4 waiting · 3 ready', info: undefined, href: '#returned', onOpen: fn() } }
export const OpensWithInfoTooltip: Story = {
  args: { title: 'Need review', value: '24', subtitle: '9 major · 15 minor', info: 'Statements a person must check', onOpen: fn() },
}
export const OpensWhileLoading: Story = { args: { title: 'Need review', value: '24', subtitle: '9 major · 15 minor', onOpen: fn(), isLoading: true } }
export const InfoBesideValue: Story = { args: { infoPlacement: 'value' } }
export const InfoBesideValueWithUnit: Story = {
  args: { title: 'Stores waiting', value: '5', valueUnit: 'stores', subtitle: 'Approved, not yet shipped', info: 'Approved but not yet shipped', infoPlacement: 'value' },
}
export const AiAttributed: Story = {
  args: { title: 'Auto-cleared', value: '1,148', subtitle: '89% with no human touch', info: 'Cleared by the agent', isAiAttributed: true },
}
export const AiAttributedOpens: Story = {
  args: { title: 'Auto-cleared', value: '1,148', subtitle: '89% with no human touch', info: undefined, isAiAttributed: true, onOpen: fn() },
}
export const AiAttributedLoading: Story = { args: { title: 'Auto-cleared', value: '1,148', subtitle: '89% with no human touch', isAiAttributed: true, isLoading: true } }
export const CompactOpens: Story = {
  args: { density: 'compact', borderColor: factCardBorder, title: 'Open lines', value: '42', subtitle: 'Across 6 suppliers', info: undefined, onOpen: fn() },
}
export const CompactAiAttributed: Story = {
  args: { density: 'compact', title: 'Agent forecast', value: '1,320 units', subtitle: 'Next 4 weeks', info: 'Forecast by the agent', infoPlacement: 'value', isAiAttributed: true },
}
export const OpensLongText: Story = {
  args: {
    title: 'Statements waiting for a second review across every region',
    value: '1,284,906',
    valueUnit: 'lines',
    subtitle: 'Oldest has been waiting since the start of the quarter and needs a decision',
    info: 'Statements a person must check',
    infoPlacement: 'value',
    onOpen: fn(),
  },
}
