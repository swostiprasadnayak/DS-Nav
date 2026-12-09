import { CATEGORIES } from '@/lib/component-registry'
import { groupMarkdown, groupSlug, markdownResponse } from '@/lib/llms'

// One group's components as Markdown: /llms/groups/<forms|data-display|feedback|layout>.md
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ file: `${groupSlug(category)}.md` }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const category = CATEGORIES.find((c) => `${groupSlug(c)}.md` === file)
  if (!category) return new Response('Not found', { status: 404 })
  return markdownResponse(groupMarkdown(category))
}
