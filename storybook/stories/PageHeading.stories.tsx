import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, PageHeading } from '@navanta-ai/design-system'
import { Plus, UploadSimple } from '@phosphor-icons/react'

const meta = {
  title: 'Components/PageHeading',
  component: PageHeading,
  args: { title: 'Order Dashboard', subtitle: 'Track shipments and resolve claims in one place' },
  // `frameWidth` (px) widens the frame for the stories with actions. Default 560.
  decorators: [
    (Story, { parameters }) => (
      <div style={{ maxWidth: (parameters.frameWidth as number | undefined) ?? 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PageHeading>

export default meta
type Story = StoryObj<typeof meta>

const PAGE_ACTIONS = (
  <>
    <Button variant="outline" iconLeft={<UploadSimple />}>Upload a document</Button>
    <Button iconLeft={<Plus />}>New order</Button>
  </>
)

export const Default: Story = {}
export const StatementReview: Story = { args: { title: 'Statement review', subtitle: '37 findings across 9 plants need a decision before month-end close' } }
export const LongSubtitle: Story = {
  args: {
    title: 'Replenishment rules',
    subtitle: 'Christy drafts store orders from the forecast each Monday; rules here decide which lines release on their own and which wait for a planner.',
  },
}

/** No subtitle: the title centres on the star. */
export const TitleOnly: Story = { args: { subtitle: undefined } }

/** The page's own buttons at the end of the row. */
export const WithActions: Story = {
  args: { title: 'Invoices', subtitle: undefined, actions: PAGE_ACTIONS },
  parameters: { frameWidth: 880 },
}

/** A button that can't be used yet stays in place, greyed. */
export const WithDisabledAction: Story = {
  args: {
    title: 'Invoices',
    subtitle: undefined,
    actions: <Button disabled iconLeft={<Plus />}>New order</Button>,
  },
  parameters: { frameWidth: 880 },
}

/** A phone: the buttons wrap under the heading instead of squeezing it. */
export const ActionsOnAPhone: Story = {
  args: { title: 'Invoices', subtitle: undefined, actions: PAGE_ACTIONS },
  decorators: [(Story) => <div className="w-[320px]"><Story /></div>],
}

/** A long title and subtitle with actions: the heading wraps, the buttons keep their size. */
export const LongTextWithActions: Story = {
  args: {
    title: 'Replenishment rules for the north-east distribution centres',
    subtitle: 'Rules here decide which lines release on their own and which wait for a planner.',
    actions: PAGE_ACTIONS,
  },
  parameters: { frameWidth: 880 },
}
