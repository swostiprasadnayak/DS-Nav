'use client'

import { ChartBar, PencilSimple } from '@phosphor-icons/react'
import { Button, SettingsCard, SettingsRow, Switch, ValueChip } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

export function SettingsCardDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { SettingsCard, SettingsRow, ValueChip } from '@navanta-ai/design-system'\n\n<SettingsCard\n  icon={<ChartBar size={16} weight="duotone" />}\n  title="Segmentation"\n  subtitle="How SKUs are classified and which policy each segment gets"${props.withAction ? '\n  action={<Button variant="ghost" size="sm">Edit</Button>}' : ''}${props.withFooter ? '\n  footer="Set by the planner, approved by an executive"' : ''}\n>\n  <SettingsRow name="ABC basis" description="Rank score that sorts SKUs into A, B and C">\n    <ValueChip>Sales $ 70% · units the rest</ValueChip>\n  </SettingsRow>\n</SettingsCard>`
        }
        renderPreview={(props) => (
          <SettingsCard
            icon={<ChartBar size={16} weight="duotone" />}
            title="Segmentation"
            subtitle="How SKUs are classified and which policy each ABC × XYZ segment gets"
            action={
              props.withAction ? (
                <Button variant="ghost" size="sm" iconLeft={<PencilSimple size={12} />}>
                  Edit
                </Button>
              ) : undefined
            }
            footer={props.withFooter ? 'Set by the store planner, approved by an executive' : undefined}
          >
            <SettingsRow name="ABC basis" description="Rank score that sorts SKUs into A, B and C">
              <ValueChip>Sales $ 70% · units the rest</ValueChip>
            </SettingsRow>
            <SettingsRow name="A / B / C cut" description="Share of sales $ in each class">
              <ValueChip>A 80% · B 15% · C the rest</ValueChip>
            </SettingsRow>
            <SettingsRow name="Reclassification" description="When SKUs move between segments">
              <ValueChip>Quarterly</ValueChip>
            </SettingsRow>
            <SettingsRow name="Seasonal uplift" description="Lift the forecast in the weeks a season names">
              <Switch aria-label="Seasonal uplift" defaultChecked />
            </SettingsRow>
          </SettingsCard>
        )}
      />
    </div>
  )
}
