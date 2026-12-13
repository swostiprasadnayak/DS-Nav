'use client'

import { useEffect, useState } from 'react'
import { AgentAskCard, Button, type AgentAskVerification } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'
import { ASK_ANSWER, ASK_PROMPTS, ASK_SOURCES } from '@/app/components/demos/agent-ask-card'

/** Asks, thinks for a moment, then answers with its verification line. */
function LiveAskCard() {
  const [question, setQuestion] = useState<string | null>(null)
  const [thinking, setThinking] = useState(false)
  const [answer, setAnswer] = useState<string | null>(null)
  useEffect(() => {
    if (!thinking) return
    const t = setTimeout(() => {
      setThinking(false)
      setAnswer(ASK_ANSWER)
    }, 1200)
    return () => clearTimeout(t)
  }, [thinking])
  const verification: AgentAskVerification = { isVerified: true, sources: ASK_SOURCES }
  return (
    <div className="w-full max-w-[380px]">
      <AgentAskCard
        agentName="Iris"
        agent="iris"
        contextLine="About order 1042."
        suggestions={ASK_PROMPTS}
        question={question}
        isThinking={thinking}
        answer={answer}
        verification={answer ? verification : undefined}
        actions={answer ? <Button size="sm" variant="outline">Open the order</Button> : undefined}
        onAsk={(q) => {
          setQuestion(q)
          setAnswer(null)
          setThinking(true)
        }}
        onReset={() => {
          setQuestion(null)
          setAnswer(null)
          setThinking(false)
        }}
      />
    </div>
  )
}

const USAGE = `import { AgentAskCard } from '@navanta-ai/design-system'

<AgentAskCard
  agentName="Iris"
  agent="iris"
  contextLine="About order 1042."
  suggestions={['Why is this order late?', 'What changed since last week?']}
  question={question}
  answer={answer}
  isThinking={isThinking}
  verification={{ isVerified: true, sources }}
  onAsk={ask}
  onReset={clear}
/>`

export function AgentAskCardDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} hideKnobs defaultChildren="" codeTemplate={() => USAGE} renderPreview={() => <LiveAskCard />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Thinking · not verified · failed</span>
        <div className="flex flex-wrap items-start gap-6">
          <div className="w-[340px]"><AgentAskCard agentName="Iris" agent="iris" question={ASK_PROMPTS[0]} isThinking onAsk={() => {}} /></div>
          <div className="w-[340px]"><AgentAskCard agentName="Iris" agent="iris" question="Will it arrive by Friday?" answer="Probably not. The last two shipments were 2 days late." verification={{ isVerified: false }} onAsk={() => {}} /></div>
          <div className="w-[340px]"><AgentAskCard agentName="Iris" agent="iris" question={ASK_PROMPTS[0]} error="Couldn’t get an answer." onRetry={() => {}} onAsk={() => {}} /></div>
        </div>
      </div>
    </div>
  )
}
