import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Pill,
  RecordPage,
  SpecList,
  StatusStepper,
  StepDots,
  type RecordPageProps,
  type StatusStepperStep,
} from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'

const STEP_NAMES = ['Ordered', 'Confirmed', 'Shipped', 'Received']

const steps = (reached: number, isStuck: boolean): StatusStepperStep[] =>
  STEP_NAMES.map((label, step) => ({
    label,
    status: step < reached ? 'completed' : step === reached ? (isStuck ? 'error' : 'active') : 'pending',
  }))

const Lines = ({ count = 2 }: { count?: number }) => (
  <Card padding="compact" shadow="none">
    <CardHeader>
      <CardTitle>Lines</CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
      {Array.from({ length: count }, (_, line) => (
        <span key={line}>Oak plank, line {line + 1} · 40 units</span>
      ))}
    </CardContent>
  </Card>
)

const Facts = () => (
  <Card padding={16} shadow="none" className="gap-3">
    <span className="text-[14px] font-semibold">Order</span>
    <SpecList
      rows={[
        ['Supplier', 'Globex'],
        ['Units', '1,240'],
        ['Ship from', 'Dalton, GA'],
        ['Buyer', 'You'],
      ]}
    />
  </Card>
)

/** The pager is controlled; keep the index in local state so the arrows can be clicked. */
function StatefulRecordPage({ pager, ...props }: RecordPageProps) {
  const [index, setIndex] = useState(pager?.index ?? 0)
  useEffect(() => setIndex(pager?.index ?? 0), [pager?.index])
  return (
    <RecordPage
      {...props}
      pager={
        pager && {
          ...pager,
          index,
          onPrevious: () => {
            setIndex(index - 1)
            pager.onPrevious?.()
          },
          onNext: () => {
            setIndex(index + 1)
            pager.onNext?.()
          },
        }
      }
    />
  )
}

const meta = {
  title: 'Components/RecordPage',
  component: RecordPage,
  args: {
    back: { label: 'Orders', onClick: fn() },
    pager: { index: 2, count: 7, onPrevious: fn(), onNext: fn() },
    recordId: 'PO 4502',
    title: 'Globex',
    meta: (
      <>
        <span>1,240 units</span>
        <span>· Due 12 Mar</span>
      </>
    ),
    pills: <Pill variant="neutral" size="sm">On time</Pill>,
    progress: <StepDots count={4} reached={1} label="Confirmed, step 2 of 4" />,
    aside: <Facts />,
    asideLabel: 'Details',
    asideWidth: 'narrow',
    stickyTop: 24,
    isLoading: false,
    children: (
      <>
        <StatusStepper title="Order status" icon={Package} steps={steps(1, false)} totalItems={3} />
        <Lines />
      </>
    ),
  },
  argTypes: {
    asideWidth: { control: 'inline-radio', options: ['narrow', 'wide'] },
    back: { control: false },
    pager: { control: false },
    meta: { control: false },
    pills: { control: false },
    progress: { control: false },
    aside: { control: false },
    children: { control: false },
  },
  parameters: { layout: 'padded' },
  render: (args) => <StatefulRecordPage {...args} />,
} satisfies Meta<typeof RecordPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** While the record loads: placeholders in the header; the page reports itself busy. */
export const Loading: Story = { args: { isLoading: true, children: <Lines count={0} /> } }

/** A record with nothing in it yet. */
export const Empty: Story = {
  args: {
    progress: undefined,
    children: (
      <Card padding="compact" shadow="none">
        <EmptyState title="No lines yet" description="Lines show once the supplier confirms." />
      </Card>
    ),
  },
}

/** A record that needs action: a red pill and the stepper stops in red. Never purple for status. */
export const NeedsAction: Story = {
  args: {
    pills: <Pill variant="danger" size="sm">Short</Pill>,
    children: (
      <>
        <StatusStepper title="Order status" icon={Package} steps={steps(1, true)} totalItems={3} />
        <Lines />
      </>
    ),
  },
}

/** On the last record the Next arrow is off but keeps focus. */
export const AtLastRecord: Story = { args: { pager: { index: 6, count: 7, onPrevious: fn(), onNext: fn() } } }

/** A record on its own (no list): no pager. */
export const WithoutPager: Story = { args: { pager: undefined } }

/** A long name, several pills and a long facts line wrap; the side column keeps its width. */
export const LongText: Story = {
  args: {
    title: 'Globex replenishment for the north-east distribution centres, second wave',
    meta: (
      <>
        <span>1,240 units</span>
        <span>· Due 12 Mar</span>
        <span>· Dock 4</span>
        <span>· Two pallets on hold at the cross-dock</span>
      </>
    ),
    pills: (
      <>
        <Pill variant="danger" size="sm">Short</Pill>
        <Pill variant="warning" size="sm">Late</Pill>
      </>
    ),
    children: (
      <>
        <StatusStepper title="Order status" icon={Package} steps={steps(2, false)} totalItems={3} />
        <Lines count={40} />
      </>
    ),
  },
}

/** 7 / 5: room for a document or a long panel beside the record. */
export const WideSide: Story = { args: { asideWidth: 'wide' } }

/** Fills the window under a 32px frame; each column scrolls on its own. */
export const FillsTheWindow: Story = {
  args: {
    fillHeightOffset: 32,
    children: (
      <>
        <StatusStepper title="Order status" icon={Package} steps={steps(1, false)} totalItems={3} />
        <Lines count={40} />
      </>
    ),
  },
}
