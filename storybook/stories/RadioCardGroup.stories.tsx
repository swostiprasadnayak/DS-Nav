import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AiStar, Pill, RadioCardGroup, type RadioCardGroupProps, type RadioCardOption } from '@navanta-ai/design-system'

/** RadioCardGroup is controlled; keep the pick in local state so the stories can be clicked and arrowed through. */
function StatefulRadioCardGroup(props: RadioCardGroupProps) {
  const [value, setValue] = useState(props.value)
  useEffect(() => setValue(props.value), [props.value])
  return (
    <RadioCardGroup
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const SHIPPING: RadioCardOption[] = [
  { value: 'air', label: 'Ship by air', detail: 'Arrives Tue. Costs $1,240 more.' },
  { value: 'sea', label: 'Ship by sea', detail: 'Arrives in 3 weeks. No extra cost.' },
  { value: 'split', label: 'Split the order', detail: 'Half now by air, half by sea.' },
]

const AGENT_OPTIONS: RadioCardOption[] = [
  {
    value: 'move',
    label: 'Move stock from the north site',
    detail: '120 units. Covers the gap for 2 weeks.',
    badge: <AiStar size={14} variant="small" title="The agent's pick" />,
  },
  { value: 'order', label: 'Place a rush order', detail: '$3,400 more. Arrives Fri.' },
  { value: 'wait', label: 'Wait for the next delivery', detail: 'Short for 4 days.' },
]

const meta = {
  title: 'Components/RadioCardGroup',
  component: RadioCardGroup,
  args: {
    label: 'How to ship',
    options: SHIPPING,
    value: 'sea',
    onChange: fn(),
    columns: 1,
    tone: 'neutral',
    disabled: false,
    isLabelHidden: false,
  },
  argTypes: {
    columns: { control: 'inline-radio', options: [1, 2, 3] },
    tone: { control: 'inline-radio', options: ['neutral', 'ai'] },
  },
  render: (args) => (
    <div className="w-[420px]">
      <StatefulRadioCardGroup {...args} />
    </div>
  ),
} satisfies Meta<typeof RadioCardGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
/** Nothing picked yet: Tab lands on the first card. */
export const NothingPicked: Story = { args: { value: null } }
/** Options an agent put forward: the picked card takes the AI colours, the agent's pick carries its star. */
export const AgentOptions: Story = {
  args: { label: 'Cover the gap', options: AGENT_OPTIONS, value: 'move', tone: 'ai' },
}
/** Side by side, so the costs compare at a glance. */
export const ThreeColumns: Story = {
  args: { columns: 3 },
  render: (args) => (
    <div className="w-[720px]">
      <StatefulRadioCardGroup {...args} />
    </div>
  ),
}
export const LabelOnly: Story = {
  args: {
    options: [
      { value: 'email', label: 'Email' },
      { value: 'call', label: 'Phone call' },
      { value: 'portal', label: 'Supplier portal' },
    ],
    label: 'Contact by',
    value: 'email',
  },
}
export const WithBadge: Story = {
  args: {
    options: [
      { ...SHIPPING[0], badge: <Pill variant="info">Fastest</Pill> },
      SHIPPING[1],
      SHIPPING[2],
    ],
  },
}
export const Error: Story = { args: { value: null, error: 'Pick how to ship' } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledOption: Story = {
  args: { options: [SHIPPING[0], { ...SHIPPING[1], disabled: true }, SHIPPING[2]], value: 'air' },
}
export const LongText: Story = {
  args: {
    label: 'What to do with the late items on this order',
    options: [
      {
        value: 'hold',
        label: 'Hold the whole order until every late item is back in stock at the main warehouse',
        detail:
          'Nothing ships until the last item arrives, so the customer gets one delivery, but the items already in stock wait with the rest for up to three weeks.',
      },
      SHIPPING[1],
      SHIPPING[2],
    ],
  },
}
