'use client'

import { useState } from 'react'
import { AppliedFilterBar, type AppliedFilterBarAppearance } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const FILTER_STATEMENTS = ['Platform is Neutra', 'Region is Texas', 'Sub-category is Smartwatches, Hybrid watches and Leather straps for the spring range'] as const

function FilterBand({ appearance, chipCount }: { appearance: AppliedFilterBarAppearance; chipCount: number }) {
  const [statements, setStatements] = useState<string[]>(FILTER_STATEMENTS.slice(0, chipCount))
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border bg-[var(--surface-base)]">
      <AppliedFilterBar
        appearance={appearance}
        aria-label="Filters on"
        chips={statements.map((statement) => ({
          id: statement,
          label: statement,
          openTitle: `${statement} — open Filters`,
          onOpen: () => undefined,
          onRemove: () => setStatements((current) => current.filter((candidate) => candidate !== statement)),
        }))}
        onClearAll={() => setStatements([])}
      />
      {statements.length === 0 && (
        <button type="button" className="m-3 text-sm text-[var(--text-link)]" onClick={() => setStatements(FILTER_STATEMENTS.slice(0, chipCount))}>
          Put the filters back
        </button>
      )}
    </div>
  )
}

export function AppliedFilterBarDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { AppliedFilterBar } from '@navanta-ai/design-system'\n\n<AppliedFilterBar${props.appearance === 'pill' ? ' appearance="pill"' : ''}\n  aria-label="Filters on"\n  chips={conditions.map((condition) => ({\n    id: condition.id,\n    label: describe(condition),\n    onOpen: openFilters,\n    onRemove: () => removeCondition(condition.id),\n  }))}\n  onClearAll={clearConditions}\n/>`
        }
        renderPreview={(props) => (
          <FilterBand key={`${props.appearance}-${props.chipCount}`} appearance={props.appearance === 'pill' ? 'pill' : 'default'} chipCount={Number(props.chipCount)} />
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Default (TableShell's band) and pill, side by side · a long chip truncates at 280px in pill</span>
        <FilterBand appearance="default" chipCount={3} />
        <FilterBand appearance="pill" chipCount={3} />
      </div>
    </div>
  )
}
