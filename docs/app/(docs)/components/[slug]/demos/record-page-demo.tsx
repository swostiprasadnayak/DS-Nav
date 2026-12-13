'use client'

import * as React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Pill,
  RecordPage,
  SpecList,
  StatusStepper,
  StepDots,
  type RecordPageProps,
  type StatusStepperStep,
} from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const ORDERS = [
  { id: 'PO 4502', supplier: 'Globex', units: '1,240 units', due: 'Due 12 Mar', isShort: true, reached: 1 },
  { id: 'PO 4503', supplier: 'Initech', units: '320 units', due: 'Due 14 Mar', isShort: false, reached: 2 },
  { id: 'PO 4507', supplier: 'Umbrella', units: '86 units', due: 'Due 15 Mar', isShort: true, reached: 0 },
]
const STEP_NAMES = ['Ordered', 'Confirmed', 'Shipped', 'Received']

function stepsFor(reached: number, isShort: boolean): StatusStepperStep[] {
  return STEP_NAMES.map((label, step) => ({
    label,
    status: step < reached ? 'completed' : step === reached ? (isShort ? 'error' : 'active') : 'pending',
  }))
}

/** One order as a record page: back and pager, header card, a stepper and lines, side facts. */
export function OrderRecordPage({
  startIndex = 0,
  ...props
}: Partial<RecordPageProps> & { startIndex?: number }) {
  const [index, setIndex] = React.useState(startIndex)
  const order = ORDERS[index]
  return (
    <RecordPage
      back={{ label: 'Orders', onClick: () => {} }}
      pager={{
        index,
        count: ORDERS.length,
        onPrevious: () => setIndex((current) => Math.max(0, current - 1)),
        onNext: () => setIndex((current) => Math.min(ORDERS.length - 1, current + 1)),
      }}
      recordId={order.id}
      title={order.supplier}
      meta={
        <>
          <span>{order.units}</span>
          <span>· {order.due}</span>
        </>
      }
      pills={<Pill variant={order.isShort ? 'danger' : 'neutral'} size="sm">{order.isShort ? 'Short' : 'On time'}</Pill>}
      progress={<StepDots count={STEP_NAMES.length} reached={order.reached} label={`${STEP_NAMES[order.reached]}, step ${order.reached + 1} of ${STEP_NAMES.length}`} />}
      aside={
        <Card padding={16} shadow="none" className="gap-3">
          <span className="text-[14px] font-semibold">Order</span>
          <SpecList
            rows={[
              ['Supplier', order.supplier],
              ['Units', order.units],
              ['Ship from', 'Dalton, GA'],
              ['Buyer', 'You'],
            ]}
          />
        </Card>
      }
      {...props}
    >
      <StatusStepper title="Order status" icon={Package} steps={stepsFor(order.reached, order.isShort)} totalItems={3} />
      <Card padding="compact" shadow="none">
        <CardHeader>
          <CardTitle>Lines</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
          <span>Oak plank, natural · 840 units</span>
          <span>Oak plank, smoked · 400 units</span>
        </CardContent>
      </Card>
    </RecordPage>
  )
}

const USAGE = `import { Card, Pill, RecordPage, StatusStepper, StepDots } from '@navanta-ai/design-system'

<RecordPage
  back={{ label: 'Orders', href: '/orders' }}
  pager={{ index, count: orders.length, onPrevious: () => setIndex(index - 1), onNext: () => setIndex(index + 1) }}
  recordId="PO 4502"
  title="Globex"
  meta={<><span>1,240 units</span><span>· Due 12 Mar</span></>}
  pills={<Pill variant="danger" size="sm">Short</Pill>}
  progress={<StepDots count={4} reached={1} label="Confirmed, step 2 of 4" />}
  aside={<Card>…</Card>}
>
  <StatusStepper title="Order status" steps={steps} totalItems={3} />
  <Card>…</Card>
</RecordPage>`

export function RecordPageDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        hideKnobs
        defaultChildren=""
        codeTemplate={() => USAGE}
        renderPreview={() => (
          <div className="w-full text-left">
            <OrderRecordPage />
          </div>
        )}
      />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          asideWidth=&quot;wide&quot; · isLoading
        </span>
        <div className="flex flex-col gap-8 text-left">
          <OrderRecordPage asideWidth="wide" />
          <OrderRecordPage isLoading />
        </div>
      </div>
    </div>
  )
}
