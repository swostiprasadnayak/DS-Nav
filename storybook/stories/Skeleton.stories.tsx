import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CardContent, CardHeader, CardTitle, Skeleton, SkeletonGroup } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: { variant: 'text', count: 3, animate: true },
  argTypes: {
    variant: { control: 'inline-radio', options: ['text', 'circular', 'rectangular', 'rounded'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 384 }}><Story /></div>],
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Text: Story = {}
export const Circular: Story = { args: { variant: 'circular', count: 1, width: 56, height: 56 } }
export const Rectangular: Story = { args: { variant: 'rectangular', count: 1, height: 160 } }
export const Rounded: Story = { args: { variant: 'rounded', count: 1, height: 160 } }
export const Static: Story = { args: { animate: false } }

/**
 * Keep the real chrome (Card + title) and skeleton only the content. `SkeletonGroup` gives screen
 * readers one polite "Loading…" status for the region.
 */
export const LoadingCard: Story = {
  render: () => (
    <Card className="w-full max-w-[340px]">
      <CardHeader>
        <CardTitle>Dealer</CardTitle>
      </CardHeader>
      <CardContent>
        <SkeletonGroup label="Loading dealer…" className="flex items-center gap-3">
          <Skeleton variant="circular" />
          <div className="flex-1">
            <Skeleton count={2} />
          </div>
        </SkeletonGroup>
      </CardContent>
    </Card>
  ),
}
