"use client"
import * as React from 'react'

/** A fixed panel's place in the window (px). */
export interface AnchoredPanelPosition {
  top: number
  left: number
}

export interface AnchoredPanelOptions {
  /** Which edge of the anchor the panel lines up with. Default 'start'. */
  align?: 'start' | 'end'
  /** Space between the anchor and the panel (px). Default 4. */
  gap?: number
  /** Space kept from the window's edges (px). Default 8. */
  margin?: number
}

const DEFAULT_GAP = 4
const DEFAULT_MARGIN = 8

/**
 * Where a panel of `size` goes against an `anchor` box: under it; over it when
 * only the room above fits it; its start (or end) edge on the anchor's; always
 * held `margin` inside the window.
 */
export function placeAgainstAnchor(
  anchor: { top: number; bottom: number; left: number; right: number },
  size: { width: number; height: number },
  viewport: { width: number; height: number },
  { align = 'start', gap = DEFAULT_GAP, margin = DEFAULT_MARGIN }: AnchoredPanelOptions = {},
): AnchoredPanelPosition {
  const below = anchor.bottom + gap
  const above = anchor.top - gap - size.height
  const fitsBelow = below + size.height <= viewport.height - margin
  const fitsAbove = above >= margin
  const top = fitsBelow
    ? below
    : fitsAbove
      ? above
      : Math.max(margin, Math.min(below, viewport.height - margin - size.height))
  const wantedLeft = align === 'end' ? anchor.right - size.width : anchor.left
  const left = Math.max(margin, Math.min(wantedLeft, viewport.width - margin - size.width))
  return { top, left }
}

/**
 * Keeps a fixed, portalled panel against its anchor while `open`: placed
 * before the first paint, then moved with the page's scroll, the window's
 * size and the panel's own size (a calendar that gains a row). Null while
 * closed. `getPanel` returns the panel element once it has rendered.
 */
export function useAnchoredPanel(
  open: boolean,
  anchorRef: React.RefObject<HTMLElement | null>,
  getPanel: () => HTMLElement | null,
  { align = 'start', gap = DEFAULT_GAP, margin = DEFAULT_MARGIN }: AnchoredPanelOptions = {},
): AnchoredPanelPosition | null {
  const [position, setPosition] = React.useState<AnchoredPanelPosition | null>(null)
  const getPanelRef = React.useRef(getPanel)
  React.useLayoutEffect(() => {
    getPanelRef.current = getPanel
  })

  const place = React.useCallback(() => {
    const anchor = anchorRef.current
    if (!anchor) return
    const panel = getPanelRef.current()
    const next = placeAgainstAnchor(
      anchor.getBoundingClientRect(),
      { width: panel?.offsetWidth ?? 0, height: panel?.offsetHeight ?? 0 },
      { width: window.innerWidth, height: window.innerHeight },
      { align, gap, margin },
    )
    setPosition((current) =>
      current && Math.abs(current.top - next.top) < 0.5 && Math.abs(current.left - next.left) < 0.5 ? current : next,
    )
  }, [anchorRef, align, gap, margin])

  // Measured from the DOM, so set after layout and before paint.
  React.useLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      return
    }
    place()
  }, [open, place])

  React.useEffect(() => {
    if (!open) return
    let frame = 0
    const follow = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    window.addEventListener('scroll', follow, true)
    window.addEventListener('resize', follow)
    const panel = getPanelRef.current()
    const observer = panel && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(follow) : null
    if (panel) observer?.observe(panel)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', follow, true)
      window.removeEventListener('resize', follow)
      observer?.disconnect()
    }
  }, [open, place])

  return position
}
