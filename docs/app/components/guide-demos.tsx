'use client'

import React from 'react'
import { Avatar, BulkActionBar, Button, Chip, StatusStepper, NumberStepper, PickSelect, Pill, SegmentedControl, SideNav, Switch, Textarea, TextLinkButton, ToneIconTile } from '@navanta-ai/design-system'
import { CheckCircle, Cursor, Package, SquaresFour, Storefront, UserCircle, WarningCircle } from '@phosphor-icons/react'
import type { AnatomyMarker } from './anatomy-diagram'

// Live Do / Don't pairs for each component's Guidelines tab, in the same order as its guide's doDont.
import type { Pair } from './demos/types'
import { DEMO_FILES } from './demos'
import { tableShellPreview } from './demos/data-table'

const Person = ({ name, role, initials }: { name: string; role: string; initials: string }) => (
  <div className="flex items-center gap-3">
    <Avatar size="sm" initials={initials} />
    <div className="leading-tight">
      <div className="text-[14px] font-medium text-[var(--text-primary)]">{name}</div>
      <div className="text-[12px] text-[var(--text-secondary)]">{role}</div>
    </div>
  </div>
)

export const GUIDE_DEMOS: Record<string, Pair[]> = {
  avatar: [
    {
      do: <Person name="Maria Lopez" role="Buyer" initials="ML" />,
      dont: <Avatar size="sm" initials="ML" />,
    },
    {
      do: (
        <div className="flex items-center gap-2">
          <Avatar size="sm" initials="ML" />
          <Avatar size="sm" initials="JR" />
          <Avatar size="sm" initials="AK" />
        </div>
      ),
      dont: (
        <div className="flex items-center gap-2">
          <Avatar size="xs" initials="ML" />
          <Avatar size="lg" initials="JR" />
          <Avatar size="sm" initials="AK" />
        </div>
      ),
    },
    {
      do: <Avatar size="md" initials="HD" tone={{ background: '#DBEAFE', foreground: '#1E40AF' }} />,
      dont: <Avatar size="md" initials="HD" tone={{ background: '#1E3A8A', foreground: '#3B5BA9' }} />,
    },
  ],
}

/** Small live previews for the Related cards, keyed by slug. Shared by every component's guide. */
export const RELATED_PREVIEWS: Record<string, React.ReactNode> = {
  'table-shell': tableShellPreview,
  chip: <div className="flex gap-2"><Chip selected>Late</Chip><Chip>On time</Chip></div>,
  'status-stepper': (
    <div className="w-[200px] origin-center scale-[0.7]">
      <StatusStepper totalItems={3} steps={[{ label: 'Sent', status: 'completed' }, { label: 'Review', status: 'active' }, { label: 'Paid', status: 'pending' }]} />
    </div>
  ),
  switch: <Switch checked onCheckedChange={() => {}} aria-label="Email alerts" />,
  'pick-select': (
    <PickSelect label="Status" everyOptionLabel="All statuses" severalPickedLabel={(n) => `${n} statuses`} options={[{ value: 'late', label: 'Late' }, { value: 'ok', label: 'On time' }]} picked={['late']} onPickedChange={() => {}} />
  ),
  textarea: <div className="w-[170px]"><Textarea rows={2} placeholder="Add a note for the next shift" tabIndex={-1} /></div>,
  'number-stepper': <NumberStepper label="Units" value="24" onChange={() => {}} step={1} minimum={0} maximum={99} />,
  'text-link-button': <TextLinkButton>PO-10482</TextLinkButton>,
  'segmented-control': (
    <SegmentedControl aria-label="View" size="sm" value="list" onValueChange={() => {}} options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]} />
  ),
  'bulk-action-bar': (
    <div className="w-max origin-center scale-[0.8] whitespace-nowrap">
      <BulkActionBar selectedLabel="3 selected" onClear={() => {}}><Button size="sm">Approve</Button></BulkActionBar>
    </div>
  ),
  'tone-icon': (
    <div className="flex items-center gap-3">
      <ToneIconTile icon={UserCircle} tone="blue" />
      <ToneIconTile icon={Storefront} tone="iris" />
      <ToneIconTile icon={Package} tone="amber" />
    </div>
  ),
  pill: (
    <div className="flex items-center gap-2">
      <Pill variant="danger" icon={<WarningCircle weight="duotone" />}>Late</Pill>
      <Pill variant="success" icon={<CheckCircle weight="duotone" />}>On time</Pill>
    </div>
  ),
  'side-nav': (
    // The rail only (the expanded panel hidden), cropped to its bottom, where the signed-in user sits.
    <div className="relative h-[72px] w-[96px] overflow-hidden [&_[data-side-nav=panel]]:hidden" aria-hidden inert>
      <div className="absolute bottom-0 left-1/2 h-[260px] -translate-x-1/2">
        <SideNav
          sections={[{ items: [{ key: 'home', label: 'Home', icon: SquaresFour }, { key: 'orders', label: 'Orders', icon: Package }] }]}
          activeKey="home"
          overlayIn="container"
          user={{ name: 'Maria Lopez', description: 'Buyer', initials: 'ML' }}
        />
      </div>
    </div>
  ),
  button: (
    <div className="flex items-center gap-2">
      <Button>Approve</Button>
      <Button variant="outline">Cancel</Button>
    </div>
  ),
  avatar: (
    <div className="flex items-center gap-2">
      <Avatar size="sm" initials="ML" />
      <Avatar size="sm" initials="HD" tone={{ background: '#DBEAFE', foreground: '#1E40AF' }} />
    </div>
  ),
}

const Caption = ({ children }: { children: React.ReactNode }) => <div className="mt-2 text-center text-[11px] text-[var(--text-secondary)]">{children}</div>

/** Live Do / Don't visuals for each component's Accessibility tab, in the same order as its doDont. */
export const A11Y_DEMOS: Record<string, Pair[]> = {
  avatar: [
    {
      do: (
        <div className="flex items-center gap-3">
          <Avatar size="md" initials="ML" status="online" />
          <div className="leading-tight">
            <div className="text-[14px] font-medium text-[var(--text-primary)]">Maria Lopez</div>
            <div className="text-[12px] text-[var(--text-secondary)]">Online</div>
          </div>
        </div>
      ),
      dont: <Avatar size="md" initials="ML" status="online" />,
    },
    {
      do: <div><Avatar size="md" initials="HD" tone={{ background: '#DBEAFE', foreground: '#1E40AF' }} /><Caption>7.1 : 1</Caption></div>,
      dont: <div><Avatar size="md" initials="HD" tone={{ background: '#1E3A8A', foreground: '#3B5BA9' }} /><Caption>1.6 : 1</Caption></div>,
    },
    {
      do: (
        <div>
          <span className="inline-flex rounded-full ring-2 ring-ring ring-offset-2 ring-offset-background"><Avatar size="md" initials="ML" /></span>
          <Caption>Focused</Caption>
        </div>
      ),
      dont: <div><span className="inline-flex rounded-full"><Avatar size="md" initials="ML" /></span><Caption>Focused</Caption></div>,
    },
    {
      do: <Person name="Maria Lopez" role="Buyer" initials="ML" />,
      dont: (
        <div className="relative flex flex-col items-center">
          <span className="mb-1.5 rounded-md bg-[#161616] px-2 py-1 text-[11px] text-white">Maria Lopez</span>
          <span className="relative"><Avatar size="md" initials="ML" /><Cursor size={16} weight="fill" className="absolute -bottom-2 -right-2 text-[#161616]" /></span>
        </div>
      ),
    },
  ],
}

/** Live anatomy diagrams for each component's Anatomy tab, in the same order as its diagrams. */
export const ANATOMY_DEMOS: Record<string, { markers: AnatomyMarker[]; view: React.ReactNode; height?: number }[]> = {
  avatar: [
    {
      markers: [
        { target: '[data-anatomy] > span > span:first-child', side: 'left' },
        { target: '[data-anatomy] > span > span:first-child > *', side: 'top' },
        { target: '[data-anatomy] > span > span:nth-child(2)', side: 'right' },
      ],
      view: (
        <div data-anatomy className="scale-[2]">
          <Avatar size="xl" initials="ML" status="online" />
        </div>
      ),
    },
    {
      markers: [
        { target: '[data-anatomy] > div > span:nth-child(2)', side: 'top' },
        { target: '[data-anatomy] > div > span:last-child', side: 'left' },
      ],
      view: (
        <div data-anatomy className="scale-150">
          <Avatar.Group max={3} size="md">
            <Avatar initials="ML" />
            <Avatar initials="JR" />
            <Avatar initials="AK" />
            <Avatar initials="TS" />
            <Avatar initials="PW" />
          </Avatar.Group>
        </div>
      ),
    },
  ],
}

// Merge the per-component demo files (app/components/demos/) into the maps above.
for (const [slug, d] of Object.entries(DEMO_FILES)) {
  if (d.guide) GUIDE_DEMOS[slug] = d.guide
  if (d.a11y) A11Y_DEMOS[slug] = d.a11y
  if (d.anatomy) ANATOMY_DEMOS[slug] = d.anatomy
  if (d.preview) RELATED_PREVIEWS[slug] = d.preview
}
