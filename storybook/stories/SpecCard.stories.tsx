import type { Meta, StoryObj } from '@storybook/react-vite'
import { Pill, SpecCard, SpecList, type SpecListRow } from '@navanta-ai/design-system'
import { Watch } from '@phosphor-icons/react'

const specRows: SpecListRow[] = [
  ['Platform', 'Neutra'],
  ['Sub-category', 'Chronograph'],
  ['Price', '$145.00'],
  ['Launched', null],
  ['Stores carrying it', '38 of 40'],
]

function Lead() {
  return (
    <span className="grid size-10 flex-none place-items-center rounded-lg bg-[var(--muted)]">
      <Watch size={22} weight="duotone" />
    </span>
  )
}

const meta = {
  title: 'Components/SpecCard',
  component: SpecCard,
  args: {
    lead: <Lead />,
    title: 'ES4701',
    tag: <Pill variant="neutral" size="sm">Core</Pill>,
    subtitle: 'Neutra Chronograph Brown Leather Watch',
    children: <SpecList rows={specRows} />,
  },
  argTypes: { lead: { control: false }, tag: { control: false }, children: { control: false } },
  decorators: [(Story) => <div className="w-[300px] rounded-[10px] border border-border bg-[var(--surface-base)] p-3"><Story /></div>],
} satisfies Meta<typeof SpecCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const RuledAbove: Story = { args: { children: <SpecList rows={specRows} isRuledAbove /> } }
export const HeaderOnly: Story = { args: { children: undefined } }
export const WithoutLeadOrTag: Story = { args: { lead: undefined, tag: undefined } }

export const SpecListAlone: Story = {
  name: 'SpecList alone',
  render: () => (
    <div className="flex flex-col gap-2.5">
      <span className="text-[13px]">61 units over plan at 3 stores</span>
      <SpecList rows={[['Final forecast', '61.37 units'], ['Sales, last 4 weeks', '49 units']]} isRuledAbove />
    </div>
  ),
}
