'use client'

import React from 'react'
import { Watch, Package, Fan, CalendarCheck, ArrowsLeftRight, Cube, Stack, Hourglass, Sparkle } from '@phosphor-icons/react'

type Icon = React.ComponentType<{ size?: number; weight?: 'duotone' | 'regular' | 'fill'; color?: string }>

/** V2 — a product picture on a soft square tile. */
export function AvatarProductTile({ icon: I, color = '#a07d2c', size = 48 }: { icon: Icon; color?: string; size?: number }) {
  return (
    <span className="inline-flex items-center justify-center rounded-xl border border-[#e8e8e8] bg-gradient-to-b from-white to-[#f1f1f1] shadow-[0_1px_2px_rgba(0,0,0,0.08)]" style={{ width: size, height: size }}>
      <I size={size * 0.62} weight="duotone" color={color} />
    </span>
  )
}

/** V3 — any avatar with a small icon or flag badge on its bottom-right corner. */
export function AvatarCornerBadge({ children, badge }: { children: React.ReactNode; badge: React.ReactNode }) {
  return (
    <span className="relative inline-flex">
      {children}
      <span className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#f4f4f4] text-[13px] shadow-sm">{badge}</span>
    </span>
  )
}

/** V4 — a plain outline icon on a grey square, for categories and actions. */
export function AvatarIconTile({ icon: I, size = 40 }: { icon: Icon; size?: number }) {
  return (
    <span className="inline-flex items-center justify-center rounded-lg bg-[#f2f2f2] text-[#525252]" style={{ width: size, height: size }}>
      <I size={size * 0.5} />
    </span>
  )
}

const row = 'flex flex-wrap items-center gap-4'
export function AvatarV2Demo() {
  return <div className={row}><AvatarProductTile icon={Watch} /><AvatarProductTile icon={Watch} color="#b0566a" /><AvatarProductTile icon={Fan} color="#7d6a45" /><AvatarProductTile icon={Package} color="#a0784a" /></div>
}
export function AvatarV3Demo() {
  return (
    <div className={row}>
      <AvatarCornerBadge badge="🇨🇳"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5e9f7] text-[15px] font-medium text-[#3b4a7a]">HF</span></AvatarCornerBadge>
      <AvatarCornerBadge badge={<CalendarCheck size={13} />}><AvatarProductTile icon={Watch} color="#8d8d8d" /></AvatarCornerBadge>
    </div>
  )
}
export function AvatarV4Demo() {
  return <div className={row}>{[ArrowsLeftRight, Cube, Stack, Hourglass, Sparkle].map((I, i) => <AvatarIconTile key={i} icon={I} />)}</div>
}
