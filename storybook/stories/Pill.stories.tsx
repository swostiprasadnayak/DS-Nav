import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pill } from '@navanta-ai/design-system'
import { ArrowRight, CheckCircle, Info, Sparkle, Tag, Truck, Warning, WarningCircle } from '@phosphor-icons/react'

const meta = {
  title: 'Components/Pill',
  component: Pill,
  args: { children: 'Critical', variant: 'danger', size: 'sm', shape: 'rounded', fill: 'soft', icon: <WarningCircle weight="duotone" /> },
  argTypes: {
    variant: { control: 'select', options: ['info', 'danger', 'warning', 'neutral', 'success', 'ai'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    shape: { control: 'inline-radio', options: ['rounded', 'full'] },
    fill: { control: 'inline-radio', options: ['soft', 'light'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Pill>

export default meta
type Story = StoryObj<typeof meta>

export const Danger: Story = {}
export const InfoPill: Story = { name: 'Info', args: { variant: 'info', children: 'In transit', icon: <Info weight="duotone" /> } }
export const WarningPill: Story = { name: 'Warning', args: { variant: 'warning', children: 'On hold', icon: <Warning weight="duotone" /> } }
export const Neutral: Story = { args: { variant: 'neutral', children: 'Draft', icon: <Tag weight="duotone" /> } }
export const Success: Story = { args: { variant: 'success', children: 'Approved', icon: <CheckCircle weight="duotone" /> } }
/** Something the agent did or said. Never a status. */
export const Ai: Story = { name: 'AI', args: { variant: 'ai', children: 'Drafted by AI', icon: <Sparkle weight="duotone" /> } }
export const TextOnly: Story = { args: { variant: 'info', children: 'Open', icon: undefined } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
export const FullShape: Story = { args: { variant: 'success', shape: 'full', children: 'Approved', icon: <CheckCircle size={13} weight="fill" aria-hidden="true" /> } }
export const LightFill: Story = {
  args: { fill: 'light' },
  decorators: [(Story) => <div className="w-fit rounded-md bg-[var(--surface-grey)] p-2"><Story /></div>],
}
export const Route: Story = {
  args: {
    variant: 'neutral',
    children: 'HOU',
    icon: (
      <>
        <Truck weight="duotone" />
        <ArrowRight size={8} weight="duotone" />
      </>
    ),
  },
}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Pill {...args} variant="info" icon={<Info weight="duotone" />}>In transit</Pill>
      <Pill {...args} variant="danger" icon={<WarningCircle weight="duotone" />}>Critical</Pill>
      <Pill {...args} variant="warning" icon={<Warning weight="duotone" />}>On hold</Pill>
      <Pill {...args} variant="neutral" icon={<Tag weight="duotone" />}>Draft</Pill>
      <Pill {...args} variant="success" icon={<CheckCircle weight="duotone" />}>Approved</Pill>
      <Pill {...args} variant="ai" icon={<Sparkle weight="duotone" />}>Drafted by AI</Pill>
    </div>
  ),
}
