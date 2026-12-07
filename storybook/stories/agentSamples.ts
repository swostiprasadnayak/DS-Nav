import { ChartLine, Package, Truck, Warning } from '@phosphor-icons/react'
import type { AgentChatSuggestion } from '@navanta-ai/design-system'

/** Sample prompts for the AI chat stories. */
export const sampleSuggestions: AgentChatSuggestion[] = [
  { label: 'Why did fill rate drop this week?', icon: ChartLine },
  { label: 'Which orders are at risk of arriving late?', icon: Truck },
  { label: 'Show items below safety stock', icon: Package },
  { label: 'What needs my attention today?', icon: Warning },
]
