import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentMascot } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/AI chat/AgentMascot',
  component: AgentMascot,
  args: { mascot: 'atlas', variant: 'full', size: 128, interactive: true, alt: 'Atlas. Click to wave hello' },
  argTypes: {
    mascot: { control: 'inline-radio', options: ['atlas', 'mercer', 'iris', 'christy'] },
    variant: { control: 'inline-radio', options: ['face', 'full'] },
  },
} satisfies Meta<typeof AgentMascot>

export default meta
type Story = StoryObj<typeof meta>

/** Click to wave, drag to pick him up and drop him. */
export const Default: Story = {}
export const Face: Story = { args: { variant: 'face', size: 48, interactive: false } }
/** Holds up his glass to read what is typed. */
export const Inspecting: Story = { args: { inspecting: true } }
/** Mercer, with his hat. */
export const WithHat: Story = { args: { mascot: 'mercer', alt: 'Mercer' } }
export const WithWatch: Story = { args: { wearsWatch: true } }
/** A wrong asset folder: the image is missing. */
export const Error: Story = { args: { assetBase: '/missing' } }
/** Iris, the planning agent: the pink plush bunny; inspecting, she types on her phone. */
export const Iris: Story = { args: { mascot: 'iris', alt: 'Iris' } }
export const IrisTyping: Story = { args: { mascot: 'iris', alt: 'Iris', inspecting: true } }
/** Christy, the service agent: the cream plush lamb; inspecting, she puts on her headset. */
export const Christy: Story = { args: { mascot: 'christy', alt: 'Christy' } }
export const ChristyHeadset: Story = { args: { mascot: 'christy', alt: 'Christy', inspecting: true } }
