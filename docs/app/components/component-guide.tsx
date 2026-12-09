'use client'

import React from 'react'
import Link from 'next/link'
import { Pill, Table } from '@navanta-ai/design-system'
import { ArrowRight, Check, X, ArrowSquareOut, Wrench } from '@phosphor-icons/react'
import { componentRegistry } from '@/lib/component-registry'
import { TRACKER_URL, type ComponentGuide, type GuideSource } from '@/lib/component-guides'
import { GUIDE_DEMOS, RELATED_PREVIEWS } from './guide-demos'

const h2 = 'text-[16px] font-medium text-[#161616] dark:text-foreground'
const body = 'text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground'
const nameOf = (slug: string) => componentRegistry.find((c) => c.slug === slug)?.name ?? slug

/** `code` spans inside a guide line. */
export function Text({ children }: { children: string }) {
  return (
    <>
      {children.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith('`') ? (
          <code key={i} className="rounded bg-[#f4f4f5] px-1 py-0.5 text-[13px] text-[#161616] dark:bg-muted dark:text-foreground">
            {part.slice(1, -1)}
          </code>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  )
}

export function Section({ title, tag, children }: { title: string; tag?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className={h2}>{title}{tag}</h2>
      {children}
    </section>
  )
}

const ComponentLink = ({ slug, children }: { slug: string; children: React.ReactNode }) => (
  <Link href={`/components/${slug}`} className="font-medium text-[#161616] underline decoration-[#d4d4d8] underline-offset-4 hover:decoration-[#161616] dark:text-foreground">
    {children}
  </Link>
)

/** Rule sources and open decisions live in the data and the AI files only; the page shows neither. */
export function SourceTag(_: { source?: GuideSource; decide?: boolean }) {
  return null
}

export function ComponentGuideView({ slug, guide }: { slug: string; guide: ComponentGuide }) {
  const demos = GUIDE_DEMOS[slug] ?? []
  if (process.env.NODE_ENV !== 'production' && (guide.doDont?.length ?? 0) !== demos.length) console.error(`[docs] ${slug}: ${guide.doDont?.length ?? 0} Guidelines Do/Don't captions but ${demos.length} demos`)
  return (
    <div className="space-y-10">
      <Section title="Use it for">
        <ul className={`${body} list-disc space-y-1 pl-5`}>
          {guide.useFor.map((line) => <li key={line}><Text>{line}</Text></li>)}
        </ul>
      </Section>

      <Section title="Don’t use it for">
        <ul className={`${body} divide-y divide-[#f1f1f1] rounded-lg border border-[#e4e4e7] dark:divide-border dark:border-border`}>
          {guide.avoid.map((a) => (
            <li key={a.when} className="flex items-center justify-between gap-4 px-4 py-2.5">
              <span>{a.when}<SourceTag source={a.source} decide={a.decide} /></span>
              <span className="flex shrink-0 items-center gap-1.5">
                <ArrowRight size={14} className="text-[#a1a1aa]" />
                {a.slug ? <ComponentLink slug={a.slug}>{a.use}</ComponentLink> : <span className="font-medium text-[#161616]">{a.use}</span>}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {guide.options?.map((o) => {
        const sized = o.rows.some((r) => r.size)
        return (
          <Section key={o.title} title={o.title} tag={<SourceTag source={o.source} decide={o.decide} />}>
            <Table compact className="w-full">
              <Table.Header>
                <Table.Row>
                  <Table.HeadCell align="left">Value</Table.HeadCell>
                  {sized && <Table.HeadCell align="left">Size</Table.HeadCell>}
                  <Table.HeadCell align="left">Use for</Table.HeadCell>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {o.rows.map((r) => (
                  <Table.Row key={r.value}>
                    <Table.Cell mono><code className="text-primary">{r.value}</code></Table.Cell>
                    {sized && <Table.Cell>{r.size}</Table.Cell>}
                    <Table.Cell align="left">{r.when}<SourceTag source={r.source} decide={r.decide} /></Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </Section>
        )
      })}

      <Section title="Rules">
        <ul className={`${body} space-y-2`}>
          {guide.rules.map((rule) => (
            <li key={rule.text} className="flex gap-2.5">
              <Check size={16} weight="bold" className="mt-[3px] shrink-0 text-[var(--text-success-vivid,#16a34a)]" />
              <span><Text>{rule.text}</Text><SourceTag source={rule.source} decide={rule.decide} /></span>
            </li>
          ))}
        </ul>
      </Section>

      {guide.doDont?.length ? (
        <Section title="Do and don’t">
          <div className="space-y-4">
            {guide.doDont.map((pair, i) => (
              <div key={pair.do} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {([['do', pair.do, demos[i]?.do], ['dont', pair.dont, demos[i]?.dont]] as const).map(([kind, caption, demo]) => (
                  <figure key={kind} className="overflow-hidden rounded-lg border border-[#e4e4e7] dark:border-border">
                    <div className="flex min-h-[112px] items-center justify-center bg-[#fafafa] py-4 dark:bg-muted">{demo}</div>
                    <figcaption
                      className={`flex items-center gap-2 border-t-2 px-4 py-2.5 text-[13px] ${kind === 'do' ? 'border-[var(--text-success-vivid,#16a34a)]' : 'border-[var(--text-danger,#dc2626)]'}`}
                    >
                      {kind === 'do' ? (
                        <Check size={14} weight="bold" className="text-[var(--text-success-vivid,#16a34a)]" />
                      ) : (
                        <X size={14} weight="bold" className="text-[var(--text-danger,#dc2626)]" />
                      )}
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

      {guide.debt?.length ? (
        <Section title="Known debt">
          <p className={body}>Broken, but staying for now. Don’t fix it in passing or work around it in a portal.</p>
          <ul className={`${body} space-y-2`}>
            {guide.debt.map((line) => (
              <li key={line} className="flex gap-2.5">
                <Wrench size={16} className="mt-[3px] shrink-0 text-[#a1a1aa]" />
                <span><Text>{line}</Text></span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {guide.replaces?.length ? (
        <Section title="Replace these in the portals">
          <Table compact className="w-full">
            <Table.Header>
              <Table.Row>
                <Table.HeadCell>Portal</Table.HeadCell>
                <Table.HeadCell>Built as</Table.HeadCell>
                <Table.HeadCell align="left">Fix</Table.HeadCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {guide.replaces.map((r) => (
                <Table.Row key={r.portal + r.built}>
                  <Table.Cell>{r.portal}</Table.Cell>
                  <Table.Cell mono><code>{r.built}</code></Table.Cell>
                  <Table.Cell align="left"><Text>{r.fix}</Text><SourceTag source={r.source} decide={r.decide} /></Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
          <a href={`${TRACKER_URL}#${slug}`} target="_blank" rel="noreferrer" className={`${body} inline-flex items-center gap-1.5 hover:text-[#161616]`}>
            See screenshots <ArrowSquareOut size={14} />
          </a>
        </Section>
      ) : null}

      {guide.related?.length ? (
        <Section title="Related">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {guide.related.map((s) => {
              const why = guide.avoid.find((a) => a.slug === s)?.when
              return (
                <Link
                  key={s}
                  href={`/components/${s}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#e4e4e7] transition hover:border-[#161616]/30 hover:shadow-sm dark:border-border"
                >
                  <div inert className="pointer-events-none flex h-[120px] items-center justify-center bg-[#fafafa] px-3 dark:bg-muted">
                    {RELATED_PREVIEWS[s] ?? <span className="text-[13px] text-[#a1a1aa]">{nameOf(s)}</span>}
                  </div>
                  <div className="space-y-0.5 border-t border-[#e4e4e7] px-4 py-2.5 dark:border-border">
                    <div className="flex items-center justify-between text-[14px] font-medium text-[#161616] dark:text-foreground">
                      {nameOf(s)}
                      <ArrowRight size={14} className="text-[#a1a1aa] transition group-hover:translate-x-0.5 group-hover:text-[#161616]" />
                    </div>
                    {why ? <div className="text-[13px] text-[#535353] dark:text-muted-foreground">{why}</div> : null}
                  </div>
                </Link>
              )
            })}
          </div>
        </Section>
      ) : null}
    </div>
  )
}
