import { llmsFull, markdownResponse } from '@/lib/llms'

// Every component's reference in one Markdown file, for agents that read the whole library at once.
export const dynamic = 'force-static'

export function GET() {
  return markdownResponse(llmsFull())
}
