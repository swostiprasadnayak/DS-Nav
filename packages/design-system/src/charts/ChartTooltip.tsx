import type { CSSProperties, ReactNode } from 'react'
import { ChartColor } from './chart-colors'
import {
  ChartTooltipVariant,
  type ChartTooltipContext,
  type ChartTooltipEntry,
  type ChartTooltipOptions,
} from './chart-types'

const TABULAR_NUMBERS: CSSProperties = { fontVariantNumeric: 'tabular-nums' }
const MISSING_VALUE_TEXT = '—'

const CARD_STYLE_BY_VARIANT: Record<ChartTooltipVariant, CSSProperties> = {
  [ChartTooltipVariant.Light]: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: '8px 10px',
    fontSize: 12,
    borderRadius: 8,
    background: 'var(--chart-tooltip-surface)',
    border: '1px solid var(--chart-tooltip-border)',
    boxShadow: 'var(--chart-tooltip-shadow)',
  },
  [ChartTooltipVariant.Dark]: {
    padding: '8px 10px',
    fontSize: 12,
    borderRadius: 8,
    background: 'var(--chart-tooltip-inverse-surface)',
    boxShadow: 'var(--chart-tooltip-inverse-shadow)',
  },
}

export type ChartTooltipCardProps = {
  /** Default: `ChartTooltipVariant.Light`. */
  variant?: ChartTooltipVariant
  children: ReactNode
}

/** The tooltip's shell: the card a custom `renderContent` can wrap its own lines in. */
export function ChartTooltipCard({ variant = ChartTooltipVariant.Light, children }: ChartTooltipCardProps) {
  return <div style={CARD_STYLE_BY_VARIANT[variant]}>{children}</div>
}

function Swatch({ color }: { color: string }) {
  return <span aria-hidden style={{ width: 10, height: 10, borderRadius: 2, flexShrink: 0, background: color }} />
}

function defaultEntryText<Row>(entry: ChartTooltipEntry<Row>): string {
  return `${entry.name} ${entry.value ?? MISSING_VALUE_TEXT}`
}

type DefaultTooltipBodyProps<Row> = {
  context: ChartTooltipContext<Row>
  options: ChartTooltipOptions<Row>
}

/** The family's default tooltip: a title and one line per shown series. */
export function DefaultTooltipBody<Row>({ context, options }: DefaultTooltipBodyProps<Row>) {
  const variant = options.variant ?? ChartTooltipVariant.Light
  const isDark = variant === ChartTooltipVariant.Dark
  const shouldShowSwatches = options.showSwatches ?? isDark
  const formatEntry = options.formatEntry ?? defaultEntryText
  const entries = options.isEntryShown ? context.entries.filter(options.isEntryShown) : context.entries
  if (entries.length === 0) return null
  const title = options.formatTitle ? options.formatTitle(context) : context.category

  if (isDark) {
    return (
      <ChartTooltipCard variant={variant}>
        <div style={{ color: 'var(--chart-tooltip-inverse-title)', marginBottom: 4 }}>{title}</div>
        {entries.map((entry) => (
          <div key={entry.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            {shouldShowSwatches && <Swatch color={entry.color} />}
            <span style={{ color: 'var(--chart-tooltip-inverse-text)' }}>{formatEntry(entry)}</span>
          </div>
        ))}
      </ChartTooltipCard>
    )
  }

  return (
    <ChartTooltipCard variant={variant}>
      <span style={{ fontWeight: 600, color: ChartColor.TextStrong }}>{title}</span>
      {entries.map((entry) => (
        <span
          key={entry.dataKey}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: ChartColor.TextStrong, ...TABULAR_NUMBERS }}
        >
          {shouldShowSwatches && <Swatch color={entry.color} />}
          {formatEntry(entry)}
        </span>
      ))}
    </ChartTooltipCard>
  )
}
