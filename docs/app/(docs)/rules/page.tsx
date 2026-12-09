import type { Metadata } from 'next'
import Link from 'next/link'
import { DocsWithToc } from '@/app/components/docs-with-toc'
import { RADIUS, SHADOW, SITE_RULES, SPACING, SPACING_NOTE, type TokenRow } from '@/lib/site-rules'
import { RuleText } from './rule-text'

export const metadata: Metadata = {
  title: 'Rules - Navanta Design System',
  description: 'Rules that hold across every component.',
}

const sectionLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'components', label: 'Across components' },
  { id: 'radius', label: 'Radius' },
  { id: 'shadow', label: 'Shadow' },
  { id: 'spacing', label: 'Spacing' },
]

const h2 = 'text-[16px] font-semibold text-[#161616] dark:text-foreground'
const body = 'text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground'

function Tokens({ rows, preview, head = 'Token' }: { rows: TokenRow[]; preview: (row: TokenRow) => React.ReactNode; head?: string }) {
  return (
    <div className="divide-y divide-border rounded-lg border border-border">
      <div className="grid grid-cols-[56px_190px_90px_1fr] gap-4 px-4 py-2 text-[12px] font-medium text-[#161616] dark:text-foreground">
        <span /><span>{head}</span><span>Value</span><span>Used in today</span>
      </div>
      {rows.map((r) => (
        <div key={r.token} className="grid grid-cols-[56px_190px_90px_1fr] items-center gap-4 px-4 py-2.5 text-[13px]">
          <div className="flex justify-center">{preview(r)}</div>
          <code className="text-[#161616] dark:text-foreground">{r.token}</code>
          <span className="text-muted-foreground">{r.value}</span>
          <span className="text-[#535353] dark:text-muted-foreground">{r.usedIn ?? '—'}</span>
        </div>
      ))}
    </div>
  )
}

export default function RulesPage() {
  return (
    <DocsWithToc links={sectionLinks}>
      <section id="overview" className="scroll-mt-24">
        <h1 className="text-[20px] font-semibold text-[#161616] dark:text-foreground">Rules</h1>
        <p className="mt-2 text-[14px] text-[#535353] dark:text-muted-foreground">Rules that hold across every component.</p>
      </section>

      <section id="components" className="scroll-mt-24 space-y-3 border-t border-border pt-6">
        <h2 className={h2}>Across components</h2>
        <ul className={`${body} list-disc space-y-1.5 pl-5`}>
          {SITE_RULES.map((r) => (
            <li key={r.text}>
              <RuleText text={r.text} />
              {r.slug ? <> <Link href={`/components/${r.slug}`} className="text-[#161616] underline decoration-[#d4d4d8] underline-offset-4 dark:text-foreground">See</Link></> : null}
            </li>
          ))}
        </ul>
      </section>

      <section id="radius" className="scroll-mt-24 space-y-3 border-t border-border pt-6">
        <h2 className={h2}>Radius</h2>
        <Tokens rows={RADIUS} preview={(r) => <span className="block size-8 border border-[#a1a1aa] bg-[#f4f4f5]" style={{ borderRadius: `var(${r.token})` }} />} />
      </section>

      <section id="shadow" className="scroll-mt-24 space-y-3 border-t border-border pt-6">
        <h2 className={h2}>Shadow</h2>
        <Tokens rows={SHADOW} preview={(r) => <span className="block size-8 rounded-md bg-white" style={{ boxShadow: `var(${r.token})` }} />} />
      </section>

      <section id="spacing" className="scroll-mt-24 space-y-3 border-t border-border pt-6">
        <h2 className={h2}>Spacing</h2>
        <p className={body}>{SPACING_NOTE}</p>
        <Tokens rows={SPACING} head="Tailwind step" preview={(r) => <span className="block h-3 rounded-sm bg-[#a1a1aa]" style={{ width: r.value }} />} />
      </section>
    </DocsWithToc>
  )
}
