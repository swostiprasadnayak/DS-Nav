'use client'

import React from 'react'
import { Button, SettingsCard, SettingsRow, ValueChip } from '@navanta-ai/design-system'
import { GearSix } from '@phosphor-icons/react'
import type { ComponentDemos } from './types'

const Fit = ({ children, s = 0.5, h = 260 }: { children: React.ReactNode; s?: number; h?: number }) => (
  <div className="relative overflow-hidden" style={{ width: 620 * s, height: h * s }}>
    <div className="absolute left-0 top-0 w-[620px] origin-top-left" style={{ transform: `scale(${s})` }}>{children}</div>
  </div>
)
const Card = ({ name = 'Safety stock', desc = 'Days of cover we keep', edit = 'Edit reorder rules', footer = true }: { name?: string; desc?: string; edit?: string; footer?: boolean }) => (
  <SettingsCard
    icon={<GearSix size={16} />}
    title="Reorder rules"
    subtitle="When we buy more"
    action={<Button size="sm" variant="outline" aria-label={edit} tabIndex={-1}>Edit</Button>}
    footer={footer ? 'Changed by J. Smith, 2 May' : undefined}
  >
    <SettingsRow name={name} description={desc}><ValueChip>14 days</ValueChip></SettingsRow>
    <SettingsRow name="Review cycle" description="How often we check"><ValueChip>7 days</ValueChip></SettingsRow>
  </SettingsCard>
)

const Hears = ({ text }: { text: string }) => <p className="mt-1.5 text-xs text-muted-foreground">Screen reader: “{text}”</p>

export const settingsCardDemos: ComponentDemos = {
  guide: [{ do: <Fit><Card /></Fit>, dont: <Fit><Card name="The number of days of safety stock cover that we always keep on hand" desc="Days" /></Fit> }],
  a11y: [{
    do: <div><Fit><Card /></Fit><Hears text="Edit reorder rules, button" /></div>,
    dont: <div><Fit><Card edit="Edit" /></Fit><Hears text="Edit, button" /></div>,
  }],
  anatomy: [
    {
      height: 340,
      markers: [
        { target: '[data-anatomy] .ds-settings-card__header > div:first-child', side: 'left' },
        { target: '[data-anatomy] .ds-settings-card__header button', side: 'right' },
        { target: '[data-anatomy] .ds-settings-row:first-of-type .ds-settings-row__name', side: 'left' },
        { target: '[data-anatomy] .ds-settings-row:first-of-type .ds-settings-row__description', side: 'top' },
        { target: '[data-anatomy] .ds-settings-row:first-of-type .ds-value-chip', side: 'right' },
      ],
      view: <div data-anatomy className="w-[470px]"><Card /></div>,
    },
  ],
  preview: <Fit s={0.28}><Card /></Fit>,
}
