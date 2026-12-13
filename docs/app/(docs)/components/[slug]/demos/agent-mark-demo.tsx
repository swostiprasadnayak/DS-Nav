'use client'

import { AGENT_PROFILES, AgentMark, AgentNameTag, type AgentKey } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const AGENTS = Object.keys(AGENT_PROFILES) as AgentKey[]
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

function Caption({ children }: { children: string }) {
  return <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{children}</span>
}

export function AgentMarkDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        hideKnobs
        defaultChildren=""
        codeTemplate={() => `import { AgentMark } from '@navanta-ai/design-system'\n\n<AgentMark agent="iris" size="sm" />`}
        renderPreview={() => (
          <span className="flex items-center gap-2">
            <AgentMark agent="iris" size="sm" />
            <span className="text-sm font-medium">Iris</span>
          </span>
        )}
      />
      <div className="flex flex-col gap-3">
        <Caption>Every agent · no agent (orb) · a mascot face</Caption>
        <div className="flex flex-wrap items-center gap-4">
          {AGENTS.map((key) => <AgentMark key={key} agent={key} size="lg" label={AGENT_PROFILES[key].name} />)}
          <AgentMark size="lg" />
          <AgentMark mascot="atlas" size="lg" />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Caption>xs · sm · md · lg · xl</Caption>
        <div className="flex items-center gap-4">
          {SIZES.map((size) => <AgentMark key={size} agent="mercer" size={size} />)}
        </div>
      </div>
    </div>
  )
}

export function AgentNameTagDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        hideKnobs
        defaultChildren=""
        codeTemplate={() => `import { AgentNameTag } from '@navanta-ai/design-system'\n\n<AgentNameTag agent="mercer" />`}
        renderPreview={() => <AgentNameTag agent="mercer" />}
      />
      <div className="flex flex-col gap-3">
        <Caption>Every agent (Sawyer has no colour: AI ink)</Caption>
        <div className="flex flex-wrap gap-2">
          {AGENTS.map((key) => <AgentNameTag key={key} agent={key} />)}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <Caption>mark="logo" · mark="none" · name only · appearance="plain"</Caption>
        <div className="flex flex-wrap items-center gap-4">
          <AgentNameTag agent="tova" mark="logo" />
          <AgentNameTag agent="christy" mark="none" />
          <AgentNameTag name="Agent" />
          <AgentNameTag agent="iris" appearance="plain" />
        </div>
      </div>
    </div>
  )
}
