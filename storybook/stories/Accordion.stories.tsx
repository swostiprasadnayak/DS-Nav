import type { Meta, StoryObj } from '@storybook/react-vite'
import { Accordion, type AccordionItem } from '@navanta-ai/design-system'

const items: AccordionItem[] = [
  {
    title: 'How is the dealer rebate calculated?',
    content: 'Each qualifying order earns 4% of its net hardwood total, credited on the next monthly statement.',
  },
  {
    title: 'When do statements close?',
    content: 'Statements close on the last business day of the month and are sent to dealers within two days.',
  },
  {
    title: 'Can a store change its delivery day?',
    content: 'Yes. A store planner can move the weekly delivery up to five days before it ships from the DC.',
  },
]

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  args: { items, variant: 'default', multiple: false, defaultOpen: [] },
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'bordered', 'separated'] } },
  decorators: [(Story) => <div style={{ maxWidth: 512 }}><Story /></div>],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Bordered: Story = { args: { variant: 'bordered' } }
export const Separated: Story = { args: { variant: 'separated' } }
export const OpenByDefault: Story = { args: { defaultOpen: [0] } }
export const Multiple: Story = { args: { multiple: true, defaultOpen: [0, 1] } }
export const WithDisabledItem: Story = {
  args: { items: items.map((item, index) => (index === 2 ? { ...item, disabled: true } : item)) },
}
