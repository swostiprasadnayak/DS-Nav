'use client'

import { useState } from 'react'
import { FormField, Input, NumberStepper, Select } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const REASONS = ['Promotion', 'Fixture change', 'Local event'] as const

export function FormFieldDemo({ meta }: { meta: ComponentMeta }) {
  const [name, setName] = useState('')
  const [reason, setReason] = useState<string>(REASONS[0])
  const [priority, setPriority] = useState('3')
  const [note, setNote] = useState('')
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { FormField, Input } from '@navanta-ai/design-system'\n\n<FormField label="Name"${props.orientation === 'horizontal' ? ' orientation="horizontal"' : ''}${props.isRequired ? ' isRequired' : ''}>\n  <Input size="md" aria-label="Name" placeholder="e.g. Holiday gifting" />\n</FormField>`
        }
        renderPreview={(props) => (
          <FormField label="Name" orientation={props.orientation === 'horizontal' ? 'horizontal' : 'vertical'} isRequired={Boolean(props.isRequired)} style={{ width: 280 }}>
            <Input size="md" aria-label="Name" placeholder="e.g. Holiday gifting" value={name} onChange={(event) => setName(event.target.value)} />
          </FormField>
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Over an Input, a Select and a Number Stepper · htmlFor · horizontal and required</span>
        <div className="grid gap-3" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr) auto' }}>
          <FormField label="Name">
            <Input size="md" aria-label="Name" placeholder="e.g. Holiday gifting" value={name} onChange={(event) => setName(event.target.value)} />
          </FormField>
          <FormField label="Reason" isLabelWrapper={false}>
            <Select value={reason} onValueChange={setReason}>
              <Select.Trigger size="md" aria-label="Reason">
                <Select.Value />
              </Select.Trigger>
              <Select.Content>
                {REASONS.map((option) => (
                  <Select.Item key={option} value={option}>
                    {option}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select>
          </FormField>
          <FormField label="Priority" isLabelWrapper={false}>
            <NumberStepper value={priority} onChange={setPriority} step={1} minimum={1} maximum={9} label="Priority" />
          </FormField>
        </div>
        <FormField label="Note (optional)" htmlFor="form-field-demo-note">
          <Input id="form-field-demo-note" size="md" value={note} placeholder="The event, the fixture, what you know" onChange={(event) => setNote(event.target.value)} />
        </FormField>
        <FormField label="Reason" orientation="horizontal" isRequired>
          <Select value={reason} onValueChange={setReason}>
            <Select.Trigger size="sm" aria-label="Reason" className="w-[200px]">
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              {REASONS.map((option) => (
                <Select.Item key={option} value={option}>
                  {option}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </FormField>
      </div>
    </div>
  )
}
