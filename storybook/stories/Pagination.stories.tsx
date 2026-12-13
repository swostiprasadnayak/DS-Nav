import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Pagination, type PaginationProps } from '@navanta-ai/design-system'

/** Keeps the page in state so the buttons move, and still reports each change to the Actions panel. */
function ControlledPagination({ page: initialPage, onChange, ...props }: PaginationProps) {
  const [page, setPage] = useState(initialPage)
  return (
    <Pagination
      {...props}
      page={page}
      onChange={(next) => {
        setPage(next)
        onChange(next)
      }}
    />
  )
}

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  args: { total: 240, page: 1, pageSize: 10, siblingCount: 1, size: 'md', showEdges: true, onChange: fn() },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => <ControlledPagination key={args.page} {...args} />,
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const MiddlePage: Story = { args: { page: 12 } }
export const LastPage: Story = { args: { page: 24 } }
export const FewPages: Story = { args: { total: 42 } }
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const WithoutEdges: Story = { args: { showEdges: false, page: 5 } }
export const WiderSiblings: Story = { args: { siblingCount: 2, page: 12 } }

/** "1–10 of 240" on the left, the pages on the right. */
export const WithRange: Story = { args: { showRange: true } }
export const WithRangeLastPage: Story = { args: { showRange: true, total: 237, page: 24 } }
export const WithRangeSmall: Story = { args: { showRange: true, size: 'sm', showEdges: false, page: 3 } }
export const WithRangeLargeTotal: Story = { args: { showRange: true, total: 1284093, pageSize: 50, page: 12841 } }
/** One page: nothing renders, range included. */
export const WithRangeOnePage: Story = { args: { showRange: true, total: 8 } }
