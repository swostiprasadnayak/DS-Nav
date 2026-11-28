import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { KpiFigureTile } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/KPI/KpiFigureTile',
  component: KpiFigureTile,
  args: {
    label: 'Short SKUs',
    value: '12',
    foot: '4 store lines open · 0 with no DC stock',
    tone: 'neutral',
    isLead: false,
    isLoading: false,
  },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'positive', 'warning', 'critical'] } },
  // One tile's width; a story showing several sets parameters.frameWidth.
  decorators: [(Story, { parameters }) => <div style={{ width: parameters.frameWidth ?? 300, maxWidth: '100%' }}><Story /></div>],
} satisfies Meta<typeof KpiFigureTile>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Positive: Story = { args: { label: 'Auto-released lines', value: '1.5K', foot: 'DC covers every store · no review needed', tone: 'positive' } }
export const Warning: Story = { args: { label: 'Gap to plan', value: '-$1.2M', foot: 'Both axes, this quarter', tone: 'warning' } }
export const Critical: Story = { args: { label: 'Unmet', value: '942', foot: 'net − allocated', tone: 'critical' } }
export const Lead: Story = { args: { isLead: true, label: 'Gap to plan', value: '-$1.2M', foot: 'Both axes, this quarter', tone: 'warning' } }
export const Openable: Story = { args: { onOpen: fn() } }
export const Loading: Story = { args: { isLoading: true, onOpen: fn() } }

export const Row: Story = {
  parameters: { frameWidth: 1040 },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, width: '100%' }}>
      <KpiFigureTile isLead label="Gap to plan" value="-$1.2M" foot="Both axes, this quarter" tone="warning" />
      <KpiFigureTile label="Auto-released lines" value="1.5K" foot="DC covers every store · no review needed" tone="positive" onOpen={fn()} />
      <KpiFigureTile label="Unmet demand" value="5 units" foot="Carries to next week" onOpen={fn()} />
      <KpiFigureTile label="Short SKUs" value="" foot="" isLoading onOpen={fn()} />
    </div>
  ),
}
