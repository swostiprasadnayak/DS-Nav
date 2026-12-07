import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentSeat, seatOf } from './agentSeat'

/* V2, the dock chat: the bottom ask bar with the agent's mascot (FloatingAtlas), which expands into the chat panel that can
   float and be moved, or dock left / right. Explain on a card. In the portal this is the roaming mascot agents' chat. */

const meta = {
  title: 'Components/AI chat/V2 Dock chat',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '760px' } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Atlas's ask bar; expand opens the panel, its header toggle floats it. */
export const Atlas: Story = { render: () => <AgentSeat agent="atlas" view="askbar" /> }
/** Fossil's Atlas wears his watch. */
export const AtlasWithWatch: Story = { render: () => <AgentSeat agent="atlas" view="askbar" seat={seatOf('fossil', 'executive')} wearsWatch /> }
export const Mercer: Story = { render: () => <AgentSeat agent="mercer" view="askbar" /> }
export const Iris: Story = { render: () => <AgentSeat agent="iris" view="askbar" /> }
export const Christy: Story = { render: () => <AgentSeat agent="christy" view="askbar" /> }

/** The expanded panel floating over the page, moved by its header. */
export const AtlasFloating: Story = { render: () => <AgentSeat agent="atlas" view="floating" /> }
export const MercerFloating: Story = { render: () => <AgentSeat agent="mercer" view="floating" /> }
export const IrisFloating: Story = { render: () => <AgentSeat agent="iris" view="floating" /> }
export const ChristyFloating: Story = { render: () => <AgentSeat agent="christy" view="floating" /> }
/** Tova and Sawyer never roamed in the portal; floating them is a DS extension (logo, no mascot, no rail). */
export const TovaFloating: Story = { render: () => <AgentSeat agent="tova" view="floating" /> }
export const SawyerFloating: Story = { render: () => <AgentSeat agent="sawyer" view="floating" /> }
