import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, Checkbox, Input, Popover } from '@navanta-ai/design-system'
import { SignOut, UserCircle } from '@phosphor-icons/react'

const meta = {
  title: 'Components/Popover',
  component: Popover,
  args: {
    label: 'Filters',
    align: 'end',
    shadow: 'menu',
    enterAnimation: 'none',
    initialFocus: 'first-focusable',
    onOpenChange: fn(),
    trigger: ({ triggerProps }) => (
      <Button variant="outline" {...triggerProps}>
        Filters
      </Button>
    ),
    children: ({ close }) => (
      <div className="flex flex-col gap-3 p-1">
        <span className="text-sm font-medium text-foreground">Order status</span>
        <Checkbox id="status-open" label="Open" labelWeight="regular" defaultChecked />
        <Checkbox id="status-hold" label="On hold" labelWeight="regular" />
        <Checkbox id="status-shipped" label="Shipped" labelWeight="regular" />
        <Button size="sm" onClick={close}>
          Apply
        </Button>
      </div>
    ),
  },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'end'] },
    shadow: { control: 'inline-radio', options: ['menu', 'dropdown'] },
    enterAnimation: { control: 'inline-radio', options: ['none', 'fade-up'] },
    initialFocus: { control: 'inline-radio', options: ['first-focusable', 'panel', 'none'] },
    trigger: { control: false },
    children: { control: false },
  },
  decorators: [(Story) => <div className="flex justify-center" style={{ minHeight: 260 }}><Story /></div>],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const AlignStart: Story = { args: { align: 'start' } }
export const DropdownShadowFadeUp: Story = { args: { shadow: 'dropdown', enterAnimation: 'fade-up', padding: 12, radius: 12 } }

function ProfileMenuExample() {
  const userBlockRef = React.useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  return (
    <>
      <Button
        ref={userBlockRef}
        variant="outline"
        iconLeft={<UserCircle />}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        Dana Lee
      </Button>
      <Popover
        open={isOpen}
        onOpenChange={setIsOpen}
        anchorRef={userBlockRef}
        viewportPosition={{ left: 56, bottom: 12 }}
        width={268}
        radius={12}
        shadow="dropdown"
        label="Profile"
      >
        {({ close }) => (
          <div role="menu" className="flex flex-col">
            <div className="flex flex-col px-2 py-1.5">
              <span className="text-sm font-medium text-foreground">Dana Lee</span>
              <span className="text-xs text-muted-foreground">Store planner</span>
            </div>
            <div className="my-1.5 h-px bg-border" />
            <button
              type="button"
              role="menuitem"
              onClick={close}
              className="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-sm font-medium text-foreground hover:bg-[var(--sidebar-hover-bg)]"
            >
              <SignOut size={16} weight="bold" className="text-muted-foreground" aria-hidden="true" />
              Sign out
            </button>
          </div>
        )}
      </Popover>
    </>
  )
}

/** Controlled, opened from a button elsewhere (`anchorRef`) and pinned to the viewport beside a side rail. */
export const PinnedToViewport: Story = { render: () => <ProfileMenuExample /> }

const DETAILS_ROWS: [string, string][] = [
  ['Category', 'Hardwood'],
  ['Collection', 'Oak plank 7”'],
  ['Unit price', '$4.89 / sq ft'],
  ['On hand', '1,204 cartons'],
]

function DetailsExample() {
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const [position, setPosition] = React.useState<{ left: number; top: number } | null>(null)
  return (
    <>
      <Button
        ref={buttonRef}
        variant="outline"
        aria-haspopup="dialog"
        aria-expanded={position !== null}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          setPosition(position ? null : { left: box.right + 8, top: box.top })
        }}
      >
        SKU-1042 details
      </Button>
      <Popover
        open={position !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setPosition(null)
        }}
        anchorRef={buttonRef}
        viewportPosition={position ?? undefined}
        viewportPadding={8}
        width={300}
        padding={12}
        zIndex={80}
        withinPortal
        shouldCloseOnScroll
        enterAnimation="fade-up"
        initialFocus="panel"
        label="Details of SKU-1042"
      >
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs tabular-nums">
          {DETAILS_ROWS.map(([term, detail]) => (
            <React.Fragment key={term}>
              <dt className="text-[var(--text-secondary)]">{term}</dt>
              <dd className="m-0 font-medium text-[var(--text-primary)]">{detail}</dd>
            </React.Fragment>
          ))}
        </dl>
      </Popover>
    </>
  )
}

/** Portalled, held inside the window, fade-up entry, closes on scroll. */
export const PortalledDetails: Story = { render: () => <DetailsExample /> }

function EditorExample() {
  const figureRef = React.useRef<HTMLButtonElement>(null)
  const [position, setPosition] = React.useState<{ left: number; top: number } | null>(null)
  return (
    <>
      <Button
        ref={figureRef}
        variant="outline"
        aria-haspopup="dialog"
        aria-expanded={position !== null}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          setPosition(position ? null : { left: box.left, top: box.bottom + 6 })
        }}
      >
        Trend ×1.07
      </Button>
      <Popover
        open={position !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setPosition(null)
        }}
        anchorRef={figureRef}
        viewportPosition={position ?? undefined}
        withinPortal
        width={280}
        padding={12}
        shadow="dropdown"
        borderColor="var(--border)"
        initialFocus="none"
        dismissExemptSelector='[role="listbox"]'
        label="Trend"
      >
        <Input autoFocus defaultValue="1.07" aria-label="Trend" />
      </Popover>
    </>
  )
}

/** An inline editor: the field focuses itself (`initialFocus="none"`), with a lighter border. */
export const InlineEditor: Story = { render: () => <EditorExample /> }
