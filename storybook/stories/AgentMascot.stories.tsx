import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentMascot } from '@navanta-ai/design-system'

const meta = {
  title: 'Components/AI chat/AgentMascot',
  component: AgentMascot,
  args: { mascot: 'atlas', variant: 'full', size: 128, interactive: true, alt: 'Atlas. Click to wave hello' },
  argTypes: {
    mascot: { control: 'inline-radio', options: ['atlas', 'mercer'] },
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
