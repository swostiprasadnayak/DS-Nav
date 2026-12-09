import { markdownResponse } from '@/lib/llms'
import { siteRulesMarkdown } from '@/lib/site-rules'

// Rules across components, tokens and known debt as Markdown: /llms/rules.md
export const dynamic = 'force-static'

export function GET() {
  return markdownResponse(siteRulesMarkdown())
}
