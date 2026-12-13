"use client"
import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from '../utils/cn'

/** Where a step stands. `active` and `error` are both reached but not finished. */
export type StatusStepperStepStatus = 'completed' | 'active' | 'error' | 'pending'

export interface StatusStepperStep {
  label: string
  status: StatusStepperStepStatus
  /** A date under the label — what happened, or when it is due. */
  date?: string
  /** Items sitting at this step, shown inside an active or error ring. */
  count?: number
}

/** The icon slot's shape — any Phosphor icon fits. */
export type StatusStepperIcon = React.ComponentType<{
  size?: number
  weight?: 'duotone'
  className?: string
}>

export interface StatusStepperProps {
  /** The card's heading. */
  title?: string
  /** Optional duotone icon before the heading. */
  icon?: StatusStepperIcon
  /** The steps, first to last. */
  steps: readonly StatusStepperStep[]
  /** Shown at the heading's right as "N Item" / "N Items". */
  totalItems: number
  /** Footer content under the steps (an alert, an agent band); it supplies its own bottom edge. */
  children?: React.ReactNode
  className?: string
}

/** Node box (px): every step column is this wide, and the SVG this square. */
const NODE_SIZE = 44
const NODE_CENTER = NODE_SIZE / 2
const COMPLETED_NODE_RADIUS = 15
const RING_NODE_RADIUS = 14
/** Horizontal padding of the steps row (px) — the connectors start and end at the outer node centres. */
const STEPS_PADDING_X = 24
const STEPS_PADDING_TOP = 8
const LABEL_LINE_HEIGHT = 22

const STATUS_STEPPER_COLORS = {
  completed: '#0D9467',
  active: '#2b58a1',
  error: '#ef4444',
  pendingRing: 'var(--timeline-line)',
  nodeFill: 'white',
  countText: '#0f172a',
  label: '#1E1E1E',
  date: '#64748b',
} as const

const CARD_SHADOW = '0px 0px 1px 0px rgba(0,0,0,0.1), 0px 1px 2px 0px rgba(10,24,48,0.08)'

/** Screen-reader wording for each status; the drawing alone carries it visually. */
const STATUS_DESCRIPTION: Record<StatusStepperStepStatus, string> = {
  completed: 'completed',
  active: 'in progress',
  error: 'needs attention',
  pending: 'not started',
}

const isReached = (status: StatusStepperStepStatus) => status !== 'pending'

/**
 * The connector between two steps. Green only where the left step is genuinely
 * complete, blue where both ends are reached but the left is still running,
 * dashed grey into anything not started — "reached but not finished" is the case
 * a two-state line would hide.
 */
function connectorBorder(left: StatusStepperStepStatus, right: StatusStepperStepStatus): string {
  if (left === 'completed' && isReached(right)) return `2px solid ${STATUS_STEPPER_COLORS.completed}`
  if (isReached(left) && isReached(right)) return `2px solid ${STATUS_STEPPER_COLORS.active}`
  return `2px dashed ${STATUS_STEPPER_COLORS.pendingRing}`
}

function StatusStepperNode({ step }: { step: StatusStepperStep }) {
  if (step.status === 'completed') {
    return (
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: NODE_SIZE, height: NODE_SIZE }}
      >
        <svg
          width={NODE_SIZE}
          height={NODE_SIZE}
          viewBox={`0 0 ${NODE_SIZE} ${NODE_SIZE}`}
          fill="none"
          className="absolute inset-0"
          aria-hidden="true"
        >
          <circle cx={NODE_CENTER} cy={NODE_CENTER} r={COMPLETED_NODE_RADIUS} fill={STATUS_STEPPER_COLORS.completed} />
        </svg>
        <Check size={12} weight="bold" className="relative text-white" aria-hidden="true" />
      </div>
    )
  }

  if (step.status === 'error' || step.status === 'active') {
    const ringColor = step.status === 'error' ? STATUS_STEPPER_COLORS.error : STATUS_STEPPER_COLORS.active
    return (
      <div className="relative shrink-0" style={{ width: NODE_SIZE, height: NODE_SIZE }}>
        <svg width={NODE_SIZE} height={NODE_SIZE} viewBox={`0 0 ${NODE_SIZE} ${NODE_SIZE}`} fill="none" aria-hidden="true">
          <circle
            cx={NODE_CENTER}
            cy={NODE_CENTER}
            r={RING_NODE_RADIUS}
            stroke={ringColor}
            strokeWidth="2"
            fill={STATUS_STEPPER_COLORS.nodeFill}
          />
        </svg>
        <span
          className="absolute inset-0 flex items-center justify-center text-[12px] tracking-[0.12px]"
          style={{ color: STATUS_STEPPER_COLORS.countText }}
        >
          {step.count ?? ''}
        </span>
      </div>
    )
  }

  return (
    <div className="relative shrink-0" style={{ width: NODE_SIZE, height: NODE_SIZE }}>
      <svg width={NODE_SIZE} height={NODE_SIZE} viewBox={`0 0 ${NODE_SIZE} ${NODE_SIZE}`} fill="none" aria-hidden="true">
        <circle
          cx={NODE_CENTER}
          cy={NODE_CENTER}
          r={RING_NODE_RADIUS}
          stroke={STATUS_STEPPER_COLORS.pendingRing}
          strokeWidth="1.5"
          fill={STATUS_STEPPER_COLORS.nodeFill}
        />
      </svg>
    </div>
  )
}

/**
 * Where a tracked thing has got to, as a card: a heading with an item count,
 * then a row of 44px nodes — filled green when complete, ringed blue when
 * active or red in error (with the count of items at that step inside), a
 * hairline ring when pending — joined by connectors drawn behind the circles so
 * the run of colour stops exactly at the step reached. Labels are anchored so
 * any length stays inside the card: the first hangs right off its node, the
 * last hangs left, the rest stay centred.
 *
 * Rendered as an ordered list; each step announces its status, and the active
 * one carries `aria-current="step"`.
 */
function StatusStepper({
  title = 'Order Status',
  icon: Icon,
  steps,
  totalItems,
  children,
  className,
}: StatusStepperProps) {
  /* Every column reserves the same label height (differing heights would
     misalign the row), so the question is whether ANY step carries a date. */
  const labelLineCount = steps.some((step) => step.date) ? 2 : 1
  const labelBlockHeight = labelLineCount * LABEL_LINE_HEIGHT

  return (
    <div
      /* No bottom padding: the footer content is the card's last element and supplies its own edge. */
      className={cn('flex flex-col items-start gap-2 overflow-hidden rounded-[12px] bg-[var(--surface-base)]', className)}
      style={{ boxShadow: CARD_SHADOW }}
    >
      {/* Sized to its content (the card aligns its children to the start), so the
          count sits 12px after the title rather than at the card's far edge. */}
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-3 pt-4">
        <span className="flex items-center gap-2">
          {Icon && <Icon size={14} weight="duotone" className="size-[14px] shrink-0 text-[var(--text-primary)]" />}
          <span className="font-medium" style={{ fontSize: 14, lineHeight: 1.4, color: 'var(--text-primary)' }}>
            {title}
          </span>
        </span>
        <span className="whitespace-nowrap font-medium" style={{ fontSize: 14, lineHeight: 1.4, color: 'var(--text-primary)' }}>
          {`${totalItems} Item${totalItems === 1 ? '' : 's'}`}
        </span>
      </div>

      <div
        className="relative box-border w-full pb-4"
        style={{ paddingTop: STEPS_PADDING_TOP, paddingLeft: STEPS_PADDING_X, paddingRight: STEPS_PADDING_X }}
      >
        {/* Connectors first, behind the circles. */}
        <div
          className="absolute flex items-center"
          style={{
            top: STEPS_PADDING_TOP + NODE_CENTER,
            left: STEPS_PADDING_X + NODE_CENTER,
            right: STEPS_PADDING_X + NODE_CENTER,
            height: 0,
          }}
          aria-hidden="true"
        >
          {steps.slice(0, -1).map((step, stepIndex) => (
            <div
              key={`connector-${stepIndex}-${step.label}`}
              className="flex-1"
              style={{ height: 0, borderTop: connectorBorder(step.status, steps[stepIndex + 1].status) }}
            />
          ))}
        </div>

        <ol aria-label={title} className="relative m-0 flex w-full list-none justify-between p-0">
          {steps.map((step, stepIndex) => {
            const isFirst = stepIndex === 0
            const isLast = stepIndex === steps.length - 1
            const labelAnchor: React.CSSProperties = isFirst
              ? { left: 0, textAlign: 'left' }
              : isLast
                ? { right: 0, textAlign: 'right' }
                : { left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }
            return (
              <li
                key={`${stepIndex}-${step.label}`}
                aria-current={step.status === 'active' ? 'step' : undefined}
                className="relative flex flex-col items-center"
                style={{ width: NODE_SIZE, minHeight: NODE_SIZE + labelBlockHeight }}
              >
                <StatusStepperNode step={step} />
                <div className="absolute flex flex-col whitespace-nowrap" style={{ top: NODE_SIZE, ...labelAnchor }}>
                  <span className="text-[14px] font-normal leading-[22px]" style={{ color: STATUS_STEPPER_COLORS.label }}>
                    {step.label}
                    <span className="sr-only">{`, ${STATUS_DESCRIPTION[step.status]}`}</span>
                  </span>
                  {step.date && (
                    <span
                      className="text-[13px] leading-[1.42] tracking-[0.13px]"
                      style={{ color: STATUS_STEPPER_COLORS.date }}
                    >
                      {step.date}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      {children}
    </div>
  )
}

export { StatusStepper }
