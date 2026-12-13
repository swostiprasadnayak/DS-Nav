import type { Meta, StoryObj } from '@storybook/react-vite'
import { Money } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/Money',
  component: Money,
  args: {
    amount: 122700,
    currency: 'USD',
    size: 'md',
    weight: 'regular',
    isLoading: false,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    weight: { control: 'inline-radio', options: ['regular', 'medium', 'semibold'] },
  },
} satisfies Meta<typeof Money>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** A string that carries its code: "EUR 4,980.50" → 4,980.50 [EUR]. */
export const CodeInTheString: Story = { args: { amount: 'EUR 4,980.50', currency: undefined } }

export const Strong: Story = { args: { weight: 'semibold', size: 'lg' } }

export const NoCurrency: Story = { args: { amount: 1240, currency: undefined } }

export const Loading: Story = { args: { isLoading: true } }

/** No amount: a dash, read as "No amount". */
export const Empty: Story = { args: { amount: null } }

export const LongFigure: Story = { args: { amount: 1284093551.5, currency: 'JPY', fractionDigits: 2 } }

/** A right-aligned column of mixed currencies: fixed decimals keep the figures lined up. */
export const MixedColumn: Story = {
  render: (args) => (
    <div className="flex w-[200px] flex-col items-end gap-2">
      {[
        { amount: 122700, currency: 'USD' },
        { amount: 1090000, currency: 'JPY' },
        { amount: 4980.5, currency: 'EUR' },
        { amount: 312, currency: 'GBP' },
      ].map((row) => (
        <Money key={row.currency} {...args} amount={row.amount} currency={row.currency} fractionDigits={2} />
      ))}
    </div>
  ),
}

/** Colour comes from where it sits: here a danger value. The tag stays grey. */
export const InheritsColour: Story = {
  render: (args) => (
    <span style={{ color: 'var(--pill-danger-fg)' }}>
      <Money {...args} amount={-1860} weight="medium" />
    </span>
  ),
}
