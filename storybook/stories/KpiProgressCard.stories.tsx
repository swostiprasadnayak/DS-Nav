import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiProgressCard } from '@navanta-ai/design-system'

/** The demo's bar fill: the tone at full strength on the right, fading to 40% over the first sixth. */
const gradient = (token: string) =>
  `linear-gradient(to left, var(--${token}) 0%, color-mix(in srgb, var(--${token}) 40%, transparent) 17.788%, color-mix(in srgb, var(--${token}) 40%, transparent) 100%)`
const destructiveGradient =
  'linear-gradient(to left, #DE1010 0%, rgba(222,16,16,0.4) 17.788%, rgba(222,16,16,0.4) 100%)'

const meta = {
  title: 'Components/KPI/KpiProgressCard',
  component: KpiProgressCard,
  args: {
    title: 'Credit used',
    value: '$785k',
    subtitle: '78.5% of $1M credit limit used',
    progress: 78.5,
    progressLabel: 'Completion',
    showMeta: false,
    tone: 'primary',
    info: 'Open invoices plus unshipped orders, against the dealer credit limit',
    isLoading: false,
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['primary', 'success', 'warning', 'destructive'] },
    progress: { control: { type: 'range', min: 0, max: 100, step: 0.5 } },
    layout: { control: 'inline-radio', options: ['auto', 'default', 'compact'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof KpiProgressCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Success: Story = { args: { tone: 'success', title: 'Statements reconciled', value: '1,142', subtitle: '92% of 1,241 this cycle', progress: 92 } }
export const Warning: Story = { args: { tone: 'warning', title: 'Forecast locked', value: '61%', subtitle: '24 of 40 stores', progress: 61 } }
export const DestructiveGradient: Story = { args: { progressGradient: destructiveGradient } }
export const TokenGradient: Story = { args: { progressGradient: gradient('success'), progress: 45, subtitle: '45% of plan shipped' } }
export const WithMeta: Story = { args: { showMeta: true } }
export const WithoutInfo: Story = { args: { info: undefined } }
export const Loading: Story = { args: { isLoading: true } }
