'use client'

import * as React from 'react'
import { ArrowLeft, CaretLeft, CaretRight, ClockCounterClockwise, Storefront } from '@phosphor-icons/react'
import { Button, Dialog, Input, Pill, Tabs, type DialogProps } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const CHANGE_LOG_TITLE = 'Change log'
const STORES = ['Store 12 · Austin', 'Store 18 · Dallas', 'Store 31 · Denver']

/**
 * The window look: no border, the `--shadow-modal` elevation, a fade-up entry,
 * 16/24px from the viewport's edges, compact chrome and a "Close" button.
 */
const WINDOW_DIALOG_PROPS = {
  withinPortal: true,
  zIndex: 100,
  backdrop: 'light',
  headerVariant: 'compact',
  closeButtonPlacement: 'header',
  closeLabel: 'Close',
  bodyPadding: false,
  footerVariant: 'compact',
  footerAlign: 'between',
  hasBorder: false,
  shadow: 'modal',
  animation: 'fade-up',
  maxHeight: 'calc(100vh - 48px)',
  viewportMargin: { x: 16, y: 24 },
  overlayInsetRight: 'var(--modal-inset-right, 0px)',
  keepInitialFocus: true,
} satisfies Partial<DialogProps>

const WINDOW_DIALOG_CODE = `import { Button, Dialog } from '@navanta-ai/design-system'
import { ClockCounterClockwise } from '@phosphor-icons/react'

<Dialog
  open={open}
  onClose={close}
  title="Change log"
  ariaLabel="Change log"
  subtitle="Every change, who proposed it, who decided, and why"
  icon={<ClockCounterClockwise weight="duotone" />}
  maxWidth={1171}
  withinPortal
  zIndex={100}
  backdrop="light"
  headerVariant="compact"
  closeButtonPlacement="header"
  closeLabel="Close"
  bodyPadding={false}
  footerVariant="compact"
  footerAlign="between"
  hasBorder={false}             // no panel border
  shadow="modal"                // var(--shadow-modal)
  animation="fade-up"           // rises 8px as it fades in; closes at once
  maxHeight="calc(100vh - 48px)"
  viewportMargin={{ x: 16, y: 24 }}
  overlayInsetRight="var(--modal-inset-right, 0px)"
  keepInitialFocus              // an autoFocus field keeps focus
  footer={…}
>
  …
</Dialog>

// A window opened over another hides it (isHidden) and brings it back as it was:
<Dialog open={isStoreOpen} isHidden={openLine !== null} … />
<Dialog open={openLine !== null} … />`

/** Demos for the Dialog window parameters: border, shadow, fade-up entry, viewport margin, close label, hidden mode. */
export function DialogWindowExamples({ meta }: { meta: ComponentMeta }) {
  const [isChangeLogOpen, setIsChangeLogOpen] = React.useState(false)
  const [isStoreOpen, setIsStoreOpen] = React.useState(false)
  const [storeIndex, setStoreIndex] = React.useState(0)
  const [isLineOpen, setIsLineOpen] = React.useState(false)
  const [note, setNote] = React.useState('')

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg border-b border-border pb-2">
        Window look · no border · modal shadow · fade-up · viewport margin · hidden under another
      </h3>
      <ComponentPreview
        meta={meta}
        hideKnobs
        defaultChildren=""
        codeTemplate={() => WINDOW_DIALOG_CODE}
        renderPreview={() => (
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setIsChangeLogOpen(true)} data-demo="open-window-dialog">
              Open window dialog
            </Button>
            <Button variant="outline" onClick={() => setIsStoreOpen(true)} data-demo="open-hidden-dialog">
              Open a window over a window
            </Button>
            <Dialog
              {...WINDOW_DIALOG_PROPS}
              open={isChangeLogOpen}
              onClose={() => setIsChangeLogOpen(false)}
              title={CHANGE_LOG_TITLE}
              ariaLabel={CHANGE_LOG_TITLE}
              subtitle="Every change, who proposed it, who decided, and why"
              icon={<ClockCounterClockwise weight="duotone" />}
              maxWidth={1171}
              footer={
                <>
                  <span className="text-[13px] text-[var(--text-secondary)]">Newest first.</span>
                  <Button onClick={() => setIsChangeLogOpen(false)}>Done</Button>
                </>
              }
            >
              <div className="px-6 py-5 text-sm text-[var(--text-secondary)]">
                Twelve changes in the last 30 days. The panel has no border, takes the <code>--shadow-modal</code>{' '}
                elevation, rises 8px as it fades in, and keeps 16px / 24px from the viewport&apos;s edges.
              </div>
            </Dialog>
            <Dialog
              {...WINDOW_DIALOG_PROPS}
              open={isStoreOpen}
              isHidden={isLineOpen}
              onClose={() => setIsStoreOpen(false)}
              title={STORES[storeIndex]}
              ariaLabel={STORES[storeIndex]}
              icon={<Storefront weight="duotone" />}
              maxWidth={758}
              headerActions={
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Previous"
                    disabled={storeIndex === 0}
                    onClick={() => setStoreIndex((index) => Math.max(0, index - 1))}
                  >
                    <CaretLeft size={16} weight="bold" />
                  </Button>
                  <span className="select-none px-0.5 text-[12px] leading-[18px] text-[var(--text-secondary)]">
                    {storeIndex + 1} of {STORES.length}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Next"
                    disabled={storeIndex === STORES.length - 1}
                    onClick={() => setStoreIndex((index) => Math.min(STORES.length - 1, index + 1))}
                  >
                    <CaretRight size={16} weight="bold" />
                  </Button>
                  <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
                </>
              }
            >
              <div className="flex flex-col gap-3 px-6 py-5 text-sm text-[var(--text-secondary)]">
                <p>Type a note, open a line over this window, then close the line: the note is still here.</p>
                <Input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Note" />
                <Button variant="outline" className="self-start" onClick={() => setIsLineOpen(true)}>
                  Open a line
                </Button>
              </div>
            </Dialog>
            <Dialog
              {...WINDOW_DIALOG_PROPS}
              open={isLineOpen}
              onClose={() => setIsLineOpen(false)}
              title={`SKU-1042 · ${STORES[storeIndex]}`}
              ariaLabel={`SKU-1042 · ${STORES[storeIndex]}`}
              maxWidth={520}
              headerLeading={
                <Button
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                  aria-label={`Back to ${STORES[storeIndex]}`}
                  title={`Back to ${STORES[storeIndex]}`}
                  onClick={() => setIsLineOpen(false)}
                >
                  <ArrowLeft size={16} weight="bold" />
                </Button>
              }
            >
              <div className="px-6 py-5 text-sm text-[var(--text-secondary)]">
                The store&apos;s window is hidden underneath (<code>isHidden</code>), not closed. Escape or Back
                returns to it as it was.
              </div>
            </Dialog>
          </div>
        )}
      />
      <RecordWindowExample meta={meta} />
    </div>
  )
}

const RECORDS = [
  { id: 'PO 4502', supplier: 'Globex', units: '1,240 units', due: 'Due 12 Mar', status: 'Short', isShort: true },
  { id: 'PO 4503', supplier: 'Initech', units: '320 units', due: 'Due 14 Mar', status: 'On time', isShort: false },
  { id: 'PO 4507', supplier: 'Umbrella', units: '86 units', due: 'Due 15 Mar', status: 'Short', isShort: true },
]
const RECORD_TABS = [
  { id: 'lines', label: 'Lines' },
  { id: 'history', label: 'History' },
]

const RECORD_WINDOW_CODE = `import { Button, Dialog, Pill, Tabs } from '@navanta-ai/design-system'

<Dialog
  {...WINDOW_DIALOG_PROPS}           // the window look, above
  open={open}
  onClose={close}
  title={record.id}
  ariaLabel={record.id}
  maxWidth={758}
  pills={<Pill variant="danger" size="sm">Short</Pill>}
  meta={<><span>{record.supplier}</span><span>{record.units}</span><span>{record.due}</span></>}
  pager={{ index, count: records.length, onPrevious: () => setIndex(index - 1), onNext: () => setIndex(index + 1) }}
  pinnedTop={<Tabs tabs={tabs} activeTab={tab} onChange={setTab} />}
  scrollKey={\`\${record.id}:\${tab}\`}
  footerNote="Received today"
  footer={<><Button variant="outline">Hold</Button><Button>Approve</Button></>}
>
  …
</Dialog>`

/** The record window: pills and facts by the title, the pager, a pinned tab bar and a footer note. */
function RecordWindowExample({ meta }: { meta: ComponentMeta }) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const [tab, setTab] = React.useState('lines')
  const record = RECORDS[index]
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg border-b border-border pb-2">
        Record window · pills · meta · pager · pinned band · footer note
      </h3>
      <ComponentPreview
        meta={meta}
        hideKnobs
        defaultChildren=""
        codeTemplate={() => RECORD_WINDOW_CODE}
        renderPreview={() => (
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setIsOpen(true)} data-demo="open-record-window">
              Open record window
            </Button>
            <Dialog
              {...WINDOW_DIALOG_PROPS}
              open={isOpen}
              onClose={() => setIsOpen(false)}
              title={record.id}
              ariaLabel={record.id}
              maxWidth={758}
              pills={<Pill variant={record.isShort ? 'danger' : 'neutral'} size="sm">{record.status}</Pill>}
              meta={
                <>
                  <span>{record.supplier}</span>
                  <span>{record.units}</span>
                  <span>{record.due}</span>
                </>
              }
              pager={{
                index,
                count: RECORDS.length,
                onPrevious: () => setIndex((current) => Math.max(0, current - 1)),
                onNext: () => setIndex((current) => Math.min(RECORDS.length - 1, current + 1)),
              }}
              pinnedTop={
                <div className="border-b border-border px-6">
                  <Tabs tabs={RECORD_TABS} activeTab={tab} onChange={setTab} className="[&_[role=tablist]]:border-b-0" />
                </div>
              }
              scrollKey={`${record.id}:${tab}`}
              footerNote="Received today"
              footer={
                <>
                  <Button variant="outline" onClick={() => setIsOpen(false)}>Hold</Button>
                  <Button onClick={() => setIsOpen(false)}>Approve</Button>
                </>
              }
            >
              <div className="flex flex-col gap-3 px-6 py-5 text-sm text-muted-foreground">
                {tab === 'lines'
                  ? Array.from({ length: 12 }, (_, line) => <p key={line}>Line {line + 1} · 40 units</p>)
                  : <p>Opened 10 Mar · Approved 11 Mar</p>}
              </div>
            </Dialog>
          </div>
        )}
      />
    </div>
  )
}
