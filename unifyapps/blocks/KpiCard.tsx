import { KpiStatCard } from './ds'
import { defaultsOf } from './spec'
import spec from './KpiCard.props.json'

export interface KpiCardBlockProps {
  title?: string
  value?: string
  subtitle?: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  density?: 'default' | 'compact'
  isLoading?: boolean
  /** UnifyApps: emitOnClick, when the card is clicked. */
  onClick?: () => void
}

export default function KpiCardBlock(props: KpiCardBlockProps) {
  const { title, value, subtitle, change, trend, density, isLoading, onClick } = { ...defaultsOf(spec), ...props } as KpiCardBlockProps
  return (
    <KpiStatCard
      title={title ?? ''}
      value={value ?? ''}
      subtitle={subtitle || undefined}
      change={change || undefined}
      trend={trend}
      density={density}
      isLoading={isLoading}
      onClick={() => onClick?.()}
    />
  )
}
