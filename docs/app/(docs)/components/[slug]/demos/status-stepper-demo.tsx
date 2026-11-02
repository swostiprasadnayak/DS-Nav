'use client'

import { StatusStepper, type StatusStepperStep } from '@navanta-ai/design-system'
import { Package, Receipt } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const ORDER_STAGES = ['Placed', 'Packed', 'Shipped', 'Delivered to account'] as const
const STAGE_DATES = ['2 Sep', '3 Sep', '5 Sep'] as const

/** The demo's run: every stage before `currentStageIndex` completed, that one `currentStatus`, the rest pending. */
function stepsUpTo(
  currentStageIndex: number,
  currentStatus: 'active' | 'error',
  withDates: boolean,
): StatusStepperStep[] {
  return ORDER_STAGES.map((label, stageIndex) => {
    if (stageIndex < currentStageIndex) {
      return { label, status: 'completed', date: withDates ? STAGE_DATES[stageIndex] : undefined }
    }
    if (stageIndex === currentStageIndex) {
      return { label, status: currentStatus, count: 4, date: withDates ? STAGE_DATES[stageIndex] : undefined }
    }
    return { label, status: 'pending' }
  })
}

export function StatusStepperDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={() =>
          `import { StatusStepper } from '@navanta-ai/design-system'\nimport { Package } from '@phosphor-icons/react'\n\n<StatusStepper\n  title="Order Status"\n  icon={Package}\n  totalItems={4}\n  steps={[\n    { label: 'Placed', status: 'completed', date: '2 Sep' },\n    { label: 'Packed', status: 'active', count: 4, date: '3 Sep' },\n    { label: 'Shipped', status: 'pending' },\n    { label: 'Delivered to account', status: 'pending' },\n  ]}\n/>`
        }
        renderPreview={(props) => (
          <div className="w-full max-w-[640px] bg-[var(--surface-grey)] p-6">
            <StatusStepper
              title="Order Status"
              icon={Package}
              totalItems={4}
              steps={stepsUpTo(
                Number(props.currentStageIndex),
                props.currentStatus === 'error' ? 'error' : 'active',
                props.withDates === true,
              )}
            />
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          One-line labels · footer content
        </span>
        <div className="w-full max-w-[640px] bg-[var(--surface-grey)] p-6">
          <StatusStepper
            title="PO Status"
            icon={Receipt}
            totalItems={1}
            steps={[
              { label: 'Surfaced', status: 'completed' },
              { label: 'Accepted', status: 'completed' },
              { label: 'Committed', status: 'pending' },
            ]}
          >
            <p className="m-0 w-full px-4 pb-4 text-[13px] text-[var(--text-secondary)]">
              Footer content (an alert, an agent band) supplies the card&apos;s bottom edge.
            </p>
          </StatusStepper>
        </div>
      </div>
    </div>
  )
}
