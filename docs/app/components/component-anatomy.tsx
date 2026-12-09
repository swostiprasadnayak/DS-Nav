'use client'

import React from 'react'
import { Table } from '@navanta-ai/design-system'
import type { ComponentAnatomy } from '@/lib/component-guides'
import { AnatomyDiagram } from './anatomy-diagram'
import { ANATOMY_DEMOS } from './guide-demos'
import { Section, Text } from './component-guide'

const body = 'text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground'

export function ComponentAnatomyView({ slug, anatomy }: { slug: string; anatomy: ComponentAnatomy }) {
  const demos = ANATOMY_DEMOS[slug] ?? []
  if (process.env.NODE_ENV !== 'production') anatomy.diagrams.forEach((d, i) => { if (demos[i]?.markers.length !== d.parts.length) console.error(`[docs] ${slug}: diagram "${d.title}" has ${d.parts.length} parts but ${demos[i]?.markers.length ?? 0} markers`) })
  return (
    <div className="space-y-10">
      {anatomy.diagrams.map((d, i) => (
        <Section key={d.title} title={d.title}>
          {demos[i] ? <AnatomyDiagram markers={demos[i].markers} height={demos[i].height}>{demos[i].view}</AnatomyDiagram> : null}
          <ol className={`${body} space-y-2`}>
            {d.parts.map((p, n) => (
              <li key={p.name} className="flex gap-3">
                <span className="mt-[2px] flex size-5 shrink-0 items-center justify-center rounded-full bg-[#161616] text-[11px] font-semibold text-white dark:bg-foreground dark:text-background">{n + 1}</span>
                <span><span className="font-medium text-[#161616] dark:text-foreground">{p.name}.</span> <Text>{p.note}</Text></span>
              </li>
            ))}
          </ol>
        </Section>
      ))}

      {anatomy.specs.map((t) => (
        <Section key={t.title} title={t.title}>
          <Table compact className="w-full">
            <Table.Header>
              <Table.Row>
                {t.columns.map((c) => <Table.HeadCell key={c} align="left">{c}</Table.HeadCell>)}
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {t.rows.map((r) => (
                <Table.Row key={r[0]}>
                  {r.map((cell, j) => (
                    <Table.Cell key={j} align="left" mono={t.code && j === 0}>{j > 0 ? <Text>{cell}</Text> : t.code ? <code className="text-primary">{cell}</code> : <span className="font-medium text-[#161616] dark:text-foreground">{cell}</span>}</Table.Cell>
                  ))}
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Section>
      ))}
    </div>
  )
}
