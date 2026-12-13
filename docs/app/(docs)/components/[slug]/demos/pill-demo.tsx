'use client'

import { Pill } from '@navanta-ai/design-system'
import { Info, WarningCircle, Warning, Tag, Truck, ArrowRight, CheckCircle, Sparkle } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

interface PillDemoProps {
  meta: ComponentMeta
}

type Variant = 'info' | 'danger' | 'warning' | 'neutral' | 'ai'
type Size = 'sm' | 'md' | 'lg'

// Pill icons use the Phosphor duotone weight.
const iconFor: Record<Variant, React.ReactNode> = {
  info: <Info weight="duotone" />,
  danger: <WarningCircle weight="duotone" />,
  warning: <Warning weight="duotone" />,
  neutral: <Tag weight="duotone" />,
  ai: <Sparkle weight="duotone" />,
}

const variants: { key: Variant; label: string }[] = [
  { key: 'info', label: 'Info' },
  { key: 'danger', label: 'Critical' },
  { key: 'warning', label: 'On Hold' },
  { key: 'neutral', label: 'Draft' },
  { key: 'ai', label: 'Drafted by AI' },
]

const sizes: Size[] = ['sm', 'md', 'lg']

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {title}
      </span>
      {children}
    </div>
  )
}

export function PillDemo({ meta }: PillDemoProps) {
  return (
    <div className="flex w-full flex-col gap-10">
      {/* Knob-driven playground */}
      <ComponentPreview
        meta={meta}
        renderPreview={(props) => {
          const variant = (props.variant as Variant) ?? 'danger'
          const size = (props.size as Size) ?? 'sm'
          const withIcon = props.icon !== false
          return (
            <Pill
              variant={variant}
              size={size}
              icon={withIcon ? iconFor[variant] : undefined}
            >
              {(props.label as string) || 'Critical'}
            </Pill>
          )
        }}
        codeTemplate={(props) => {
          const variant = (props.variant as Variant) ?? 'danger'
          const size = (props.size as Size) ?? 'sm'
          const withIcon = props.icon !== false
          const iconImport = { info: 'Info', danger: 'WarningCircle', warning: 'Warning', neutral: 'Tag', ai: 'Sparkle' }[variant]
          const label = (props.label as string) || 'Critical'
          return [
            `import { Pill } from '@navanta-ai/design-system'`,
            withIcon ? `import { ${iconImport} } from '@phosphor-icons/react'` : '',
            '',
            `<Pill variant="${variant}" size="${size}"${withIcon ? ` icon={<${iconImport} weight="duotone" />}` : ''}>`,
            `  ${label}`,
            `</Pill>`,
          ].filter((l) => l !== '').join('\n')
        }}
      />

      {/* All semantic variants (small) */}
      <Group title="Semantic variants">
        <div className="flex flex-wrap items-center gap-2">
          {variants.map((v) => (
            <Pill key={v.key} variant={v.key} icon={iconFor[v.key]}>
              {v.label}
            </Pill>
          ))}
        </div>
      </Group>

      {/* Sizes */}
      <Group title="Sizes">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((s) => (
            <Pill key={s} variant="danger" size={s} icon={iconFor.danger}>
              Critical
            </Pill>
          ))}
        </div>
      </Group>

      {/* Directional / route — leading icon + small arrow + code (Figma node 546-3127) */}
      <Group title="Directional / route">
        <div className="flex flex-wrap items-center gap-2">
          {(['sm', 'md', 'lg'] as Size[]).map((s) => (
            <Pill
              key={s}
              variant="neutral"
              size={s}
              icon={
                <>
                  <Truck weight="duotone" />
                  <ArrowRight size={s === 'sm' ? 8 : s === 'md' ? 9 : 10} weight="duotone" />
                </>
              }
            >
              HOU
            </Pill>
          ))}
        </div>
      </Group>

      {/* Without icon */}
      <Group title="Text only">
        <div className="flex flex-wrap items-center gap-2">
          {variants.map((v) => (
            <Pill key={v.key} variant={v.key}>
              {v.label}
            </Pill>
          ))}
        </div>
      </Group>

      {/* Fill: soft (default) next to light, on white and on a grey row */}
      <Group title="Fill · soft (default) and light">
        <div className="grid w-fit grid-cols-[auto_auto] items-center gap-x-6 gap-y-3">
          {(['soft', 'light'] as const).map((fill) => (
            <div key={fill} className="contents">
              <span className="text-xs text-muted-foreground">fill=&quot;{fill}&quot;</span>
              <div className="flex flex-wrap items-center gap-2 rounded-md bg-[var(--surface-grey)] p-2">
                {variants.map((v) => (
                  <Pill key={v.key} variant={v.key} fill={fill}>
                    {v.label}
                  </Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Group>

      {/* Success + the fully rounded shape */}
      <Group title="Success · shape rounded (default) and full">
        <div className="flex flex-wrap items-center gap-2">
          <Pill variant="success" icon={<CheckCircle weight="duotone" />}>
            Approved
          </Pill>
          <Pill variant="success" shape="full" icon={<CheckCircle size={13} weight="fill" aria-hidden="true" />}>
            Approved
          </Pill>
          <Pill variant="neutral" shape="full">
            Draft
          </Pill>
        </div>
      </Group>
    </div>
  )
}
