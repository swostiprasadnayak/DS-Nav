import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AgentAskBar, type AgentAskBarProps } from '@navanta-ai/design-system'

function Placed(props: AgentAskBarProps) {
  const [placement, setPlacement] = useState(props.placement ?? 'centre')
  return <AgentAskBar {...props} placement={placement} onPlacementChange={setPlacement} />
}

const meta = {
  title: 'Components/AI chat/AgentAskBar',
  component: AgentAskBar,
  parameters: { docs: { story: { inline: false, height: '240px' } } },
  args: { agentName: 'Atlas', mascot: 'atlas', onSend: fn(), onExpand: fn() },
  render: (args) => (
    <div style={{ paddingTop: 80 }}>
      <Placed {...args} />
    </div>
  ),
} satisfies Meta<typeof AgentAskBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
/** Mercer wears his hat in the seat. */
export const WithHat: Story = { args: { agentName: 'Mercer', mascot: 'mercer' } }
/** A chat is waiting: the dot on expand. */
export const WithOpenConversation: Story = { args: { threadTitle: 'Biggest exposure' } }
/** No mascot in the seat. */
export const Empty: Story = { args: { mascot: undefined } }
/** Pinned to the bottom of the page and moved by the grip. */
export const Fixed: Story = { args: { isFixed: true }, parameters: { layout: 'fullscreen' } }
