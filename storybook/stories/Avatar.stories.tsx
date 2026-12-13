import type { Meta, StoryObj } from '@storybook/react-vite'
import { Avatar, AVATAR_TONE_NAMES, avatarToneFromName, avatarTones } from '@navanta-ai/design-system'

const storeTones = [
  { initials: 'RC', background: 'color-mix(in oklab, #eff6ff 45%, #93c5fd)', foreground: '#1e40af' },
  { initials: 'LG', background: 'color-mix(in oklab, #f0fdf4 45%, #86efac)', foreground: '#166534' },
  { initials: 'PH', background: 'color-mix(in oklab, #fff1f2 45%, #fda4af)', foreground: '#9f1239' },
]

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: { initials: 'JD', size: 'md', shape: 'circle', status: 'none', appearance: 'flat', alt: 'Jordan Diaz' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    shape: { control: 'inline-radio', options: ['circle', 'square'] },
    status: { control: 'select', options: ['none', 'online', 'offline', 'away', 'busy'] },
    appearance: { control: 'inline-radio', options: ['flat', 'plate'] },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Initials: Story = {}
export const Image: Story = { args: { src: 'https://i.pravatar.cc/150?u=a042581f4e29026024d', initials: undefined } }
export const Fallback: Story = { args: { initials: undefined } }
export const Square: Story = { args: { shape: 'square', initials: 'RC' } }
export const Online: Story = { args: { status: 'online' } }
export const Away: Story = { args: { status: 'away' } }
export const Busy: Story = { args: { status: 'busy' } }
export const Offline: Story = { args: { status: 'offline' } }

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} {...args} size={size} />
      ))}
    </div>
  ),
}

export const ToneAndPlate: Story = {
  render: () => (
    <div className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-4">
      {(['flat', 'plate'] as const).map((appearance) => (
        <div key={appearance} className="contents">
          <span className="text-xs text-muted-foreground">appearance=&quot;{appearance}&quot;</span>
          <div className="flex items-center gap-3">
            {(['xs', 'sm', 'md'] as const).map((size) =>
              storeTones.map((tone) => (
                <Avatar
                  key={size + tone.initials}
                  size={size}
                  initials={tone.initials}
                  appearance={appearance}
                  tone={{ background: tone.background, foreground: tone.foreground }}
                />
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  ),
}

export const Group: Story = {
  render: (args) => (
    <Avatar.Group max={3} size={args.size}>
      <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Priya Shah" />
      <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Marcus Lee" />
      <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" alt="Ana Torres" />
      <Avatar initials="JD" />
      <Avatar />
    </Avatar.Group>
  ),
}

/** Made-up company names. */
const companyNames = ['Northwind', 'Globex', 'Initech', 'Umbrella Supply', 'Acme Freight', 'Harbor Mills', 'Blue Ridge Co', 'Summit Parts']
const initialsOf = (name: string) => name.split(' ').slice(0, 2).map((word) => word[0]).join('')

/** `avatarToneFromName`: the same name always gets the same colour. */
export const ToneFromName: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-x-8 gap-y-3">
      {companyNames.map((name) => (
        <span key={name} className="flex items-center gap-2 text-sm">
          <Avatar size="sm" initials={initialsOf(name)} tone={avatarToneFromName(name)} aria-hidden="true" />
          {name}
        </span>
      ))}
    </div>
  ),
}

/** The whole set `avatarToneFromName` picks from, flat and plate. */
export const ToneSet: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['flat', 'plate'] as const).map((appearance) => (
        <div key={appearance} className="flex items-center gap-3">
          {AVATAR_TONE_NAMES.map((toneName) => (
            <Avatar key={toneName} size="md" initials={toneName.slice(0, 2)} appearance={appearance} tone={avatarTones[toneName]} />
          ))}
        </div>
      ))}
    </div>
  ),
}

/** A long name gets a tone like any other; the name beside it truncates. */
export const ToneFromLongName: Story = {
  render: () => (
    <span className="flex max-w-[240px] items-center gap-2 text-sm">
      <Avatar size="sm" initials="NR" tone={avatarToneFromName('Northern Regional Distribution Cooperative of the Lakes')} aria-hidden="true" />
      <span className="truncate">Northern Regional Distribution Cooperative of the Lakes</span>
    </span>
  ),
}

