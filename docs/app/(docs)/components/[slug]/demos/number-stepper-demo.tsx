'use client'

import { useState } from 'react'
import { NumberStepper } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

function ControlledNumberStepper({
  initialValue,
  step,
  unitSuffix,
  isDisabled,
}: {
  initialValue: string
  step: number
  unitSuffix?: string
  isDisabled?: boolean
}) {
  const [value, setValue] = useState(initialValue)
  return (
    <NumberStepper
      value={value}
      onChange={setValue}
      step={step}
      minimum={0}
      maximum={52}
      startValue={4}
      unitSuffix={unitSuffix}
      label="Target weeks of supply"
      isDisabled={isDisabled}
    />
  )
}

const STEPPER_OPTIONS_CODE = `import { NumberStepper } from '@navanta-ai/design-system'

// A multiplier: "×" before a left-aligned value, a 44px field, two decimals, 12px glyphs.
<NumberStepper
  value={trend}
  onChange={setTrend}
  step={0.01}
  minimum={0.5}
  maximum={1.5}
  decimalPlaces={2}
  valuePrefix="×"
  inputWidth={44}
  stepGlyphSize={12}
  label="Trend"
  decreaseLabel="Lower the trend by 0.01"
  increaseLabel="Raise the trend by 0.01"
  isInvalid={!isTrendValid}
  onFieldKeyDown={(event) => { if (event.key === 'Enter') apply() }}
/>

// A 32px editor field, 64px wide.
<NumberStepper value={units} onChange={setUnits} step={1} minimum={0} maximum={999} height={32} inputWidth={64} stepGlyphSize={12} label="Units" />

// In a narrow card: the field gives way first.
<NumberStepper value={units} onChange={setUnits} step={1} minimum={0} maximum={999} inputWidth={64} isFittingContainer label="Units" />`

function StepperOptions() {
  const [trend, setTrend] = useState('1.30')
  const [units, setUnits] = useState('120')
  const isTrendValid = Number(trend) >= 0.5 && Number(trend) <= 1.5
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">default</span>
        <NumberStepper value={units} onChange={setUnits} step={1} minimum={0} maximum={999} label="Units" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">prefix · 44px · 2 decimals · invalid when out of range</span>
        <NumberStepper
          value={trend}
          onChange={setTrend}
          step={0.01}
          minimum={0.5}
          maximum={1.5}
          decimalPlaces={2}
          valuePrefix="×"
          inputWidth={44}
          stepGlyphSize={12}
          label="Trend"
          decreaseLabel="Lower the trend by 0.01"
          increaseLabel="Raise the trend by 0.01"
          isInvalid={!isTrendValid}
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">32px · 64px field</span>
        <NumberStepper value={units} onChange={setUnits} step={1} minimum={0} maximum={999} height={32} inputWidth={64} stepGlyphSize={12} label="Units" />
      </div>
      <div className="flex w-[120px] flex-col gap-2">
        <span className="text-xs text-muted-foreground">fit · 120px box</span>
        <NumberStepper value={units} onChange={setUnits} step={1} minimum={0} maximum={999} inputWidth={64} isFittingContainer label="Units" />
      </div>
    </div>
  )
}

function SnappedStepper() {
  const [cartons, setCartons] = useState('30')
  return <NumberStepper value={cartons} onChange={setCartons} step={12} minimum={0} maximum={600} isSnappedToStep label="Buy" />
}

export function NumberStepperDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview
        meta={meta}
        codeTemplate={(props) =>
          `import { NumberStepper } from '@navanta-ai/design-system'\n\nconst [value, setValue] = useState('4')\n\n<NumberStepper\n  value={value}\n  onChange={setValue}\n  step={${props.step}}\n  minimum={0}\n  maximum={52}\n  unitSuffix="wks"\n  label="Target weeks of supply"${props.isDisabled ? '\n  isDisabled' : ''}\n/>`
        }
        renderPreview={(props) => (
          <ControlledNumberStepper
            key={String(props.step)}
            initialValue={Number(props.step) < 1 ? '4.0' : '4'}
            step={Number(props.step)}
            unitSuffix="wks"
            isDisabled={props.isDisabled === true}
          />
        )}
      />

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Empty · a press starts from startValue
        </span>
        <ControlledNumberStepper initialValue="" step={1} unitSuffix="wks" />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Prefix · field width · decimals · height · glyph size · invalid · fit to container
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => STEPPER_OPTIONS_CODE}
          renderPreview={() => <StepperOptions />}
        />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Step 12 from 30 · default (30 → 42) · isSnappedToStep (30 → 36, the next whole carton)
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <ControlledNumberStepper initialValue="30" step={12} />
          <SnappedStepper />
        </div>
      </div>
    </div>
  )
}
