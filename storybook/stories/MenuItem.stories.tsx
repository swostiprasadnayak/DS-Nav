import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { MenuItem, MenuItemRadio, MenuSeparator } from '@navanta-ai/design-system'
import { Headset, SignOut, Truck, UsersThree } from '@phosphor-icons/react'

const menuPanelStyle: React.CSSProperties = {
  padding: 8,
  border: '1px solid var(--border)',
  borderRadius: 12,
  background: 'var(--surface-base)',
  boxShadow: 'var(--shadow-dropdown)',
}

const meta = {
  title: 'Components/MenuItem',
  component: MenuItem,
  args: {
    title: 'Roles & users',
    appearance: 'default',
    leading: <UsersThree size={16} weight="bold" color="var(--text-secondary)" aria-hidden="true" />,
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    appearance: { control: 'inline-radio', options: ['default', 'option'] },
    leading: { control: false },
    trailing: { control: false },
  },
  decorators: [(Story) => <div role="menu" aria-label="Account" style={{ ...menuPanelStyle, width: 268 }}><Story /></div>],
} satisfies Meta<typeof MenuItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithDescription: Story = { args: { title: 'Store planner', description: 'Dana Lee · Southwest region' } }
export const WithTrailing: Story = {
  args: { title: 'Open statements', trailing: <span className="text-xs text-[var(--text-secondary)]">14</span> },
}
export const Option: Story = {
  args: { appearance: 'option', leading: undefined, title: 'Icons with labels', description: 'A word under each icon' },
}
export const Disabled: Story = { args: { disabled: true, title: 'Export statements', description: 'Needs the Finance role' } }

const PROFILES = [
  { id: 'planner', name: 'Dana Lee', role: 'Store planner', Glyph: Truck, tint: '#E0F2FE', ink: '#075985' },
  { id: 'support', name: 'Priya Shah', role: 'Customer service', Glyph: Headset, tint: '#FCE7F3', ink: '#9D174D' },
]

function ProfileMenu() {
  const [profileId, setProfileId] = React.useState(PROFILES[0].id)
  return (
    <>
      {PROFILES.map(({ id, name, role, Glyph, tint, ink }) => (
        <MenuItemRadio
          key={id}
          isSelected={profileId === id}
          onClick={() => setProfileId(id)}
          leading={
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center justify-center"
              style={{ width: 24, height: 24, borderRadius: 12, background: tint, color: ink }}
            >
              <Glyph size={14} weight="duotone" />
            </span>
          }
          title={name}
          description={role}
        />
      ))}
      <MenuSeparator />
      <MenuItem leading={<UsersThree size={16} weight="bold" color="var(--text-secondary)" aria-hidden="true" />} title="Roles & users" />
      <MenuItem leading={<SignOut size={16} weight="bold" color="var(--text-secondary)" aria-hidden="true" />} title="Sign out" />
    </>
  )
}

/** `MenuItemRadio` rows with avatars, a `MenuSeparator`, then plain `MenuItem` actions. */
export const ProfileMenuExample: Story = { name: 'Profile menu', render: () => <ProfileMenu /> }

const RAIL_STYLES = [
  { id: 'words', label: 'Icons with labels', description: 'A word under each icon' },
  { id: 'icons', label: 'Icons only', description: 'Names show on hover' },
]

function RailStyleMenu() {
  const [railStyle, setRailStyle] = React.useState(RAIL_STYLES[0].id)
  return (
    <>
      <span style={{ padding: '6px 10px 4px', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>Collapsed navigation</span>
      {RAIL_STYLES.map((option) => (
        <MenuItemRadio
          key={option.id}
          appearance="option"
          isSelected={railStyle === option.id}
          onClick={() => setRailStyle(option.id)}
          title={option.label}
          description={option.description}
        />
      ))}
    </>
  )
}

/** `MenuItemRadio` with `appearance="option"`: the check sits in a leading column. */
export const OptionMenuExample: Story = { name: 'Option menu', render: () => <RailStyleMenu /> }
