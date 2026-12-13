'use client'

import { StepDots } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const DELIVERY_STEPS = ['Open', 'Picked', 'Shipped', 'Received', 'Delivered'] as const

export function StepDotsDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { StepDots } from '@navanta-ai/design-system'\n\n<StepDots count={5} reached={${props.reached}}${
            props.currentTone === 'danger' ? ' currentTone="danger"' : ''
          } />`
        }
        renderPreview={(props) => (
          <StepDots
            count={DELIVERY_STEPS.length}
            reached={Number(props.reached)}
            size={Number(props.size)}
            currentTone={props.currentTone === 'danger' ? 'danger' : 'success'}
          />
        )}
      />

      {/* With a caption under it — the dots stay decorative and the caption carries the meaning. */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          With a caption, every stage
        </span>
        <div className="flex flex-wrap gap-8">
          {DELIVERY_STEPS.map((stepLabel, stepIndex) => (
            <span key={stepLabel} className="flex flex-col items-start" style={{ gap: 4 }}>
              <StepDots count={DELIVERY_STEPS.length} reached={stepIndex} />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{stepLabel}</span>
            </span>
          ))}
        </div>
      </div>

      {/* The current step needs the user: red dot, and the words say so. */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          currentTone · danger
        </span>
        <span className="flex flex-col items-start" style={{ gap: 4 }}>
          <StepDots count={5} reached={2} currentTone="danger" />
          <span className="text-xs text-muted-foreground">Shipped · needs action</span>
        </span>
      </div>

      {/* Standalone, with no caption: a label makes it one image for screen readers. */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Standalone · labelled
        </span>
        <StepDots count={5} reached={-1} label="Not started, step 0 of 5" />
      </div>
    </div>
  )
}
