'use client'

import { Avatar, avatarToneFromName } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { AvatarProductTile, AvatarCornerBadge, AvatarIconTile } from '@/app/components/versions/avatar-versions'
import { Watch, Hourglass } from '@phosphor-icons/react'

/** Disc colours per store: a light fill (two shades mixed) and the dark initials. */
const STORE_TONES = [
  { initials: 'RC', background: 'color-mix(in oklab, #eff6ff 45%, #93c5fd)', foreground: '#1e40af' },
  { initials: 'LG', background: 'color-mix(in oklab, #f0fdf4 45%, #86efac)', foreground: '#166534' },
  { initials: 'PH', background: 'color-mix(in oklab, #fff1f2 45%, #fda4af)', foreground: '#9f1239' },
]

const PLATE_CODE = `import { Avatar } from '@navanta-ai/design-system'

<Avatar size="sm" initials="RC" tone={{ background: '#bfdbfe', foreground: '#1e40af' }} />
<Avatar
  size="sm"
  initials="RC"
  appearance="plate"
  tone={{ background: 'color-mix(in oklab, #eff6ff 45%, #93c5fd)', foreground: '#1e40af' }}
/>`

/** Made-up company names, to show one colour per name. */
const COMPANY_NAMES = ['Northwind', 'Globex', 'Initech', 'Umbrella Supply', 'Acme Freight', 'Harbor Mills', 'Blue Ridge Co', 'Summit Parts']

const TONE_CODE = `import { Avatar, avatarToneFromName } from '@navanta-ai/design-system'

<Avatar size="sm" initials="NW" tone={avatarToneFromName('Northwind')} aria-hidden="true" />`

function initialsOf(name: string) {
  return name.split(' ').slice(0, 2).map((word) => word[0]).join('')
}

export function AvatarDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      renderPreview={(props) => (
        <div className="flex flex-wrap items-end justify-center gap-8">
          {[
            ['Photo', <Avatar key="p" src="https://i.pravatar.cc/150?u=a042581f4e29026024d" size={props.size as any} shape={props.shape as any} status={props.status as any} />],
            ['Initials', <Avatar key="i" initials="JD" size={props.size as any} shape={props.shape as any} status={props.status as any} />],
            ['Empty', <Avatar key="e" size={props.size as any} shape={props.shape as any} status={props.status as any} />],
            ['Group', (
              <Avatar.Group key="g" max={3} size={props.size as any}>
                <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
                <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" />
                <Avatar initials="JD" />
                <Avatar />
              </Avatar.Group>
            )],
            ['Product', <AvatarProductTile key="pt" icon={Watch} />],
            ['Badge', <AvatarCornerBadge key="b" badge="🇨🇳"><Avatar initials="HF" size="lg" /></AvatarCornerBadge>],
            ['Icon', <AvatarIconTile key="it" icon={Hourglass} />],
          ].map(([label, el]) => (
            <div key={label as string} className="flex flex-col items-center gap-2">
              {el}
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      )}
    />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Tone · plate appearance
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => PLATE_CODE}
          renderPreview={() => (
            <div className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-4">
              {(['flat', 'plate'] as const).map((appearance) => (
                <div key={appearance} className="contents">
                  <span className="text-xs text-muted-foreground">appearance=&quot;{appearance}&quot;</span>
                  <div className="flex items-center gap-3">
                    {(['xs', 'sm', 'md'] as const).map((size) =>
                      STORE_TONES.map((tone) => (
                        <Avatar
                          key={size + tone.initials}
                          size={size}
                          initials={tone.initials}
                          appearance={appearance}
                          tone={{ background: tone.background, foreground: tone.foreground }}
                        />
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Tone from a name
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => TONE_CODE}
          renderPreview={() => (
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {COMPANY_NAMES.map((name) => (
                <span key={name} className="flex items-center gap-2 text-[14px]">
                  <Avatar size="sm" initials={initialsOf(name)} tone={avatarToneFromName(name)} aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
          )}
        />
      </div>
    </div>
  )
}
