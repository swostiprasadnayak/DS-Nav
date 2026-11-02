'use client'

import { useState } from 'react'
import { Headset, SignOut, Truck, UsersThree } from '@phosphor-icons/react'
import { MenuItem, MenuItemRadio, MenuSeparator } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const PROFILES = [
  { id: 'planner', name: 'Dana Lee', role: 'Store planner', Glyph: Truck, tint: '#E0F2FE', ink: '#075985' },
  { id: 'support', name: 'Priya Shah', role: 'Customer service', Glyph: Headset, tint: '#FCE7F3', ink: '#9D174D' },
]
const RAIL_STYLES = [
  { id: 'words', label: 'Icons with labels', description: 'A word under each icon' },
  { id: 'icons', label: 'Icons only', description: 'Names show on hover' },
]
const menuPanelStyle = { padding: 8, border: '1px solid var(--border)', borderRadius: 12, background: 'var(--surface-base)', boxShadow: 'var(--shadow-dropdown)' }

function ProfileMenuSample() {
  const [profileId, setProfileId] = useState(PROFILES[0].id)
  return (
    <div role="menu" aria-label="Profile" style={{ ...menuPanelStyle, width: 268 }}>
      {PROFILES.map(({ id, name, role, Glyph, tint, ink }) => (
        <MenuItemRadio
          key={id}
          isSelected={profileId === id}
          onClick={() => setProfileId(id)}
          leading={
            <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center" style={{ width: 24, height: 24, borderRadius: 12, background: tint, color: ink }}>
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
    </div>
  )
}

function RailStyleMenuSample() {
  const [railStyle, setRailStyle] = useState(RAIL_STYLES[0].id)
  return (
    <div role="menu" aria-label="Side navigation" className="flex flex-col" style={{ ...menuPanelStyle, width: 232, padding: 4, borderRadius: 10 }}>
      <span style={{ padding: '6px 10px 4px', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>Collapsed navigation</span>
      {RAIL_STYLES.map((option) => (
        <MenuItemRadio key={option.id} appearance="option" isSelected={railStyle === option.id} onClick={() => setRailStyle(option.id)} title={option.label} description={option.description} />
      ))}
    </div>
  )
}

export function MenuItemDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          props.appearance === 'option'
            ? `import { MenuItemRadio } from '@navanta-ai/design-system'\n\n<div role="menu" aria-label="Side navigation">\n  {options.map((option) => (\n    <MenuItemRadio appearance="option" key={option.id} isSelected={current === option.id} onClick={() => choose(option.id)} title={option.label} description={option.description} />\n  ))}\n</div>`
            : `import { MenuItem, MenuItemRadio, MenuSeparator } from '@navanta-ai/design-system'\n\n<div role="menu" aria-label="Profile">\n  {profiles.map((profile) => (\n    <MenuItemRadio key={profile.id} isSelected={profile.id === current} leading={<SeatMark seat={profile} />} title={profile.name} description={profile.role} onClick={() => choose(profile.id)} />\n  ))}\n  <MenuSeparator />\n  <MenuItem leading={<SignOut size={16} weight="bold" />} title="Sign out" onClick={signOut} />\n</div>`
        }
        renderPreview={(props) => (props.appearance === 'option' ? <RailStyleMenuSample /> : <ProfileMenuSample />)}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">default and option, side by side</span>
        <div className="flex flex-wrap items-start gap-8">
          <ProfileMenuSample />
          <RailStyleMenuSample />
        </div>
      </div>
    </div>
  )
}
