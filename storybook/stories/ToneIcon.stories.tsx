import type { Meta, StoryObj } from '@storybook/react-vite'
import { ToneIcon, ToneIconTile, type ToneIconTone } from '@navanta-ai/design-system'
import { Megaphone, Percent, Storefront, Tag, Watch } from '@phosphor-icons/react'

const tones: ToneIconTone[] = ['iris', 'rose', 'blue', 'amber', 'green']

const meta = {
  title: 'Components/ToneIcon',
  component: ToneIcon,
  args: { icon: Watch, tone: 'iris', size: 18 },
  argTypes: {
    tone: { control: 'inline-radio', options: tones },
    size: { control: { type: 'range', min: 12, max: 48, step: 1 } },
    icon: { control: false },
  },
} satisfies Meta<typeof ToneIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Iris: Story = {}
export const Rose: Story = { args: { tone: 'rose' } }
export const Blue: Story = { args: { tone: 'blue' } }
export const Amber: Story = { args: { tone: 'amber' } }
export const Green: Story = { args: { tone: 'green' } }
export const Large: Story = { args: { size: 32, icon: Storefront } }

export const EveryTone: Story = {
  render: () => (
    <div className="flex flex-wrap items-end gap-8">
      {tones.map((tone) => (
        <span key={tone} className="flex flex-col items-center gap-2">
          <span className="flex items-end gap-3">
            <ToneIcon icon={Storefront} tone={tone} size={14} />
            <ToneIcon icon={Storefront} tone={tone} size={16} />
            <ToneIcon icon={Storefront} tone={tone} size={18} />
          </span>
          <span className="text-xs text-muted-foreground">{tone}</span>
        </span>
      ))}
    </div>
  ),
}

export const Tile: Story = {
  name: 'ToneIconTile in a list',
  render: () => (
    <div className="flex flex-col gap-3">
      {[
        { icon: Tag, tone: 'amber' as const, name: 'Holiday gifting', kind: 'Promotion' },
        { icon: Megaphone, tone: 'iris' as const, name: 'Spring launch', kind: 'Campaign' },
        { icon: Percent, tone: 'blue' as const, name: 'End of season', kind: 'Clearance' },
      ].map((event) => (
        <span key={event.name} className="flex items-center gap-2.5">
          <ToneIconTile icon={event.icon} tone={event.tone} />
          <span className="flex flex-col gap-px">
            <span className="text-sm font-medium text-[var(--text-primary)]">{event.name}</span>
            <span className="text-xs text-[var(--text-secondary)]">{event.kind}</span>
          </span>
        </span>
      ))}
    </div>
  ),
}
