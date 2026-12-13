import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Button,
  Checkbox,
  Dialog,
  DialogBody,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogTitle,
  EmptyState,
  Input,
  Pill,
  Select,
  Skeleton,
  SkeletonGroup,
  Tabs,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  type DialogProps,
} from '@navanta-ai/design-system'
import {
  ArrowLeft,
  Calculator,
  CaretLeft,
  CaretRight,
  ClockCounterClockwise,
  Info,
  ShareNetwork,
  Storefront,
  WarningCircle,
} from '@phosphor-icons/react'

const ACTION_BUTTON_CLASS = 'min-w-[96px]'

/** Opens the dialog from a button, so it can be seen in the canvas and in the docs page. */
function DialogWithTrigger({
  triggerLabel,
  triggerVariant = 'primary',
  args,
  children,
}: {
  triggerLabel: string
  triggerVariant?: 'primary' | 'outline' | 'destructive'
  args: Partial<DialogProps>
  children: (close: () => void) => React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const close = () => {
    setOpen(false)
    args.onClose?.()
  }
  return (
    <>
      <Button variant={triggerVariant} onClick={() => setOpen(true)}>
        {triggerLabel}
      </Button>
      <Dialog {...args} open={open} onClose={close}>
        {children(close)}
      </Dialog>
    </>
  )
}

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  args: {
    size: 'md',
    backdrop: 'default',
    closeOnOverlay: true,
    closeOnEscape: true,
    showCloseButton: false,
    onClose: fn(),
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'full'] },
    backdrop: { control: 'inline-radio', options: ['default', 'light'] },
    headerVariant: { control: 'inline-radio', options: ['default', 'compact'] },
    footerVariant: { control: 'inline-radio', options: ['default', 'compact'] },
    footerAlign: { control: 'inline-radio', options: ['end', 'between'] },
    closeButtonPlacement: { control: 'inline-radio', options: ['corner', 'header'] },
    shadow: { control: 'inline-radio', options: ['lg', 'modal'] },
    animation: { control: 'inline-radio', options: ['scale', 'fade-up'] },
    open: { control: false },
  },
  render: (args) => (
    <DialogWithTrigger triggerLabel="Publish pricing rule" args={args}>
      {(close) => (
        <>
          <DialogHeader className={args.size === 'sm' ? undefined : 'px-8 py-7'}>
            <div className={args.size === 'sm' ? 'flex flex-col items-center gap-4 text-center' : 'flex items-start gap-5'}>
              <DialogIcon tone="secondary" className="text-foreground [&>svg]:size-8">
                <ShareNetwork weight="duotone" />
              </DialogIcon>
              <div className="space-y-2">
                <DialogTitle>Publish pricing rule?</DialogTitle>
                <DialogDescription className="max-w-[500px]">
                  The 4% dealer rebate on hardwood will apply to every open order from Monday, 1 December.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter className={args.size === 'sm' ? undefined : 'px-8'}>
            <Button size={args.size === 'sm' ? 'sm' : 'md'} variant="outline" className={ACTION_BUTTON_CLASS} onClick={close}>
              Cancel
            </Button>
            <Button size={args.size === 'sm' ? 'sm' : 'md'} className={ACTION_BUTTON_CLASS} onClick={close}>
              Publish
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogWithTrigger>
  ),
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: 'sm' } }

export const Plain: Story = {
  render: (args) => (
    <DialogWithTrigger triggerLabel="Archive statement" triggerVariant="outline" args={args}>
      {(close) => (
        <>
          <DialogHeader className="items-start px-8 py-7 text-left">
            <DialogTitle>Archive statement ST-2025-118?</DialogTitle>
            <DialogDescription className="max-w-[500px]">
              Archived statements stay searchable but drop off the open statements list.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="px-8">
            <Button variant="outline" className={ACTION_BUTTON_CLASS} onClick={close}>
              Cancel
            </Button>
            <Button className={ACTION_BUTTON_CLASS} onClick={close}>
              Archive
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogWithTrigger>
  ),
}

export const Destructive: Story = {
  render: (args) => (
    <DialogWithTrigger triggerLabel="Delete rule" triggerVariant="destructive" args={args}>
      {(close) => (
        <>
          <DialogHeader className="px-8 py-7">
            <div className="flex items-start gap-5">
              <DialogIcon tone="secondary" className="text-foreground [&>svg]:size-8">
                <WarningCircle weight="duotone" />
              </DialogIcon>
              <div className="space-y-2">
                <DialogTitle>Delete rule “Freight over $500”?</DialogTitle>
                <DialogDescription className="max-w-[500px]">
                  This cannot be undone. 18 dealers using this rule fall back to the standard freight schedule.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <DialogFooter className="px-8">
            <Button variant="outline" className={ACTION_BUTTON_CLASS} onClick={close}>
              Cancel
            </Button>
            <Button variant="destructive" className={ACTION_BUTTON_CLASS} onClick={close}>
              Delete
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogWithTrigger>
  ),
}

export const Form: Story = {
  args: { showCloseButton: true },
  render: (args) => (
    <DialogWithTrigger triggerLabel="Add store" args={args}>
      {(close) => (
        <>
          <DialogHeader className="px-8 py-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <DialogIcon tone="secondary" className="h-[18px] w-[18px] text-foreground [&>svg]:size-[18px]">
                  <Info weight="duotone" />
                </DialogIcon>
                <DialogTitle>Add store</DialogTitle>
              </div>
              <DialogDescription className="pl-[26px]">Add a store to the Southwest region’s replenishment plan.</DialogDescription>
            </div>
          </DialogHeader>
          <DialogBody className="px-8 py-6">
            <div className="grid gap-4">
              <Input id="store-name" label="Store name" placeholder="Store 44 · Phoenix" size="md" />
              <Input id="manager-email" label="Store manager email" type="email" placeholder="manager@floorandmore.com" size="md" />
              <Checkbox id="copy-plan" label="Copy the plan from Store 12 · Austin" labelWeight="regular" />
            </div>
          </DialogBody>
          <DialogFooter className="px-8">
            <Button variant="outline" className={ACTION_BUTTON_CLASS} onClick={close}>
              Cancel
            </Button>
            <Button className={ACTION_BUTTON_CLASS} onClick={close}>
              Add store
            </Button>
          </DialogFooter>
        </>
      )}
    </DialogWithTrigger>
  ),
}

export const Large: Story = {
  args: { size: 'lg', showCloseButton: true },
  render: (args) => (
    <DialogWithTrigger triggerLabel="File a claim" args={args}>
      {(close) => (
        <>
          <DialogHeader className="px-6 py-4">
            <DialogTitle>File a claim for SO-10421</DialogTitle>
            <DialogDescription>Floor &amp; More, Dalton · delivered 18 November</DialogDescription>
          </DialogHeader>
          <DialogBody className="px-6 py-6">
            <Select>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a claim type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="damage">Damaged in transit</SelectItem>
                <SelectItem value="missing">Missing cartons</SelectItem>
                <SelectItem value="warranty">Warranty</SelectItem>
              </SelectContent>
            </Select>
            <div className="mt-4">
              <Textarea label="Describe the issue" placeholder="3 of 40 cartons of oak plank arrived crushed." />
            </div>
          </DialogBody>
          <DialogFooter className="px-6">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Continue</Button>
          </DialogFooter>
        </>
      )}
    </DialogWithTrigger>
  ),
}

const STORE_LINES = ['Store 12 · Austin', 'Store 18 · Dallas', 'Store 31 · Denver', 'Store 40 · Boise']

function CompactHeaderExample(args: Partial<DialogProps>) {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const close = () => {
    setOpen(false)
    args.onClose?.()
  }
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open SKU-1042</Button>
      <Dialog
        {...args}
        open={open}
        onClose={close}
        title={`SKU-1042 · ${STORE_LINES[index]}`}
        subtitle="Oak plank 7” · natural"
        icon={<Calculator weight="duotone" />}
        headerLeading={
          <Button variant="outline" size="icon" aria-label="Back to store orders" onClick={close}>
            <ArrowLeft size={16} weight="bold" />
          </Button>
        }
        headerActions={
          <>
            <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Previous" disabled={index === 0} onClick={() => setIndex(index - 1)}>
              <CaretLeft size={16} weight="bold" />
            </Button>
            <span className="select-none px-0.5 text-[12px] leading-[18px] text-muted-foreground">
              {index + 1} of {STORE_LINES.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              aria-label="Next"
              disabled={index === STORE_LINES.length - 1}
              onClick={() => setIndex(index + 1)}
            >
              <CaretRight size={16} weight="bold" />
            </Button>
          </>
        }
        footer={
          <>
            <span className="text-[13px] text-[var(--text-secondary)]">Suggested order: 24 cartons</span>
            <Button onClick={close}>Save</Button>
          </>
        }
      >
        <p className="text-sm text-[var(--text-secondary)]">
          On hand 112 cartons, 38 sold in the last four weeks. The next delivery lands on 4 December.
        </p>
      </Dialog>
    </>
  )
}

/** The convenience API: `title`, `subtitle`, `icon`, `headerLeading`, `headerActions` and `footer` props. */
export const CompactHeader: Story = {
  args: {
    maxWidth: 758,
    backdrop: 'light',
    headerVariant: 'compact',
    closeButtonPlacement: 'header',
    showCloseButton: true,
    footerVariant: 'compact',
    footerAlign: 'between',
  },
  render: (args) => <CompactHeaderExample {...args} />,
}

/** The window look: no border, the `--shadow-modal` elevation, a fade-up entry, 16/24px from the viewport's edges. */
const WINDOW_DIALOG_PROPS = {
  withinPortal: true,
  zIndex: 100,
  backdrop: 'light',
  headerVariant: 'compact',
  closeButtonPlacement: 'header',
  showCloseButton: true,
  closeLabel: 'Close',
  bodyPadding: false,
  footerVariant: 'compact',
  footerAlign: 'between',
  hasBorder: false,
  shadow: 'modal',
  animation: 'fade-up',
  maxHeight: 'calc(100vh - 48px)',
  viewportMargin: { x: 16, y: 24 },
  keepInitialFocus: true,
} satisfies Partial<DialogProps>

const CHANGE_LOG = [
  { when: '24 Nov', who: 'Dana Lee', what: 'Raised the Store 12 safety stock from 2 to 3 weeks' },
  { when: '21 Nov', who: 'Priya Shah', what: 'Approved the hardwood rebate rule for Southeast dealers' },
  { when: '18 Nov', who: 'Marcus Webb', what: 'Moved Store 31 · Denver to the Mountain region' },
]

function WindowExample(args: Partial<DialogProps>) {
  const [open, setOpen] = React.useState(false)
  const close = () => {
    setOpen(false)
    args.onClose?.()
  }
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open change log</Button>
      <Dialog
        {...args}
        open={open}
        onClose={close}
        title="Change log"
        ariaLabel="Change log"
        subtitle="Every change, who proposed it, who decided, and why"
        icon={<ClockCounterClockwise weight="duotone" />}
        footer={
          <>
            <span className="text-[13px] text-[var(--text-secondary)]">Newest first.</span>
            <Button onClick={close}>Done</Button>
          </>
        }
      >
        <ul className="m-0 flex list-none flex-col gap-3 px-6 py-5 text-sm">
          {CHANGE_LOG.map((entry) => (
            <li key={entry.when} className="flex gap-4">
              <span className="w-14 shrink-0 text-[var(--text-secondary)]">{entry.when}</span>
              <span className="w-28 shrink-0 font-medium">{entry.who}</span>
              <span>{entry.what}</span>
            </li>
          ))}
        </ul>
      </Dialog>
    </>
  )
}

/** The dialog-window pattern (docs: Dialog window). */
export const Window: Story = {
  args: { ...WINDOW_DIALOG_PROPS, maxWidth: 1171 },
  render: (args) => <WindowExample {...args} />,
}

const STORES = ['Store 12 · Austin', 'Store 18 · Dallas', 'Store 31 · Denver']

function WindowOverWindowExample(args: Partial<DialogProps>) {
  const [isStoreOpen, setIsStoreOpen] = React.useState(false)
  const [isLineOpen, setIsLineOpen] = React.useState(false)
  const [storeIndex, setStoreIndex] = React.useState(0)
  const [note, setNote] = React.useState('')
  const store = STORES[storeIndex]
  return (
    <>
      <Button variant="outline" onClick={() => setIsStoreOpen(true)}>
        Open a window over a window
      </Button>
      <Dialog
        {...args}
        open={isStoreOpen}
        isHidden={isLineOpen}
        onClose={() => {
          setIsStoreOpen(false)
          args.onClose?.()
        }}
        title={store}
        ariaLabel={store}
        icon={<Storefront weight="duotone" />}
        maxWidth={758}
        headerActions={
          <>
            <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Previous" disabled={storeIndex === 0} onClick={() => setStoreIndex(storeIndex - 1)}>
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
              onClick={() => setStoreIndex(storeIndex + 1)}
            >
              <CaretRight size={16} weight="bold" />
            </Button>
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
          </>
        }
      >
        <div className="flex flex-col gap-3 px-6 py-5 text-sm text-[var(--text-secondary)]">
          <p>Type a note, open a line over this window, then close the line: the note is still here.</p>
          <Input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Note for the planner" />
          <Button variant="outline" className="self-start" onClick={() => setIsLineOpen(true)}>
            Open SKU-1042
          </Button>
        </div>
      </Dialog>
      <Dialog
        {...args}
        open={isLineOpen}
        onClose={() => setIsLineOpen(false)}
        title={`SKU-1042 · ${store}`}
        ariaLabel={`SKU-1042 · ${store}`}
        maxWidth={520}
        headerLeading={
          <Button variant="outline" size="icon" className="shrink-0" aria-label={`Back to ${store}`} onClick={() => setIsLineOpen(false)}>
            <ArrowLeft size={16} weight="bold" />
          </Button>
        }
      >
        <div className="px-6 py-5 text-sm text-[var(--text-secondary)]">
          The store’s window is hidden underneath (isHidden), not closed. Escape or Back returns to it as it was.
        </div>
      </Dialog>
    </>
  )
}

/** A window opened over another hides it (`isHidden`) and brings it back as it was. */
export const WindowOverWindow: Story = {
  args: WINDOW_DIALOG_PROPS,
  render: (args) => <WindowOverWindowExample {...args} />,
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

type RecordState = 'default' | 'loading' | 'empty' | 'error' | 'long'

/** A record window opened from a list: pills and facts by the title, the pager, a pinned tab bar and a footer note. */
function RecordWindowExample({
  state = 'default',
  startIndex = 0,
  recordCount = RECORDS.length,
  ...args
}: Partial<DialogProps> & { state?: RecordState; startIndex?: number; recordCount?: number }) {
  const [open, setOpen] = React.useState(false)
  const [index, setIndex] = React.useState(startIndex)
  const [tab, setTab] = React.useState('lines')
  const record = RECORDS[index % RECORDS.length]
  const isLong = state === 'long'
  const title = isLong ? `${record.id} · Globex replenishment for the north-east distribution centres` : record.id
  const close = () => {
    setOpen(false)
    args.onClose?.()
  }
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open {record.id}</Button>
      <Dialog
        {...args}
        open={open}
        onClose={close}
        title={title}
        ariaLabel={title}
        pills={
          state === 'error' ? (
            <Pill variant="danger" size="sm">Price mismatch</Pill>
          ) : isLong ? (
            <>
              <Pill variant="danger" size="sm">Short</Pill>
              <Pill variant="warning" size="sm">Late</Pill>
              <Pill variant="neutral" size="sm">Split delivery</Pill>
            </>
          ) : (
            <Pill variant={record.isShort ? 'danger' : 'neutral'} size="sm">{record.status}</Pill>
          )
        }
        meta={
          state === 'loading' ? (
            <Skeleton width={180} height={12} className="mb-0" />
          ) : (
            <>
              <span>{record.supplier}</span>
              <span>{record.units}</span>
              <span>{record.due}</span>
              {isLong && <span>Dock 4 · Carrier booked · Two pallets on hold at the cross-dock</span>}
            </>
          )
        }
        pager={{
          index,
          count: recordCount,
          onPrevious: () => setIndex(index - 1),
          onNext: () => setIndex(index + 1),
        }}
        pinnedTop={
          <div className="border-b border-border px-6">
            <Tabs tabs={RECORD_TABS} activeTab={tab} onChange={setTab} className="[&_[role=tablist]]:border-b-0" />
          </div>
        }
        scrollKey={`${index}:${tab}`}
        footerNote={
          isLong
            ? 'Received today from the supplier portal; the second delivery note is still to come and the carrier has not confirmed the slot'
            : 'Received today'
        }
        footer={
          <>
            <Button variant="outline" onClick={close}>Hold</Button>
            <Button onClick={close} disabled={state === 'loading' || state === 'error'}>Approve</Button>
          </>
        }
      >
        {state === 'loading' ? (
          <SkeletonGroup label="Loading the order…" className="flex flex-col gap-3 px-6 py-5">
            <Skeleton count={6} />
          </SkeletonGroup>
        ) : state === 'empty' ? (
          <EmptyState title="No lines yet" description="Lines show once the supplier confirms." />
        ) : state === 'error' ? (
          <div className="flex flex-col gap-2 px-6 py-5 text-sm">
            <p className="font-medium text-foreground">The invoice price is 4% over the order.</p>
            <p className="text-muted-foreground">Hold it, or approve once the supplier sends a new price.</p>
          </div>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 px-6 py-5 text-sm text-muted-foreground">
            {Array.from({ length: isLong ? 30 : 12 }, (_, line) => (
              <li key={line}>Line {line + 1} · 40 units</li>
            ))}
          </ul>
        )}
      </Dialog>
    </>
  )
}

const RECORD_WINDOW_PROPS = { ...WINDOW_DIALOG_PROPS, maxWidth: 758 } satisfies Partial<DialogProps>

/** Record window: `pills`, `meta`, `pager` ("1 of 3"), `pinnedTop` (a tab bar), `footerNote` and `scrollKey`. */
export const RecordWindow: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => <RecordWindowExample {...args} />,
}

/** While the record loads: placeholders in the meta row and the body; Approve is off. */
export const RecordWindowLoading: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => <RecordWindowExample {...args} state="loading" />,
}

/** A record with nothing to list yet. */
export const RecordWindowEmpty: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => <RecordWindowExample {...args} state="empty" />,
}

/** A record with a problem: a red pill says what is wrong. */
export const RecordWindowError: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => <RecordWindowExample {...args} state="error" />,
}

/** On the last record the Next arrow is off but keeps focus; a list of one hides the pager. */
export const RecordWindowAtLastRecord: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => (
    <div className="flex gap-3">
      <RecordWindowExample {...args} startIndex={RECORDS.length - 1} />
      <RecordWindowExample {...args} recordCount={1} />
    </div>
  ),
}

/** A long title, three pills, a long meta row and a long footer note wrap instead of overflowing. */
export const RecordWindowLongText: Story = {
  args: RECORD_WINDOW_PROPS,
  render: (args) => <RecordWindowExample {...args} state="long" />,
}
