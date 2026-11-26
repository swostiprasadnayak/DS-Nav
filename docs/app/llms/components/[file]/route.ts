import { componentRegistry, getComponentBySlug } from '@/lib/component-registry'
import { componentMarkdown, markdownResponse } from '@/lib/llms'

// One component's reference as Markdown: /llms/components/<slug>.md (linked from /llms.txt).
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return componentRegistry.map((meta) => ({ file: `${meta.slug}.md` }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const meta = getComponentBySlug(file.replace(/\.md$/, ''))
  if (!meta) return new Response('Not found', { status: 404 })
  return markdownResponse(componentMarkdown(meta))
}
