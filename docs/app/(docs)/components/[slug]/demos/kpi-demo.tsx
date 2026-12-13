'use client'

import { useState } from 'react'
import { KpiBreakdownCard, KpiGrid, KpiProgressCard, KpiStatCard, NumberStepper } from '@navanta-ai/design-system'
import { ArrowCounterClockwise } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

type Variant = 'stat' | 'progress' | 'breakdown'
type Trend = 'up' | 'down' | 'neutral'
type ProgressColor =
  | 'brand'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'info'

const escapeForTemplate = (value: string) => value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
const FIGMA_DESTRUCTIVE_GRADIENT =
  'linear-gradient(to left, #DE1010 0%, rgba(222,16,16,0.4) 17.788%, rgba(222,16,16,0.4) 100%)'
const tokenForColor = (color: ProgressColor) => {
  if (color === 'brand') return 'primary'
  return color
}
const tokenGradient = (token: string) =>
  `linear-gradient(to left, var(--${token}) 0%, color-mix(in srgb, var(--${token}) 40%, transparent) 17.788%, color-mix(in srgb, var(--${token}) 40%, transparent) 100%)`
const progressGradientFor = (color: ProgressColor) =>
  color === 'destructive' ? FIGMA_DESTRUCTIVE_GRADIENT : tokenGradient(tokenForColor(color))

/** A soft brand-tint border for the compact fact cards (falls back where the token is undefined). */
const FACT_CARD_BORDER_COLOR = 'var(--color-iris-200, #DECDFF)'

const UNIT_AND_COLUMNS_CODE = `import { KpiBreakdownCard, KpiGrid } from '@navanta-ai/design-system'

// One column on phones, two from sm, five from xl.
<KpiGrid columns={{ base: 1, sm: 2, xl: 5 }}>
  <KpiBreakdownCard title="Open orders" value="18" />
  <KpiBreakdownCard title="Stores waiting" value="5" valueUnit="stores" subtitle="Approved, not yet shipped" />
  <KpiBreakdownCard title="Tiers covered" value="3" valueUnit="of 4" />
  …
</KpiGrid>`

const COMPACT_SLOTS_CODE = `import { KpiBreakdownCard, KpiGrid, NumberStepper } from '@navanta-ai/design-system'

<KpiGrid columns={3} responsive={false} gap="compact">
  // The next figure in a colour of your own, with a caption under the pair.
  <KpiBreakdownCard
    density="compact"
    title="Weeks of supply"
    value="4.2 wks"
    valueNext="6.0 wks"
    valueNextColor="var(--color-iris-700, #59349c)"
    nextCaption="Once the transfer lands"
  />
  // A control in place of the value, and a reset link at the label row's end.
  <KpiBreakdownCard
    density="compact"
    title="Trend"
    value={trend}
    subtitle="Sales against forecast"
    headerAside={<button onClick={resetTrend}>Original</button>}
    valueSlot={<NumberStepper value={trend} onChange={setTrend} step={0.05} minimum={0.5} maximum={2} decimalPlaces={2} valuePrefix="×" inputWidth={44} stepGlyphSize={12} label="Trend" />}
  />
</KpiGrid>`

function TrendFigureCard() {
  const [trend, setTrend] = useState('1.10')
  return (
    <KpiBreakdownCard
      density="compact"
      borderColor={FACT_CARD_BORDER_COLOR}
      title="Trend"
      value={trend}
      subtitle="Sales against forecast"
      headerAside={
        trend !== '1.00' ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--text-link)] hover:underline"
            onClick={() => setTrend('1.00')}
          >
            <ArrowCounterClockwise size={12} weight="bold" aria-hidden="true" />
            Original
          </button>
        ) : undefined
      }
      valueSlot={
        <NumberStepper
          value={trend}
          onChange={setTrend}
          step={0.05}
          minimum={0.5}
          maximum={2}
          decimalPlaces={2}
          valuePrefix="×"
          inputWidth={44}
          stepGlyphSize={12}
          label="Trend"
        />
      }
    />
  )
}

const COMPACT_FACT_CARDS_CODE = `import { KpiBreakdownCard, KpiGrid } from '@navanta-ai/design-system'

const FACT_CARD_BORDER_COLOR = 'var(--color-iris-200, #DECDFF)'

// Five small fact cards on one row that never collapses: 8px padding, 1px tinted border, no shadow.
<KpiGrid columns={5} responsive={false} gap="compact">
  <KpiBreakdownCard density="compact" borderColor={FACT_CARD_BORDER_COLOR} title="Net requirement" value="1,240 units" />
  <KpiBreakdownCard density="compact" borderColor={FACT_CARD_BORDER_COLOR} title="To send" value="960" valueNext="1,240" />
  <KpiBreakdownCard density="compact" borderColor={FACT_CARD_BORDER_COLOR} title="Target WOS" value="6.0 wks" subtitle="SS 2 + LT 3 + RP 1" />
  <KpiBreakdownCard density="compact" borderColor={FACT_CARD_BORDER_COLOR} title="Open PO" value="PO-2041" onValueClick={openPurchaseOrder} />
  <KpiBreakdownCard density="compact" borderColor={FACT_CARD_BORDER_COLOR} title="DC available" value="3,400 units" isLoading />
</KpiGrid>`

const OPENS_AND_AI_CODE = `import { KpiBreakdownCard, KpiGrid, KpiStatCard } from '@navanta-ai/design-system'

<KpiGrid columns={4}>
  // The whole card opens a list or panel: a button named "Need review: 24".
  <KpiStatCard title="Need review" value="24" change="+3 vs last week" trend="down" onOpen={openReviewList} />
  // The whole card goes to a page: a link. onOpen runs first, so the app can route itself.
  <KpiBreakdownCard
    title="Returned"
    value="7"
    subtitle="4 waiting · 3 ready"
    href="/returns"
    onOpen={(event) => { event.preventDefault(); router.push('/returns') }}
  />
  // Help about the number sits beside it; Tab reaches it.
  <KpiBreakdownCard title="Stores waiting" value="5" valueUnit="stores" info="Approved, not yet shipped" infoPlacement="value" />
  // A figure an agent produced.
  <KpiBreakdownCard title="Auto-cleared" value="1,148" subtitle="89% with no human touch" isAiAttributed onOpen={openAutoCleared} />
</KpiGrid>`

export function KpiDemo({ meta }: { meta: ComponentMeta }) {
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      codeTemplate={(props) => {
        const variant = (props.variant as Variant) || 'stat'
        const trend = (props.trend as Trend) || 'up'
        const isLoading = props.loading === true
        const showInfo =
          typeof props.showInfo === 'boolean'
            ? props.showInfo
            : typeof props.showIcon === 'boolean'
              ? props.showIcon
              : true
        const label = ((props.label as string) || 'Open Orders').trim() || 'Open Orders'
        const number = ((props.number as string) || '18').trim() || '18'
        const rawPercentage = ((props.percentage as string) || '78.5').trim() || '78.5'
        const rawCardWidth = ((props.cardWidth as string) || '320').trim() || '320'
        const parsedCardWidth = Number.parseInt(rawCardWidth, 10)
        const cardWidth = Number.isFinite(parsedCardWidth)
          ? Math.min(320, Math.max(220, parsedCardWidth))
          : 320
        const progressColor = (props.progressColor as ProgressColor) || 'destructive'
        const parsedPercentage = Number.parseFloat(rawPercentage)
        const percentageValue = Number.isFinite(parsedPercentage)
          ? Math.min(100, Math.max(0, parsedPercentage))
          : 78.5
        const safeLabel = escapeForTemplate(label)
        const safeNumber = escapeForTemplate(number)
        const safePercentage = escapeForTemplate(rawPercentage)
        const safeProgressGradient = escapeForTemplate(progressGradientFor(progressColor))
        const changeLabel =
          trend === 'down' ? '-3 vs last month' : trend === 'neutral' ? '0 vs last month' : '+3 vs last month'
        if (variant === 'progress') {
          // KpiProgressCard renders the standard info icon itself — just pass `info`.
          return `import { KpiProgressCard } from '@navanta-ai/design-system'

const progressGradient = "${safeProgressGradient}"

export default function Example() {
  return (
    <KpiProgressCard
      title="${safeLabel}"
      value="${safeNumber}"
      subtitle="${safePercentage}% of $1M credit limit used"
      progress={${percentageValue}}
      progressGradient={progressGradient}${showInfo ? '\n      info="More info"' : ''}${isLoading ? '\n      isLoading' : ''}
    />
  )
}`
        }

        if (variant === 'breakdown') {
          // KpiBreakdownCard renders the standard info icon itself — just pass `info`.
          return `import { KpiBreakdownCard } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <KpiBreakdownCard
      title="${safeLabel}"
      value="${safeNumber}"
      subtitle="32 DOS · 12 SS · 3 service level"${showInfo ? '\n      info="More info"' : ''}${isLoading ? '\n      isLoading' : ''}
    />
  )
}`
        }

        // KpiStatCard renders the standard info icon itself — just pass `info`.
        return `import { KpiStatCard } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <KpiStatCard
      title="${safeLabel}"
      value="${safeNumber}"
      change="${changeLabel}"
      trend="${trend}"${showInfo ? '\n      info="More info"' : ''}${isLoading ? '\n      isLoading' : ''}
    />
  )
}`
      }}
      renderPreview={(props) => {
        const variant = (props.variant as Variant) || 'stat'
        const trend = (props.trend as Trend) || 'up'
        const isLoading = props.loading === true
        const showInfo =
          typeof props.showInfo === 'boolean'
            ? props.showInfo
            : typeof props.showIcon === 'boolean'
              ? props.showIcon
              : true
        const label = ((props.label as string) || 'Open Orders').trim() || 'Open Orders'
        const number = ((props.number as string) || '18').trim() || '18'
        const rawPercentage = ((props.percentage as string) || '78.5').trim() || '78.5'
        const rawCardWidth = ((props.cardWidth as string) || '320').trim() || '320'
        const parsedCardWidth = Number.parseInt(rawCardWidth, 10)
        const cardWidth = Number.isFinite(parsedCardWidth)
          ? Math.min(320, Math.max(220, parsedCardWidth))
          : 320
        const progressColor = (props.progressColor as ProgressColor) || 'destructive'
        const parsedPercentage = Number.parseFloat(rawPercentage)
        const percentageValue = Number.isFinite(parsedPercentage)
          ? Math.min(100, Math.max(0, parsedPercentage))
          : 78.5
        const progressGradient = progressGradientFor(progressColor)

        return (
          <div className="w-full max-w-[680px]">
            <div style={{ width: `${cardWidth}px`, maxWidth: '100%' }}>
              {variant === 'breakdown' ? (
                <KpiBreakdownCard
                  className="max-w-none"
                  title={label}
                  value={number}
                  subtitle="32 DOS · 12 SS · 3 service level"
                  info={showInfo ? 'More info' : undefined}
                  isLoading={isLoading}
                />
              ) : variant === 'progress' ? (
                <KpiProgressCard
                  className="max-w-none"
                  title={label}
                  value={number}
                  subtitle={`${rawPercentage}% of $1M credit limit used`}
                  progress={percentageValue}
                  progressGradient={progressGradient}
                  info={showInfo ? 'More info' : undefined}
                  isLoading={isLoading}
                />
              ) : (
                <KpiStatCard
                  className="max-w-none"
                  title={label}
                  value={number}
                  change={trend === 'down' ? '-3 vs last month' : trend === 'neutral' ? '0 vs last month' : '+3 vs last month'}
                  trend={trend}
                  info={showInfo ? 'More info' : undefined}
                  isLoading={isLoading}
                />
              )}
            </div>
          </div>
        )
      }}
    />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Compact density · value → next · value link · fixed KpiGrid columns
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => COMPACT_FACT_CARDS_CODE}
          renderPreview={() => (
            <div className="w-full max-w-[760px]">
              <KpiGrid columns={5} responsive={false} gap="compact">
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="Net requirement"
                  value="1,240 units"
                />
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="To send"
                  value="960"
                  valueNext="1,240"
                />
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="Target WOS"
                  value="6.0 wks"
                  subtitle="SS 2 + LT 3 + RP 1"
                />
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="Open PO"
                  value="PO-2041"
                  onValueClick={() => undefined}
                />
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="DC available"
                  value="3,400 units"
                  isLoading
                />
              </KpiGrid>
            </div>
          )}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Unit after the figure · columns per breakpoint
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => UNIT_AND_COLUMNS_CODE}
          renderPreview={() => (
            <div className="w-full">
              <KpiGrid columns={{ base: 1, sm: 2, xl: 5 }}>
                <KpiBreakdownCard title="Open orders" value="18" subtitle="Plain figure (default)" />
                <KpiBreakdownCard title="Stores waiting" value="5" valueUnit="stores" subtitle="Approved, not yet shipped" />
                <KpiBreakdownCard title="Tiers covered" value="3" valueUnit="of 4" />
                <KpiBreakdownCard title="Lines short" value="42" valueUnit="lines" />
                <KpiBreakdownCard title="Units short" value="1,206" valueUnit="units" />
              </KpiGrid>
            </div>
          )}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Compact · next colour and caption · label-row aside · value slot
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => COMPACT_SLOTS_CODE}
          renderPreview={() => (
            <div className="w-full max-w-[760px]">
              <KpiGrid columns={3} responsive={false} gap="compact">
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="Weeks of supply"
                  value="4.2 wks"
                  valueNext="6.0 wks"
                  subtitle="Default next colour"
                />
                <KpiBreakdownCard
                  density="compact"
                  borderColor={FACT_CARD_BORDER_COLOR}
                  title="Weeks of supply"
                  value="4.2 wks"
                  valueNext="6.0 wks"
                  valueNextColor="var(--color-iris-700, #59349c)"
                  nextCaption="Once the transfer lands"
                />
                <TrendFigureCard />
              </KpiGrid>
            </div>
          )}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Whole card opens · as a link · info beside the value · AI-attributed
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => OPENS_AND_AI_CODE}
          renderPreview={() => (
            <div className="w-full">
              <KpiGrid columns={4}>
                <KpiStatCard title="Need review" value="24" change="+3 vs last week" trend="down" onOpen={() => undefined} />
                <KpiBreakdownCard
                  title="Returned"
                  value="7"
                  subtitle="4 waiting · 3 ready"
                  href="#returned"
                  onOpen={(event) => event.preventDefault()}
                />
                <KpiBreakdownCard
                  title="Stores waiting"
                  value="5"
                  valueUnit="stores"
                  info="Approved, not yet shipped"
                  infoPlacement="value"
                />
                <KpiBreakdownCard
                  title="Auto-cleared"
                  value="1,148"
                  subtitle="89% with no human touch"
                  isAiAttributed
                  onOpen={() => undefined}
                />
              </KpiGrid>
            </div>
          )}
        />
      </div>
    </div>
  )
}
