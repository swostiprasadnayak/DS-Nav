'use client'

import { useState } from 'react'
import { EditableFigure, SegmentedControl, type EditableFigureSpec } from '@navanta-ai/design-system'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

const TREND_SPEC: EditableFigureSpec = {
  figureName: 'trend',
  decimalPlaces: 2,
  minimum: 0.5,
  maximum: 1.5,
  step: 0.01,
  formatValue: (value) => `×${value.toFixed(2)}`,
}
const CARTON = 12
const BUY_SPEC: EditableFigureSpec = {
  figureName: 'buy',
  decimalPlaces: 0,
  minimum: 0,
  maximum: 5000,
  step: CARTON,
  formatValue: (value) => value.toLocaleString('en-US'),
  validate: (value) => (value % CARTON === 0 ? null : `Whole cartons of ${CARTON}`),
}
const REASONS = ['Store event or promotion', 'Local knowledge', 'Weather or season', 'Other']
const ORIGINAL_TREND = 0.91

export function Trend({ isDanger, hasSpread }: { isDanger?: boolean; hasSpread?: boolean }) {
  const [trend, setTrend] = useState(ORIGINAL_TREND)
  const [spread, setSpread] = useState('mix')
  return (
    <EditableFigure
      label="FS5380"
      value={trend}
      originalValue={ORIGINAL_TREND}
      note={trend === ORIGINAL_TREND ? 'Original trend' : `Original ${TREND_SPEC.formatValue(ORIGINAL_TREND)}`}
      hint="Across its 40 stores"
      spec={TREND_SPEC}
      reasons={REASONS}
      isDanger={isDanger}
      onOpen={() => setSpread('mix')}
      fieldBeforeReason={
        hasSpread ? (
          <span className="flex flex-col" style={{ gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>Reaches the stores</span>
            <SegmentedControl
              size="sm"
              radius="md"
              fullWidth
              aria-label="How the trend reaches the stores"
              options={[
                { value: 'mix', label: 'Each in its own mix' },
                { value: 'even', label: 'Evenly' },
              ]}
              value={spread}
              onValueChange={setSpread}
            />
          </span>
        ) : undefined
      }
      onApply={(value) => setTrend(value ?? ORIGINAL_TREND)}
    />
  )
}

function Buy() {
  const [buy, setBuy] = useState(240)
  return (
    <EditableFigure
      label="FS5380"
      value={buy}
      originalValue={240}
      note="Original buy"
      hint={(value) => `${value / CARTON} cartons`}
      spec={BUY_SPEC}
      reasons={REASONS}
      onApply={(value) => setBuy(value ?? 240)}
    />
  )
}

const USAGE = `import { EditableFigure } from '@navanta-ai/design-system'

<EditableFigure
  label="FS5380"
  value={trend}
  originalValue={irisTrend}
  note="Original trend"
  hint="Across its 40 stores"
  spec={{ figureName: 'trend', decimalPlaces: 2, minimum: 0.5, maximum: 1.5, step: 0.01, formatValue: (value) => \`×\${value.toFixed(2)}\` }}
  reasons={['Store event or promotion', 'Local knowledge', 'Other']}
  onApply={(value, reason) => saveTrend(value, reason)}
/>`

export function EditableFigureDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <ComponentPreview meta={meta} hideKnobs defaultChildren="" codeTemplate={() => USAGE} renderPreview={() => <Trend />} />
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Default · isDanger · fieldBeforeReason · a carton step with a rule (validate)
        </span>
        <div className="flex flex-wrap items-start gap-12">
          <Trend />
          <Trend isDanger />
          <Trend hasSpread />
          <Buy />
        </div>
      </div>
    </div>
  )
}
