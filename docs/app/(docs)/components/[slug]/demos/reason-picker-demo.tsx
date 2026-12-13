'use client'

import { useState } from 'react'
import { Button, ReasonPicker, getPickedReason } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const REJECT_REASONS = ['Price too high', 'Supplier can’t meet the date', 'Already covered', 'Other']

function Playground({ props }: { props: Record<string, string | boolean> }) {
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')
  return (
    <div className="w-[320px]">
      <ReasonPicker
        reasons={REJECT_REASONS}
        value={reason}
        onChange={setReason}
        note={note}
        onNoteChange={setNote}
        isRequired={Boolean(props.isRequired)}
        disabled={Boolean(props.disabled)}
        error={typeof props.error === 'string' && props.error !== '' ? props.error : undefined}
      />
    </div>
  )
}

/** In a park step: Park stays off until the reason is complete. */
function WithConfirm() {
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')
  const [parked, setParked] = useState('')
  const picked = getPickedReason(reason, note)
  return (
    <div className="flex w-[320px] flex-col gap-3">
      <ReasonPicker
        label="Why park it"
        reasons={['Waiting on the supplier', 'Customer asked to wait', 'Other']}
        value={reason}
        onChange={setReason}
        note={note}
        onNoteChange={setNote}
        isRequired
      />
      <span className="flex items-center justify-end gap-2">
        {parked && <span className="mr-auto text-xs text-muted-foreground">Parked: {parked}</span>}
        <Button size="sm" variant="outline" onClick={() => { setReason(''); setNote(''); setParked('') }}>
          Cancel
        </Button>
        <Button size="sm" disabled={picked === ''} onClick={() => setParked(picked)}>
          Park
        </Button>
      </span>
    </div>
  )
}

const USAGE = `import { ReasonPicker, getPickedReason } from '@navanta-ai/design-system'

<ReasonPicker
  reasons={['Price too high', 'Already covered', 'Other']}
  value={reason}
  onChange={setReason}
  note={note}
  onNoteChange={setNote}
  isRequired
/>
<Button disabled={getPickedReason(reason, note) === ''}>Reject</Button>`

export function ReasonPickerDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} defaultChildren="" codeTemplate={() => USAGE} renderPreview={(props) => <Playground props={props} />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          With a confirm held until the reason is complete
        </span>
        <WithConfirm />
      </div>
    </div>
  )
}
