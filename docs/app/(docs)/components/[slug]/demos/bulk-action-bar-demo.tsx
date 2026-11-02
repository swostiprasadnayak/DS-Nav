'use client'

import { useState } from 'react'
import { Check } from '@phosphor-icons/react'
import { BulkActionBar, Button } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

export function BulkActionBarDemo({ meta }: { meta: ComponentMeta }) {
  const [selectedCount, setSelectedCount] = useState(3)
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={() =>
          `import { BulkActionBar, Button } from '@navanta-ai/design-system'\n\n<DataTable\n  …\n  renderBulkBar={() => (\n    <BulkActionBar selectedLabel={\`\${picked.length} selected · \${units} units\`} onClear={clearPicked}>\n      <Button size="sm" iconLeft={<Check size={14} weight="bold" />} onClick={approvePicked}>Approve 3 orders</Button>\n    </BulkActionBar>\n  )}\n/>`
        }
        renderPreview={() => (
          <div className="w-full overflow-hidden rounded-lg border border-border">
            <BulkActionBar selectedLabel={`${selectedCount} selected · ${selectedCount * 40} units`} onClear={() => setSelectedCount(0)}>
              <Button size="sm" iconLeft={<Check size={14} weight="bold" />} disabled={selectedCount === 0} onClick={() => setSelectedCount(0)}>
                {`Approve ${selectedCount} ${selectedCount === 1 ? 'order' : 'orders'}`}
              </Button>
            </BulkActionBar>
            <div className="p-4 text-sm text-muted-foreground">
              <Button size="sm" variant="outline" onClick={() => setSelectedCount((count) => count + 1)}>
                Select one more
              </Button>
            </div>
          </div>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Without a clear button (no onClear)</span>
        <div className="w-full overflow-hidden rounded-lg border border-border">
          <BulkActionBar selectedLabel="12 selected">
            <Button size="sm">Override · 12 lines</Button>
          </BulkActionBar>
        </div>
      </div>
    </div>
  )
}
