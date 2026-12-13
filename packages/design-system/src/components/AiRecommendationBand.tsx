"use client"
import * as React from 'react'
import { ArrowCounterClockwise, CaretDown, Check, PencilSimple } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'

/** Size of the footer buttons' glyphs (px). */
const ACTION_ICON_SIZE = 14
/** Size of the "Why?" toggle's caret (px). */
const REASONS_CARET_SIZE = 12
/** The footer's caption before the action, unless told otherwise. */
const DEFAULT_RECOMMENDATION_LABEL = 'Recommended action'
/** The undo button's text, unless told otherwise. */
const DEFAULT_UNDO_LABEL = 'Undo'

/**
 * Whose turn the footer says it is: `ask` (the default) asks the reader to act,
 * in the AI lavender; `hold` waits on someone else (an approver, a supplier), in
 * red; `quiet` asks nothing for now, in grey. The read above keeps its tint.
 */
export type AiRecommendationBandTone = 'ask' | 'hold' | 'quiet'

/** Take a different figure than the recommendation: a button that opens a panel replacing the footer. */
export interface AiRecommendationBandOverride {
  /** The button's text ("Override"). Empty: no button — the panel opens from one of the caller's own. */
  label?: string
  /** Open, the panel replaces the whole footer (two live ways to commit two figures would contradict each other). */
  isOpen: boolean
  onOpen: () => void
  /** The override form, on the base surface. */
  panel: React.ReactNode
}

export interface AiRecommendationBandProps {
  /** The agent's mark before the title (16px). */
  leading?: React.ReactNode
  /** The heading's words: "<agent> Summary". Shown when there is a `summary` or an `aside`. */
  title?: React.ReactNode
  /** What the agent found, as one paragraph in its own voice. */
  summary?: React.ReactNode
  /** At the right of the heading line (a link to the figures' history). */
  aside?: React.ReactNode
  /** Drawn under the summary (a progress track). */
  belowSummary?: React.ReactNode
  /** The fact the argument turns on (a revised date), under the paragraph. */
  meta?: React.ReactNode
  /**
   * The figures the decision turns on, as cards under the paragraph. A figure the
   * move would change reads "value → next": `KpiBreakdownCard density="compact"`
   * with `valueNext` (and `valueNextColor="var(--ai-ink)"`).
   */
  facts?: React.ReactNode
  /**
   * The reasons behind the read, one short line each, behind a "Why? · 3 reasons"
   * toggle in the heading. Closed by default. None: no toggle.
   */
  reasons?: React.ReactNode[]
  /** The toggle's text. Default "Why? · N reasons". */
  reasonsLabel?: string
  /** Start with the reasons shown. Default false. */
  defaultReasonsOpen?: boolean
  /** Whose turn the footer says it is: ask (lavender), hold (red), quiet (grey). Default "ask". */
  tone?: AiRecommendationBandTone
  /**
   * No tinted container round the read and its figures — they sit on the page,
   * 1px in from the sides; the footer keeps its own fill. Default false.
   */
  isBare?: boolean
  /** The move, named ("Commit 40 days"). Without one the band has no footer. */
  actionLine?: React.ReactNode
  /** How sure the agent is, 0–100, stated in the footer's caption. */
  confidencePercent?: number
  /**
   * The move is made already: the caption states the confidence alone (nothing
   * without one), not a recommendation. Default false.
   */
  isDecided?: boolean
  /** The footer's caption before the confidence. Default "Recommended action". */
  recommendationLabel?: string
  /** The confirm button's text; none, no button (nothing to confirm). */
  confirmLabel?: string
  onConfirm?: () => void
  /** Take a different figure: a button before the others and the panel it opens. */
  override?: AiRecommendationBandOverride
  /** Anything else the footer offers, between the override and the confirm buttons. */
  secondaryActions?: React.ReactNode
  /**
   * Take the move back. Shown only once `isDecided`, as an outline button in the
   * confirm's place (there is nothing left to confirm).
   */
  onUndo?: () => void
  /** The undo button's text. Default "Undo". */
  undoLabel?: string
  /** Extra class on the band. */
  className?: string
}

/** The caption over the action line: the recommendation and the confidence behind it, or the confidence alone once decided. */
function recommendationCaption({
  isDecided,
  confidencePercent,
  recommendationLabel,
}: {
  isDecided: boolean
  confidencePercent?: number
  recommendationLabel: string
}): string | null {
  const confidenceText = confidencePercent === undefined ? null : `Confidence ${confidencePercent}%`
  if (isDecided) return confidenceText
  return confidenceText ? `${recommendationLabel} · ${confidenceText}` : recommendationLabel
}

/** The toggle's text: "Why? · 1 reason", "Why? · 3 reasons". */
function reasonsToggleText(count: number): string {
  return `Why? · ${count} ${count === 1 ? 'reason' : 'reasons'}`
}

/**
 * An AI agent's read and the one move it recommends, in one band: a lavender
 * panel with the agent's heading, its finding as prose, the reasons behind it
 * (behind a "Why?" toggle) and the figures, over a gradient footer naming the
 * move, the confidence behind it and the buttons that take it (the christy
 * confirm), change it (an override panel that replaces the footer), undo it once
 * made, or do something else. Without an `actionLine` the band is a read with
 * no footer. `tone` turns the footer red (a hold) or grey (nothing asked).
 *
 * Colours are theme hooks over the AI tokens: `--ai-recommendation-band-background`
 * (`--ai-surface`), `--ai-recommendation-band-footer-background` (`--ai-surface`
 * to `--ai-surface-strong`), `--ai-recommendation-band-caption-color` (`--ai-ink`),
 * `--ai-recommendation-band-heading-color` (`--foreground`).
 */
function AiRecommendationBand({
  leading,
  title,
  summary,
  aside,
  belowSummary,
  meta,
  facts,
  reasons,
  reasonsLabel,
  defaultReasonsOpen = false,
  tone = 'ask',
  isBare = false,
  actionLine,
  confidencePercent,
  isDecided = false,
  recommendationLabel = DEFAULT_RECOMMENDATION_LABEL,
  confirmLabel,
  onConfirm,
  override,
  secondaryActions,
  onUndo,
  undoLabel = DEFAULT_UNDO_LABEL,
  className,
}: AiRecommendationBandProps) {
  const reasonsId = React.useId()
  const [isReasonsOpen, setIsReasonsOpen] = React.useState(defaultReasonsOpen)
  const reasonList = reasons ?? []
  const hasReasons = reasonList.length > 0
  const hasHeading = Boolean(summary || aside || hasReasons)
  const showsUndo = isDecided && Boolean(onUndo)
  const footer = (() => {
    if (!actionLine) return null
    if (override?.isOpen) return <div className="ds-ai-band__override">{override.panel}</div>
    return (
      <div className="ds-ai-band__footer">
        <span className="ds-ai-band__action">
          <span className="ds-ai-band__caption">
            {recommendationCaption({ isDecided, confidencePercent, recommendationLabel })}
          </span>
          <span className="ds-ai-band__action-line">{actionLine}</span>
        </span>
        <span className="ds-ai-band__buttons">
          {override?.label && (
            <Button
              variant="outline"
              size="sm"
              className="h-8 bg-[var(--surface-base)]"
              iconLeft={<PencilSimple size={ACTION_ICON_SIZE} weight="bold" />}
              onClick={override.onOpen}
            >
              {override.label}
            </Button>
          )}
          {secondaryActions}
          {showsUndo && (
            <Button
              variant="outline"
              size="sm"
              className="h-8"
              iconLeft={<ArrowCounterClockwise size={ACTION_ICON_SIZE} weight="bold" />}
              onClick={onUndo}
            >
              {undoLabel}
            </Button>
          )}
          {confirmLabel && !showsUndo && (
            <Button
              variant="christy"
              size="sm"
              className="h-8"
              iconLeft={<Check size={ACTION_ICON_SIZE} weight="bold" />}
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          )}
        </span>
      </div>
    )
  })()

  return (
    <div
      className={cn(
        'ds-ai-band',
        isBare && 'ds-ai-band--bare',
        tone === 'hold' && 'ds-ai-band--hold',
        tone === 'quiet' && 'ds-ai-band--quiet',
        className,
      )}
    >
      <div className="ds-ai-band__body">
        {hasHeading && (
          <span className="ds-ai-band__heading">
            <span className="ds-ai-band__title">
              {leading}
              <span className="ds-ai-band__title-text">{title}</span>
              {hasReasons && (
                <button
                  type="button"
                  className="ds-ai-band__why"
                  aria-expanded={isReasonsOpen}
                  aria-controls={reasonsId}
                  onClick={() => setIsReasonsOpen((isOpen) => !isOpen)}
                >
                  <CaretDown className="ds-ai-band__why-caret" size={REASONS_CARET_SIZE} weight="bold" aria-hidden="true" />
                  {reasonsLabel ?? reasonsToggleText(reasonList.length)}
                </button>
              )}
            </span>
            {aside}
          </span>
        )}
        {summary && <p className="ds-ai-band__summary">{summary}</p>}
        {hasReasons && (
          <ul id={reasonsId} className="ds-ai-band__reasons" hidden={!isReasonsOpen}>
            {reasonList.map((reason, index) => (
              <li key={index}>{reason}</li>
            ))}
          </ul>
        )}
        {belowSummary}
        {meta && <div className="ds-ai-band__meta">{meta}</div>}
        {facts && <div className="ds-ai-band__facts">{facts}</div>}
      </div>
      {footer}
    </div>
  )
}

export { AiRecommendationBand }
