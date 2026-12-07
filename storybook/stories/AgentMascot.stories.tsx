import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentMascot } from '@navanta-ai/design-system'
import mascot from './assets/agent-mascot.webp'

const meta = {
  title: 'Components/AI chat/AgentMascot',
  component: AgentMascot,
  args: { src: mascot, alt: 'Atlas', size: 'md' },
  argTypes: { size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] } },
} satisfies Meta<typeof AgentMascot>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'end', gap: 16 }}>
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
        <AgentMascot key={s} {...args} size={s} />
      ))}
    </div>
  ),
}
/** No image: the AI star stands in. */
export const Empty: Story = { args: { src: undefined } }
/** A broken image falls back to the AI star. */
export const Error: Story = { args: { src: '/missing-mascot.webp' } }
export const CustomPixelSize: Story = { args: { size: 128 } }
