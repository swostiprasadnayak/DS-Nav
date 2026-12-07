import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { AgentSeat, PersonaSwitcher, seatOf } from './agentSeat'

/* V1, the PRIMARY AI chat: the right-side panel, docked full height on the right and opened from the rail. Header with the
   agent's logo and purple name, history and close; the agent's orb centred; "Hi, {name}. I'm here to help." and the seat's
   line; prompt buttons with icons; the composer with attach and send; the AI disclaimer. Real portal text per seat. */

const meta = {
  title: 'Components/AI chat/V1 Right side panel (primary)',
  parameters: { layout: 'fullscreen', docs: { story: { inline: false, height: '760px' } } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** The default example: Iris on Fossil's planner seat (Britney), her logo as the orb. */
export const Iris: Story = {
  name: 'Iris (default)',
  render: () => <AgentSeat agent="iris" view="docked" seat={seatOf('fossil', 'planner')} seeded={false} noMascot />,
}

/** Tova on the logistics seat (Terrence): the same layout. */
export const Tova: Story = { render: () => <AgentSeat agent="tova" view="docked" seat={seatOf('navanta', 'logistics')} seeded={false} /> }

/** Iris with an answer in the transcript. */
export const IrisConversation: Story = { name: 'Iris, answering', render: () => <AgentSeat agent="iris" view="docked" seat={seatOf('fossil', 'planner')} seeded noMascot /> }
export const TovaConversation: Story = { name: 'Tova, answering', render: () => <AgentSeat agent="tova" view="docked" /> }

/** The other agents, docked the same way (mascot agents show their mascot in the empty panel). */
export const Mercer: Story = { render: () => <AgentSeat agent="mercer" view="docked" /> }
export const Christy: Story = { render: () => <AgentSeat agent="christy" view="docked" /> }
export const Atlas: Story = { render: () => <AgentSeat agent="atlas" view="docked" /> }
export const Sawyer: Story = { render: () => <AgentSeat agent="sawyer" view="docked" /> }

/** Every persona on every company pack (and Baladna's Plant 3 app), with its real greeting and prompts. */
export const Personas: Story = { render: () => <PersonaSwitcher /> }

/** Closed it is the rail; the rail opens the docked panel. */
export const FromTheRail: Story = {
  name: 'From the rail',
  render: () => <AgentSeat agent="tova" view="rail" seat={seatOf('navanta', 'logistics')} seeded={false} />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    await step('Open from the rail', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Open Tova' }))
      await expect(await canvas.findByLabelText('Tova chat')).toBeInTheDocument()
    })
  },
}
