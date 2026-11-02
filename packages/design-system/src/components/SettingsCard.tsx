"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

export interface SettingsCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** A 16px glyph before the title. */
  icon: React.ReactNode
  /** The card's heading (an `<h3>`): 14/600/22. */
  title: React.ReactNode
  /** One 12/18 line under the title, in the secondary colour. */
  subtitle: React.ReactNode
  /** A control at the header's right end, e.g. an edit button. */
  action?: React.ReactNode
  /** A quiet 12/18 note in a grey band at the card's foot. */
  footer?: React.ReactNode
  /** The card's body: usually `SettingsRow`s. */
  children: React.ReactNode
}

/**
 * A card of settings: a header (icon, title over a subtitle, an optional action
 * at the right), the rows, and an optional note in a grey band at its foot.
 * 12px corners, a hairline edge, no shadow.
 */
const SettingsCard = React.forwardRef<HTMLElement, SettingsCardProps>(
  ({ icon, title, subtitle, action, footer, children, className, ...props }, ref) => (
    <section ref={ref} className={cn('ds-settings-card', className)} {...props}>
      <header className="ds-settings-card__header">
        <div className="flex items-start" style={{ gap: 10 }}>
          <span className="ds-settings-card__icon">{icon}</span>
          <div className="flex flex-col">
            <h3 className="ds-settings-card__title">{title}</h3>
            <p className="ds-settings-card__subtitle">{subtitle}</p>
          </div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      {children}
      {footer && <div className="ds-settings-card__footer">{footer}</div>}
    </section>
  ),
)
SettingsCard.displayName = 'SettingsCard'

export interface SettingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The setting's name, in a 230px column. */
  name: React.ReactNode
  /** What it does: 12/18, secondary colour, filling the middle. */
  description: React.ReactNode
  /** The value or controls at the right end, 12px apart. */
  children: React.ReactNode
}

/** One setting in a `SettingsCard`: name · description · value, at least 52px high, on a hairline. */
const SettingsRow = React.forwardRef<HTMLDivElement, SettingsRowProps>(
  ({ name, description, children, className, ...props }, ref) => (
    <div ref={ref} className={cn('ds-settings-row', className)} {...props}>
      <div className="ds-settings-row__name">
        <span style={{ fontSize: 14 }}>{name}</span>
      </div>
      <div className="ds-settings-row__description">{description}</div>
      <div className="flex shrink-0 items-center" style={{ gap: 12 }}>
        {children}
      </div>
    </div>
  ),
)
SettingsRow.displayName = 'SettingsRow'

export type ValueChipProps = React.HTMLAttributes<HTMLSpanElement>

/** A setting's value in read mode: a 32px chip, at least 78px wide, on a quiet fill with a hairline edge, in 13px tabular figures. */
const ValueChip = React.forwardRef<HTMLSpanElement, ValueChipProps>(({ className, ...props }, ref) => (
  <span ref={ref} className={cn('ds-value-chip', className)} {...props} />
))
ValueChip.displayName = 'ValueChip'

export { SettingsCard, SettingsRow, ValueChip }
