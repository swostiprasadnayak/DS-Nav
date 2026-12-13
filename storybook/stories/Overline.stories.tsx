import type { Meta, StoryObj } from '@storybook/react-vite'

/** The overline: the small upper-case label over a group (`.ds-overline`, the `--type-overline*` tokens). */
function Overline({ children }: { children: string }) {
  return <span className="ds-overline">{children}</span>
}

const meta = {
  title: 'Foundations/Overline',
  component: Overline,
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
  args: { children: 'Sources' },
} satisfies Meta<typeof Overline>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Over a group it names: a section's kind above its title. */
export const OverATitle: Story = {
  render: (args) => (
    <div className="flex flex-col gap-0.5">
      <Overline {...args} />
      <span className="text-[14px] font-medium leading-[22px] text-foreground">Weekly stock review</span>
    </div>
  ),
  args: { children: 'Report' },
}

/** Long words stay on one line only if the container allows; keep it to one or two words. */
export const LongText: Story = {
  decorators: [(Story) => <div style={{ maxWidth: 200 }}><Story /></div>],
  args: { children: 'Sources the agent read for this answer' },
}
