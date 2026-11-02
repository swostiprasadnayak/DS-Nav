'use client'

import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DataTable,
  Input,
  type DataTableColumn,
} from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

interface CardDemoProps {
  meta: ComponentMeta
}

type DuePurchaseOrder = { id: string; vendor: string; units: number }

const DUE_PURCHASE_ORDERS: DuePurchaseOrder[] = [
  { id: 'PO-2041', vendor: 'Northwind Foods', units: 1200 },
  { id: 'PO-2043', vendor: 'Contoso Packaging', units: 640 },
  { id: 'PO-2050', vendor: 'Fabrikam Dairy', units: 2160 },
]

const DUE_PURCHASE_ORDER_COLUMNS: DataTableColumn<DuePurchaseOrder>[] = [
  { key: 'id', label: 'PO', width: 110, cell: (row) => row.id },
  { key: 'vendor', label: 'Vendor', cell: (row) => row.vendor },
  { key: 'units', label: 'Units', align: 'right', width: 90, cell: (row) => row.units.toLocaleString('en-US') },
]

const FILL_RATE_PERCENT_BY_WEEK = [62, 74, 70, 81, 88, 84, 91, 95]

const PANEL_CARD_CODE = `import { Button, Card, CardTitle, Input } from '@navanta-ai/design-system'

// An inline panel inside a window: 8px radius, 14px on every side, flat, darker border.
<Card radius="lg" padding={14} shadow="none" borderTone="strong" className="gap-3">
  <CardTitle size="xs">Add demand</CardTitle>
  <Input placeholder="Units" />
  <div className="flex justify-end gap-2">
    <Button size="sm" variant="outline">Cancel</Button>
    <Button size="sm">Add</Button>
  </div>
</Card>`

const COMPACT_CARD_CODE = `import { Button, Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle, DataTable } from '@navanta-ai/design-system'

// Edge-to-edge table card: 16px header, 12px between sections, flat, darker border.
<Card padding="compact" shadow="none" borderTone="strong" className="overflow-hidden">
  <CardHeader>
    <CardTitle size="sm">Purchase orders due</CardTitle>
    <CardDescription size="sm">Arriving in the next 14 days</CardDescription>
    <CardAction>
      <Button size="sm" variant="outline">Explain</Button>
    </CardAction>
  </CardHeader>
  <CardContent flush>
    <DataTable columns={columns} data={rows} rowKey={(row) => row.id} rowHeight={44} />
  </CardContent>
</Card>

// Inset chart card: same scale, keeps the shadow and the padded body.
<Card padding="compact" borderTone="strong">
  <CardHeader>
    <CardTitle size="xs">Fill rate</CardTitle>
    <CardDescription size="xs">Last 8 weeks</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
</Card>`

export function CardDemo({ meta }: CardDemoProps) {
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      defaultChildren=""
      renderPreview={(props) => {
        const view = (props.view as string) ?? 'form'
        const hoverable = props.hoverable as boolean | undefined

        if (view === 'media') {
          return (
            <Card hoverable={hoverable} className="w-full max-w-[340px] gap-0 overflow-hidden py-0">
              <CardContent className="space-y-4 px-0 pt-0 pb-6">
                <div className="h-[160px] w-full border-b border-border bg-gradient-to-br from-muted/60 via-muted/20 to-background" />
                <div className="space-y-3 px-6">
                  <CardTitle className="text-[16px]">Project Snapshot</CardTitle>
                  <CardDescription>
                    Share a concise update with a supporting visual for quick status review.
                  </CardDescription>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    Use this layout when you need media + description in a compact dashboard card.
                  </p>
                  <Button variant="primary" size="md" fullWidth>Open</Button>
                </div>
              </CardContent>
            </Card>
          )
        }

        return (
          <Card hoverable={hoverable} className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>Enter your email below to login to your account</CardDescription>
              <CardAction>
                <Button variant="link" size="md">Sign up</Button>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input label="Email" type="email" placeholder="m@example.com" />
              <Input label="Password" type="password" />
            </CardContent>
            <CardFooter className="flex-col gap-2 border-t">
              <Button variant="primary" size="md" fullWidth>
                Login
              </Button>
              <Button variant="outline" size="md" fullWidth>
                Login with Google
              </Button>
            </CardFooter>
          </Card>
        )
      }}
      codeTemplate={(props) => {
        const view = (props.view as string) ?? 'form'
        const hoverableAttr = props.hoverable ? ' hoverable' : ''

        if (view === 'media') {
          return `import { Button, Card, CardContent, CardDescription, CardTitle } from '@navanta-ai/design-system'

<Card${hoverableAttr} className="max-w-[340px] gap-0 overflow-hidden py-0">
  <CardContent className="space-y-4 px-0 pt-0 pb-6">
    <div className="h-[160px] w-full border-b border-border bg-gradient-to-br from-muted/60 via-muted/20 to-background" />
    <div className="space-y-3 px-6">
      <CardTitle className="text-[16px]">Project Snapshot</CardTitle>
      <CardDescription>Share a concise update with a supporting visual for quick status review.</CardDescription>
      <Button fullWidth>Open</Button>
    </div>
  </CardContent>
</Card>`
        }

        return `import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input } from '@navanta-ai/design-system'

<Card${hoverableAttr}>
  <CardHeader>
    <CardTitle>Login to your account</CardTitle>
    <CardDescription>Enter your email below to login to your account</CardDescription>
    <CardAction>
      <Button variant="link">Sign up</Button>
    </CardAction>
  </CardHeader>
  <CardContent className="space-y-3">
    <Input label="Email" type="email" placeholder="m@example.com" />
    <Input label="Password" type="password" />
  </CardContent>
  <CardFooter className="flex-col gap-2 border-t">
    <Button fullWidth>Login</Button>
    <Button variant="outline" fullWidth>Login with Google</Button>
  </CardFooter>
</Card>`
      }}
    />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Compact padding · flat · strong border · flush content
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => COMPACT_CARD_CODE}
          renderPreview={() => (
            <div className="grid w-full max-w-[880px] gap-4 md:grid-cols-[3fr_2fr]">
              <Card padding="compact" shadow="none" borderTone="strong" className="overflow-hidden">
                <CardHeader>
                  <CardTitle size="sm">Purchase orders due</CardTitle>
                  <CardDescription size="sm">Arriving in the next 14 days</CardDescription>
                  <CardAction>
                    <Button size="sm" variant="outline">Explain</Button>
                  </CardAction>
                </CardHeader>
                <CardContent flush>
                  <DataTable
                    columns={DUE_PURCHASE_ORDER_COLUMNS}
                    data={DUE_PURCHASE_ORDERS}
                    rowKey={(row) => row.id}
                    rowHeight={44}
                  />
                </CardContent>
              </Card>
              <Card padding="compact" borderTone="strong">
                <CardHeader>
                  <CardTitle size="xs">Fill rate</CardTitle>
                  <CardDescription size="xs">Last 8 weeks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[120px] items-end gap-2" aria-hidden="true">
                    {FILL_RATE_PERCENT_BY_WEEK.map((percent, week) => (
                      <div
                        key={week}
                        className="flex-1 rounded-t-[4px] bg-[var(--chart-2)]"
                        style={{ height: `${percent}%` }}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Radius · px padding (an inline panel)
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => PANEL_CARD_CODE}
          renderPreview={() => (
            <div className="grid w-full max-w-[720px] gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Default</CardTitle>
                  <CardDescription>12px radius · 24px padding · shadow</CardDescription>
                </CardHeader>
                <CardContent>
                  <Input placeholder="Units" />
                </CardContent>
              </Card>
              <Card radius="lg" padding={14} shadow="none" borderTone="strong" className="gap-3">
                <CardTitle size="xs">Add demand</CardTitle>
                <Input placeholder="Units" />
                <div className="flex justify-end gap-2">
                  <Button size="sm" variant="outline">Cancel</Button>
                  <Button size="sm">Add</Button>
                </div>
              </Card>
            </div>
          )}
        />
      </div>
    </div>
  )
}
