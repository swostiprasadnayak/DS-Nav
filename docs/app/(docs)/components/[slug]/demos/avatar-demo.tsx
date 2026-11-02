'use client'

import { Avatar } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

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

export function AvatarDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      renderPreview={(props) => (
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <Avatar 
              src="https://i.pravatar.cc/150?u=a042581f4e29026024d" 
              size={props.size as any} 
              shape={props.shape as any}
              status={props.status as any}
            />
            <Avatar 
              initials="JD" 
              size={props.size as any} 
              shape={props.shape as any}
              status={props.status as any}
            />
            <Avatar 
              size={props.size as any} 
              shape={props.shape as any}
              status={props.status as any}
            />
          </div>
          <Avatar.Group max={3} size={props.size as any}>
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
            <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
            <Avatar src="https://i.pravatar.cc/150?u=a04258114e29026702d" />
            <Avatar initials="JD" />
            <Avatar />
          </Avatar.Group>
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
    </div>
  )
}
