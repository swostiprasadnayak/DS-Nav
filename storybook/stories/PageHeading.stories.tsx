import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeading } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/PageHeading',
  component: PageHeading,
  args: { title: 'Order Dashboard', subtitle: 'Track shipments and resolve claims in one place' },
  decorators: [(Story) => <div className="max-w-[560px]"><Story /></div>],
} satisfies Meta<typeof PageHeading>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const StatementReview: Story = { args: { title: 'Statement review', subtitle: '37 findings across 9 plants need a decision before month-end close' } }
export const LongSubtitle: Story = {
  args: {
    title: 'Replenishment rules',
    subtitle: 'Christy drafts store orders from the forecast each Monday; rules here decide which lines release on their own and which wait for a planner.',
  },
}
