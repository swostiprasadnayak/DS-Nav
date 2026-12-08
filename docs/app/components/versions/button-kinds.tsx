'use client'

import React from 'react'
import { Button } from '@navanta-ai/design-system'
import { GearSixIcon, PlusIcon, SparkleIcon, UploadSimpleIcon } from '@phosphor-icons/react'
import { usageCode } from '@/lib/usage-code'

/**
 * The button kinds found in the portals, all from the existing Button variants.
 * Each element is both the live preview and the source of its code in the Kind filter.
 */
const KINDS = [
  { id: 'main', label: 'Main action', variant: 'primary', element: <Button iconLeft={<PlusIcon />}>New opportunity</Button> },
  { id: 'second', label: 'Second action', variant: 'outline', element: <Button variant="outline" iconLeft={<UploadSimpleIcon />}>Upload list</Button> },
  { id: 'tool', label: 'Page tool', variant: 'ghost', element: <Button variant="ghost" iconLeft={<GearSixIcon />}>Customize</Button> },
  { id: 'ask-ai', label: 'Ask AI', variant: 'christy', element: <Button variant="christy" iconLeft={<SparkleIcon />}>Ask Mercer</Button> },
  {
    id: 'ai-question',
    label: 'AI question',
    variant: 'outline',
    element: (
      <Button variant="outline" iconLeft={<SparkleIcon weight="fill" className="text-[#8a3ffc]" />}>
        Where is revenue against plan?
      </Button>
    ),
  },
] as const

export type ButtonKindId = (typeof KINDS)[number]['id']

export const BUTTON_KINDS = KINDS.map((kind) => ({ ...kind, code: usageCode(kind.element, {}, { bare: true }) }))
