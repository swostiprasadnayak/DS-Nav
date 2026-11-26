import type { Meta, StoryObj } from '@storybook/react-vite'
import { KpiComparisonCard } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/KPI/KpiComparisonCard',
  component: KpiComparisonCard,
  args: {
    title: 'Net sales',
    value: '$1.84M',
    subtitle: 'All dealers',
    currentLabel: 'This quarter',
    previousLabel: 'Last quarter',
    previousValue: '$1.62M',
    change: '+13.6%',
    trend: 'up',
    isLoading: false,
  },
  argTypes: { trend: { control: 'inline-radio', options: ['up', 'down', 'neutral'] } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof KpiComparisonCard>

export default meta
type Story = StoryObj<typeof meta>

export const Rising: Story = {}
export const Falling: Story = {
  args: { title: 'Fill rate', value: '91.2%', previousValue: '94.8%', change: '-3.6 pts', trend: 'down', currentLabel: 'This week', previousLabel: 'Last week', subtitle: undefined },
}
export const Flat: Story = { args: { title: 'Active stores', value: '40', previousValue: '40', change: '0', trend: 'neutral', subtitle: undefined } }
export const DefaultLabels: Story = { args: { currentLabel: undefined, previousLabel: undefined } }
export const Loading: Story = { args: { isLoading: true } }
