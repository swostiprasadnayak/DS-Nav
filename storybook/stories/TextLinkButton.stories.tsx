import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TextLinkButton } from '@navanta-ai/design-system'

const STORE_NAME = 'The Outlet Shoppes At Gettysburg'

const meta = {
  title: 'Components/TextLinkButton',
  component: TextLinkButton,
  args: {
    children: STORE_NAME,
    title: STORE_NAME,
    size: 14,
    weight: 500,
    isTruncated: true,
    focusIndicator: 'underline',
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: [12, 13, 14, 16] },
    weight: { control: 'inline-radio', options: [400, 500, 600] },
    focusIndicator: { control: 'inline-radio', options: ['underline', 'outline'] },
  },
  decorators: [(Story) => <span style={{ display: 'block', width: 180 }}><Story /></span>],
} satisfies Meta<typeof TextLinkButton>

export default meta
type Story = StoryObj<typeof meta>

/** Truncated in a 180px cell; hover for the whole name. */
export const Default: Story = {}
export const NotTruncated: Story = {
  args: { isTruncated: false },
  decorators: [(Story) => <div style={{ width: 'max-content' }}><Story /></div>],
}
export const SmallRegular: Story = { args: { children: 'View the list', title: undefined, size: 12, weight: 400 } }
export const OutlineFocus: Story = { args: { focusIndicator: 'outline' } }
export const Disabled: Story = { args: { disabled: true } }
