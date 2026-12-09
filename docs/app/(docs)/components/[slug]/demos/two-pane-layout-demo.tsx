'use client'

import { useState } from 'react'
import { SidebarSimple } from '@phosphor-icons/react'
import { SelectableList, SelectableListItem, SwapButton, TwoPaneCard, TwoPaneLayout, TwoPaneListBody } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const SKUS = Array.from({ length: 14 }, (_, index) => ({ id: `sku-${index}`, code: `FS${5300 + index * 7}`, context: `Over plan at ${(index % 4) + 1} stores` }))

function FoldButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-7 place-items-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--muted)]">
      <SidebarSimple size={16} />
    </button>
  )
}

export function PlannerLayout() {
  const [isListOpen, setIsListOpen] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(SKUS[0].id)
  const selected = SKUS.find((sku) => sku.id === selectedId)
  return (
    <TwoPaneLayout
      listLabel="SKUs"
      detailLabel={selected?.code ?? 'Detail'}
      isListOpen={isListOpen}
      listHeight="420px"
      stickyTop={16}
      swap={<SwapButton canSwap={false} onSwap={() => undefined} label="Swap the list and the table" disabledReason="Swap needs SKUs in the table" />}
      list={
        <>
          <div className="flex items-center justify-between" style={{ padding: '14px 14px 12px', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 14, fontWeight: 600 }}>SKUs</span>
            <FoldButton label="Fold the list away" onClick={() => setIsListOpen(false)} />
          </div>
          <TwoPaneListBody>
            <SelectableList selectedId={selectedId} onSelect={setSelectedId} appearance="inset" maxHeight="none">
              {SKUS.map((sku) => (
                <SelectableListItem key={sku.id} itemId={sku.id} primary={sku.code} secondary={sku.context} />
              ))}
            </SelectableList>
          </TwoPaneListBody>
        </>
      }
      detail={
        <TwoPaneCard style={{ minHeight: 420, padding: '16px 20px' }}>
          <span className="flex items-center gap-2" style={{ fontSize: 14, fontWeight: 600 }}>
            {!isListOpen && <FoldButton label="Show the list" onClick={() => setIsListOpen(true)} />}
            {selected?.code ?? 'Nothing picked'}
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{selected?.context}</span>
        </TwoPaneCard>
      }
    />
  )
}

export function TwoPaneLayoutDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={() =>
          `import { TwoPaneLayout, TwoPaneListBody, TwoPaneCard, SwapButton } from '@navanta-ai/design-system'\n\n<TwoPaneLayout\n  listLabel="SKUs"\n  detailLabel={picked.name}\n  isListOpen={isListOpen}\n  swap={<SwapButton canSwap={canSwap} onSwap={swap} label="Swap the list and the table" disabledReason="…" />}\n  list={<>\n    <ListHeading />\n    <TwoPaneListBody>{entries}</TwoPaneListBody>\n  </>}\n  detail={<TwoPaneCard>{table}</TwoPaneCard>}\n/>`
        }
        renderPreview={() => (
          <div className="w-full rounded-lg p-6" style={{ background: 'var(--surface-grey)' }}>
            <PlannerLayout />
          </div>
        )}
      />
    </div>
  )
}
