'use client'

import * as React from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'

/**
 * Previous / next through a list of records, with the position between the arrows ("3 of 7").
 * Used by Dialog (`pager`) and RecordPage (`pager`).
 */
export interface RecordPager {
  /** The open record's place in the list, from 0. */
  index: number
  /** How many records the list holds. The pager hides below 2. */
  count: number
  /** Go to the previous record. Without it, or on the first record, the arrow is off. */
  onPrevious?: () => void
  /** Go to the next record. Without it, or on the last record, the arrow is off. */
  onNext?: () => void
  /** Accessible name of the previous arrow. Default `'Previous'`. */
  previousLabel?: string
  /** Accessible name of the next arrow. Default `'Next'`. */
  nextLabel?: string
  /** The position text. Default `"3 of 7"`. */
  formatPosition?: (position: number, count: number) => string
}

const formatDefaultPosition = (position: number, count: number) => `${position} of ${count}`

/**
 * The arrows stay focusable when they are off (`aria-disabled`, not `disabled`): a keyboard user who
 * pages to the last record keeps focus on the arrow instead of losing it to the page behind.
 */
function PagerArrow({
  label,
  isOff,
  onPress,
  children,
}: {
  label: string
  isOff: boolean
  onPress?: () => void
  children: React.ReactNode
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      aria-disabled={isOff || undefined}
      onClick={isOff ? undefined : onPress}
      className={cn(isOff && 'cursor-not-allowed opacity-50 hover:bg-transparent active:scale-100')}
    >
      {children}
    </Button>
  )
}

/** The pager's controls. Renders nothing for a list of fewer than two records. */
export function RecordPagerControls({ pager, className }: { pager: RecordPager; className?: string }) {
  const {
    index,
    count,
    onPrevious,
    onNext,
    previousLabel = 'Previous',
    nextLabel = 'Next',
    formatPosition = formatDefaultPosition,
  } = pager
  if (count < 2) return null
  return (
    <div className={cn('flex shrink-0 items-center gap-0.5', className)}>
      <PagerArrow label={previousLabel} isOff={!onPrevious || index <= 0} onPress={onPrevious}>
        <CaretLeft size={14} weight="bold" aria-hidden="true" />
      </PagerArrow>
      <span
        aria-live="polite"
        aria-atomic="true"
        className="select-none whitespace-nowrap px-0.5 text-[12px] leading-[18px] tabular-nums text-muted-foreground"
      >
        {formatPosition(index + 1, count)}
      </span>
      <PagerArrow label={nextLabel} isOff={!onNext || index >= count - 1} onPress={onNext}>
        <CaretRight size={14} weight="bold" aria-hidden="true" />
      </PagerArrow>
    </div>
  )
}

/** True when the pager has something to show. */
export const isRecordPagerShown = (pager: RecordPager | undefined): pager is RecordPager =>
  pager != null && pager.count >= 2
