'use client'

import { useState } from 'react'
import { AiStar, RadioCardGroup, type RadioCardOption } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const SHIPPING: RadioCardOption[] = [
  { value: 'air', label: 'Ship by air', detail: 'Arrives Tue. Costs $1,240 more.' },
  { value: 'sea', label: 'Ship by sea', detail: 'Arrives in 3 weeks. No extra cost.' },
  { value: 'split', label: 'Split the order', detail: 'Half now by air, half by sea.' },
]

const AGENT_OPTIONS: RadioCardOption[] = [
  {
    value: 'move',
    label: 'Move stock from the north site',
    detail: '120 units. Covers the gap for 2 weeks.',
    badge: <AiStar size={14} variant="small" title="The agent’s pick" />,
  },
  { value: 'order', label: 'Place a rush order', detail: '$3,400 more. Arrives Fri.' },
  { value: 'wait', label: 'Wait for the next delivery', detail: 'Short for 4 days.' },
]

function Playground({ props }: { props: Record<string, string | boolean> }) {
  const [value, setValue] = useState<string | null>('sea')
  const columns = Number(props.columns) as 1 | 2 | 3
  return (
    <div style={{ width: columns === 1 ? 380 : 680 }}>
      <RadioCardGroup
        label="How to ship"
        options={SHIPPING}
        value={value}
        onChange={setValue}
        columns={columns}
        tone={props.tone === 'ai' ? 'ai' : 'neutral'}
        disabled={Boolean(props.disabled)}
        error={typeof props.error === 'string' && props.error !== '' ? props.error : undefined}
      />
    </div>
  )
}

function AgentGroup() {
  const [value, setValue] = useState<string | null>('move')
  return (
    <div className="w-[380px]">
      <RadioCardGroup label="Cover the gap" options={AGENT_OPTIONS} value={value} onChange={setValue} tone="ai" />
    </div>
  )
}

function NothingPicked() {
  const [value, setValue] = useState<string | null>(null)
  return (
    <div className="w-[380px]">
      <RadioCardGroup label="How to ship" options={SHIPPING} value={value} onChange={setValue} />
    </div>
  )
}

const USAGE = `import { RadioCardGroup } from '@navanta-ai/design-system'

<RadioCardGroup
  label="How to ship"
  options={[
    { value: 'air', label: 'Ship by air', detail: 'Arrives Tue. Costs $1,240 more.' },
    { value: 'sea', label: 'Ship by sea', detail: 'Arrives in 3 weeks. No extra cost.' },
  ]}
  value={shipBy}
  onChange={setShipBy}
/>`

export function RadioCardGroupDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        defaultChildren=""
        codeTemplate={() => USAGE}
        renderPreview={(props) => <Playground props={props} />}
      />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          tone · ai, the agent’s pick starred
        </span>
        <AgentGroup />
      </div>
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Nothing picked yet</span>
        <NothingPicked />
      </div>
    </div>
  )
}
