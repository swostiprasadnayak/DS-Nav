import { llmsIndex, markdownResponse } from '@/lib/llms'

// The llms.txt index for AI agents (https://llmstxt.org), built from the component registry.
export const dynamic = 'force-static'

export function GET() {
  return markdownResponse(llmsIndex())
}
