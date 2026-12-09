import type { Metadata } from 'next'
import Link from 'next/link'
import { DocsWithToc } from '@/app/components/docs-with-toc'
import { knownDebt } from '@/lib/site-rules'
import { RuleText } from '../rules/rule-text'

export const metadata: Metadata = {
  title: 'Known debt - Navanta Design System',
  description: 'Known problems in the components, staying for now.',
}

export default function KnownDebtPage() {
  const debt = knownDebt()
  return (
    <DocsWithToc links={[{ id: 'overview', label: 'Overview' }, ...debt.map((d) => ({ id: d.slug, label: d.name }))]}>
      <section id="overview" className="scroll-mt-24">
        <h1 className="text-[20px] font-semibold text-[#161616] dark:text-foreground">Known debt</h1>
        <p className="mt-2 text-[14px] text-[#535353] dark:text-muted-foreground">
          Broken, but staying for now. Don’t fix it in passing or work around it in a portal.
        </p>
      </section>
      {debt.map((d) => (
        <section key={d.slug} id={d.slug} className="scroll-mt-24 space-y-3 border-t border-border pt-6">
          <h2 className="text-[16px] font-semibold text-[#161616] dark:text-foreground">
            <Link href={`/components/${d.slug}`} className="hover:underline">{d.name}</Link>
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[#535353] dark:text-muted-foreground">
            {d.items.map((item) => <li key={item}><RuleText text={item} /></li>)}
          </ul>
        </section>
      ))}
    </DocsWithToc>
  )
}
