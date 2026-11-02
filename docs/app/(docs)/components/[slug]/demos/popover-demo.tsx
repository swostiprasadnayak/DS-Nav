'use client'

import * as React from 'react'
import { Button, Input, Popover } from '@navanta-ai/design-system'
import { SignOut, UserCircle } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

/** Where the pinned demo panel sits: beside a 48px side rail, clear of the window's bottom edge. */
const RAIL_MENU_VIEWPORT_POSITION = { left: 56, bottom: 12 }
const RAIL_MENU_WIDTH = 268
const RAIL_MENU_RADIUS = 12

const PINNED_POPOVER_CODE = `import { Popover } from '@navanta-ai/design-system'

// Opened by an element the popover does not render (e.g. the SideNav user block).
const userBlockRef = useRef<HTMLButtonElement>(null)
const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

<button ref={userBlockRef} onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}>Dana Lee</button>

<Popover
  open={isProfileMenuOpen}
  onOpenChange={setIsProfileMenuOpen}
  anchorRef={userBlockRef}
  viewportPosition={{ left: 56, bottom: 12 }}
  width={268}
  radius={12}
  shadow="dropdown"
  panelClassName="z-[60]"
  label="Profile"
>
  <div role="menu">…</div>
</Popover>`

/** The details panel opens this far right of its button, at the button's top. */
const DETAILS_PANEL_GAP = 12
const DETAILS_PANEL_WIDTH = 300

const DETAILS_POPOVER_CODE = `import { Popover } from '@navanta-ai/design-system'

// A details panel beside its button: portalled out of any scrolling list, held 8px
// inside the window, rising as it fades in, closing when the page scrolls.
const detailsButtonRef = useRef<HTMLButtonElement>(null)
const [position, setPosition] = useState<{ left: number; top: number } | null>(null)

<button
  ref={detailsButtonRef}
  aria-expanded={position !== null}
  onClick={(event) => {
    const box = event.currentTarget.getBoundingClientRect()
    setPosition(position ? null : { left: box.right + 12, top: box.top })
  }}
>
  Details
</button>
<Popover
  open={position !== null}
  onOpenChange={(isOpen) => !isOpen && setPosition(null)}
  anchorRef={detailsButtonRef}
  viewportPosition={position ?? undefined}
  viewportPadding={8}
  width={300}
  padding={12}
  zIndex={80}
  withinPortal
  shouldCloseOnScroll
  enterAnimation="fade-up"
  initialFocus="panel"
  label="Details of FS5380"
>
  …
</Popover>`

const DETAILS_ROWS: [string, string][] = [
  ['Category', 'Watches'],
  ['Collection', 'Grant Chronograph'],
  ['Unit price', '$149.00'],
  ['On hand', '1,204'],
]

function DetailsPopoverExample() {
  const detailsButtonRef = React.useRef<HTMLButtonElement>(null)
  const [position, setPosition] = React.useState<{ left: number; top: number } | null>(null)

  return (
    <div className="flex items-start gap-6">
      <Popover
        label="Default panel"
        trigger={({ triggerProps }) => (
          <Button variant="outline" {...triggerProps}>
            Default · 8px padding
          </Button>
        )}
      >
        <p className="m-0 text-sm text-muted-foreground">8px padding, z-index 50, beside its trigger.</p>
      </Popover>
      <Button
        ref={detailsButtonRef}
        variant="outline"
        aria-haspopup="dialog"
        aria-expanded={position !== null}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          setPosition(position ? null : { left: box.right + DETAILS_PANEL_GAP, top: box.top })
        }}
      >
        Details · 12px, portalled, fade-up
      </Button>
      <Popover
        open={position !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setPosition(null)
        }}
        anchorRef={detailsButtonRef}
        viewportPosition={position ?? undefined}
        viewportPadding={8}
        width={DETAILS_PANEL_WIDTH}
        padding={12}
        zIndex={80}
        withinPortal
        shouldCloseOnScroll
        enterAnimation="fade-up"
        initialFocus="panel"
        label="Details of FS5380"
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
    </div>
  )
}

const EDITOR_POPOVER_CODE = `import { Popover } from '@navanta-ai/design-system'

<Popover
  open={isOpen}
  onOpenChange={setIsOpen}
  anchorRef={figureRef}
  viewportPosition={position}
  withinPortal
  width={280}
  padding={0}
  shadow="dropdown"
  borderColor="var(--border)"
  initialFocus="none"
  dismissExemptSelector='[role="listbox"]'
  label="Trend"
>
  <Input autoFocus defaultValue="1.07" aria-label="Trend" />
</Popover>`

/** A field that focuses itself keeps focus (initialFocus "none"), a lighter border, and presses anywhere but a listbox close it. */
function EditorPopoverExample() {
  const figureRef = React.useRef<HTMLButtonElement>(null)
  const [position, setPosition] = React.useState<{ left: number; top: number } | null>(null)
  return (
    <div className="flex gap-6">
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
        Edit ×1.07 · no initial focus move, light border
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
    </div>
  )
}

function PinnedProfileMenuExample() {
  const userBlockRef = React.useRef<HTMLButtonElement>(null)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = React.useState(false)

  return (
    <>
      <Button
        ref={userBlockRef}
        variant="outline"
        iconLeft={<UserCircle />}
        aria-haspopup="dialog"
        aria-expanded={isProfileMenuOpen}
        onClick={() => setIsProfileMenuOpen((isOpen) => !isOpen)}
      >
        Dana Lee
      </Button>
      <Popover
        open={isProfileMenuOpen}
        onOpenChange={setIsProfileMenuOpen}
        anchorRef={userBlockRef}
        viewportPosition={RAIL_MENU_VIEWPORT_POSITION}
        width={RAIL_MENU_WIDTH}
        radius={RAIL_MENU_RADIUS}
        shadow="dropdown"
        panelClassName="z-[60]"
        label="Profile"
      >
        {({ close }) => (
          <div role="menu" className="flex flex-col">
            <div className="flex flex-col px-2 py-1.5">
              <span className="text-sm font-medium text-foreground">Dana Lee</span>
              <span className="text-xs text-muted-foreground">Demand planner</span>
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

export function PopoverDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="space-y-12">
      <ComponentPreview
        meta={meta}
        defaultChildren=""
        codeTemplate={(props) => `import { Button, Input, Popover } from '@navanta-ai/design-system'

<Popover
  align="${(props.align as string) || 'end'}"
  label="Filters"
  trigger={({ triggerProps }) => <Button variant="outline" {...triggerProps}>Filters</Button>}
>
  {({ close }) => <Button onClick={close}>Apply</Button>}
</Popover>`}
        renderPreview={(props) => (
          <Popover
            align={(props.align as 'start' | 'end') || 'end'}
            label="Filters"
            trigger={({ triggerProps }) => (
              <Button variant="outline" {...triggerProps}>
                Filters
              </Button>
            )}
          >
            {({ close }) => (
              <div className="flex flex-col gap-2 p-1">
                <p className="text-sm text-muted-foreground">Panel content. Escape or an outside click closes it.</p>
                <Button size="sm" onClick={close}>
                  Apply
                </Button>
              </div>
            )}
          </Popover>
        )}
      />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Controlled · pinned to the viewport · panel sizing
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => PINNED_POPOVER_CODE}
          renderPreview={() => <PinnedProfileMenuExample />}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Padding · z-index · portal · held inside the window · fade-up · close on scroll
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => DETAILS_POPOVER_CODE}
          renderPreview={() => <DetailsPopoverExample />}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          initialFocus none · borderColor · dismissExemptSelector
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => EDITOR_POPOVER_CODE}
          renderPreview={() => <EditorPopoverExample />}
        />
      </div>
    </div>
  )
}
