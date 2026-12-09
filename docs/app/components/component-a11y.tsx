'use client'

import React from 'react'
import { Table } from '@navanta-ai/design-system'
import { Check, X, Warning } from '@phosphor-icons/react'
import type { ComponentA11y } from '@/lib/component-guides'
import { Section, Text } from './component-guide'
import { A11Y_DEMOS } from './guide-demos'

const body = 'text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground'
const ok = 'text-[var(--text-success-vivid,#16a34a)]'
const bad = 'text-[var(--text-danger,#dc2626)]'

function Bullets({ items, icon }: { items: string[]; icon?: 'check' | 'warn' }) {
  if (!icon) {
    return (
      <ul className={`${body} list-disc space-y-1 pl-5`}>
        {items.map((line) => <li key={line}><Text>{line}</Text></li>)}
      </ul>
    )
  }
  return (
    <ul className={`${body} space-y-2`}>
      {items.map((line) => (
        <li key={line} className="flex gap-2.5">
          {icon === 'check' ? (
            <Check size={16} weight="bold" className={`mt-[3px] shrink-0 ${ok}`} />
          ) : (
            <Warning size={16} weight="bold" className="mt-[3px] shrink-0 text-[var(--text-warning,#d97706)]" />
          )}
          <span><Text>{line}</Text></span>
        </li>
      ))}
    </ul>
  )
}

export function ComponentA11yView({ slug, a11y }: { slug: string; a11y: ComponentA11y }) {
  const demos = A11Y_DEMOS[slug] ?? []
  if (process.env.NODE_ENV !== 'production' && (a11y.doDont?.length ?? 0) !== demos.length) console.error(`[docs] ${slug}: ${a11y.doDont?.length ?? 0} Accessibility Do/Don't captions but ${demos.length} demos`)
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-[#e4e4e7] p-5 dark:border-border">
          <h2 className="mb-3 text-[16px] font-medium text-[#161616] dark:text-foreground">Built in</h2>
          <Bullets items={a11y.builtIn} icon="check" />
        </div>
        <div className="rounded-lg border border-[#e4e4e7] bg-[#fafafa] p-5 dark:border-border dark:bg-muted">
          <h2 className="mb-3 text-[16px] font-medium text-[#161616] dark:text-foreground">Your job</h2>
          <Bullets items={a11y.yourJob} />
        </div>
      </div>

      <Section title="Design specs">
        <Table compact className="w-full">
          <Table.Body>
            {a11y.specs.map((x) => (
              <Table.Row key={x.item}>
                <Table.Cell><span className="font-medium text-[#161616] dark:text-foreground">{x.item}</span></Table.Cell>
                <Table.Cell align="left">{x.spec}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Section>

      <Section title="Keyboard">
        <Table compact className="w-full">
          <Table.Header>
            <Table.Row>
              <Table.HeadCell align="left">Key</Table.HeadCell>
              <Table.HeadCell align="left">What happens</Table.HeadCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {a11y.keyboard.map((k) => (
              <Table.Row key={k.key + k.does}>
                <Table.Cell><kbd className="rounded border border-[#e4e4e7] bg-white px-1.5 py-0.5 font-mono text-[12px] text-[#161616] dark:border-border dark:bg-background dark:text-foreground">{k.key}</kbd></Table.Cell>
                <Table.Cell align="left">{k.does}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Section>

      <Section title="Screen reader">
        <Table compact className="w-full">
          <Table.Header>
            <Table.Row>
              <Table.HeadCell align="left">When</Table.HeadCell>
              <Table.HeadCell align="left">It reads</Table.HeadCell>
              <Table.HeadCell align="left">OK</Table.HeadCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {a11y.screenReader.map((s) => (
              <Table.Row key={s.when}>
                <Table.Cell><Text>{s.when}</Text></Table.Cell>
                <Table.Cell align="left"><Text>{s.reads}</Text></Table.Cell>
                <Table.Cell align="left">
                  {s.ok ? <Check size={16} weight="bold" className={ok} aria-label="Right" /> : <X size={16} weight="bold" className={bad} aria-label="Wrong" />}
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </Section>

      {a11y.doDont?.length ? (
        <Section title="Do and don’t">
          <div className="space-y-4">
            {a11y.doDont.map((pair, i) => (
              <div key={pair.do} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {([['do', pair.do, demos[i]?.do], ['dont', pair.dont, demos[i]?.dont]] as const).map(([kind, caption, demo]) => (
                  <figure key={kind} className="overflow-hidden rounded-lg border border-[#e4e4e7] dark:border-border">
                    <div className="flex min-h-[124px] items-center justify-center py-4 bg-[#fafafa] dark:bg-muted">{demo}</div>
                    <figcaption className={`flex items-center gap-2 border-t-2 px-4 py-2.5 text-[13px] ${kind === 'do' ? 'border-[var(--text-success-vivid,#16a34a)]' : 'border-[var(--text-danger,#dc2626)]'}`}>
                      {kind === 'do' ? <Check size={14} weight="bold" className={ok} /> : <X size={14} weight="bold" className={bad} />}
                      <span className="font-medium text-[#161616] dark:text-foreground">{kind === 'do' ? 'Do' : 'Don’t'}</span>
                      <span className="text-[#535353] dark:text-muted-foreground">{caption}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {a11y.gaps?.length ? (
        <Section title="Known gaps">
          <Bullets items={a11y.gaps} icon="warn" />
        </Section>
      ) : null}

      <Section title="Check before shipping">
        <ol className={`${body} list-decimal space-y-1 pl-5`}>
          {a11y.check.map((line) => <li key={line}><Text>{line}</Text></li>)}
        </ol>
      </Section>
    </div>
  )
}
