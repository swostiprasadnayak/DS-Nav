'use client'

import type { ReactNode } from 'react'
import { DynamicCodeBlock } from '@/app/components/dynamic-code-block'

/** One chart-family example: a heading, why it exists, the live chart and its code. */
export function ChartExample({
  heading,
  note,
  code,
  children,
}: {
  heading: string
  note: ReactNode
  code: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{heading}</span>
      <p className="text-sm text-muted-foreground">{note}</p>
      <div className="overflow-hidden rounded-xl border border-border">
        <div className="flex flex-col gap-3 bg-background p-6">{children}</div>
        <div className="relative border-t border-border">
          <DynamicCodeBlock code={code} />
        </div>
      </div>
    </div>
  )
}
