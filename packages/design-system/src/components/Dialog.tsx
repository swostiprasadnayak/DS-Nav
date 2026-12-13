'use client'

import * as React from 'react'
import { createPortal } from 'react-dom'
import { X } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'
import { RecordPagerControls, isRecordPagerShown, type RecordPager } from './RecordPager'

/** Header chrome density: the roomy tinted default, or the tighter transparent header. */
export type DialogHeaderVariant = 'default' | 'compact'
/** Footer chrome density: the fixed 60px default bar, or an auto-height padded bar. */
export type DialogFooterVariant = 'default' | 'compact'
/** How the footer distributes its children on wider screens. */
export type DialogFooterAlign = 'end' | 'between'
/** Overlay treatment behind the dialog panel. */
export type DialogBackdrop = 'default' | 'light'
/** Where the close control sits: the panel's top-right corner, or inline in the header row. */
export type DialogCloseButtonPlacement = 'corner' | 'header'
/** Panel elevation: Tailwind's `shadow-lg`, or the `--shadow-modal` token. */
export type DialogShadow = 'lg' | 'modal'
/**
 * How the dialog enters and leaves. `'scale'`: the backdrop fades and the panel
 * scales up from 95% over 150ms, both reversing on close. `'fade-up'`: the
 * backdrop shows at once and the panel rises 8px as it fades in over 220ms;
 * closing is immediate.
 */
export type DialogAnimation = 'scale' | 'fade-up'
/** Space (px) kept between the panel and the viewport's edges, at every width. */
export interface DialogViewportMargin {
  /** Left and right. */
  x: number
  /** Top and bottom. */
  y: number
}

export interface DialogProps {
  /** Controlled open state */
  open?: boolean
  /** Callback fired when the dialog should close */
  onClose?: () => void
  /** Dialog content */
  children?: React.ReactNode
  /** Maximum width of the dialog */
  size?: 'sm' | 'md' | 'lg' | 'full'
  /**
   * Any maximum width in px, overriding the `size` preset's width (the preset still
   * drives the header/footer layout). Default: the `size` preset's width.
   */
  maxWidth?: number
  /**
   * Pin the panel to this height in px instead of sizing to content — capped at
   * `100vh - 48px`; the body scrolls when content is taller. Default: content height.
   */
  height?: number
  /** If true, clicking on the overlay closes the dialog */
  closeOnOverlay?: boolean
  /** If true, pressing Escape closes the dialog. With dialogs stacked, only the topmost one closes. */
  closeOnEscape?: boolean
  /** If true, renders a close button (see `closeButtonPlacement`) */
  showCloseButton?: boolean
  /**
   * Where the close button sits. `'header'` renders it as a ghost icon button at the
   * end of the header row (convenience mode only — compound children fall back to
   * the corner). Default `'corner'`.
   */
  closeButtonPlacement?: DialogCloseButtonPlacement
  /**
   * Overlay treatment. `'default'` is black at 80% with a 1px blur; `'light'` is a
   * navy wash (rgba(15,16,35,0.55)) with no blur. Default `'default'`.
   */
  backdrop?: DialogBackdrop
  /** Render the overlay into `document.body` instead of in place. Default false. */
  withinPortal?: boolean
  /** Overlay stacking order. Default: the `z-50` utility. */
  zIndex?: number
  /**
   * Header density. `'compact'` = 12/24px horizontal and 12/16px vertical padding
   * (mobile/desktop), transparent background, 18px icon and a 15/18px title at
   * line-height 1.44. Default `'default'`.
   */
  headerVariant?: DialogHeaderVariant
  /** Pad the body (24px all round). Set false for edge-to-edge content. Default true. */
  bodyPadding?: boolean
  /**
   * Footer density. `'compact'` = auto height, 12/24px horizontal and 12/16px
   * vertical padding, `--surface-sunken` fill. Default `'default'` (fixed 60px bar).
   */
  footerVariant?: DialogFooterVariant
  /**
   * Footer distribution on wider screens. `'between'` spreads children to both ends
   * (context on the left, buttons on the right). Ignored for `size="sm"`, whose
   * footer is a two-column grid. Default `'end'`.
   */
  footerAlign?: DialogFooterAlign
  /** Additional CSS classes for the dialog panel */
  className?: string
  /**
   * Convenience header title. When set, Dialog renders its own header
   * (icon + title + subtitle), wraps `children` in a body, and renders
   * `footer` below — the ergonomic "Modal" API. Omit to use the compound
   * DialogHeader / DialogBody / DialogFooter children directly.
   */
  title?: React.ReactNode
  /** Subtitle shown below the title (convenience header mode) */
  subtitle?: React.ReactNode
  /** Icon shown beside the title (convenience header mode) */
  icon?: React.ReactNode
  /**
   * Content placed before the icon and title in the header row — e.g. a back button
   * (convenience header mode).
   */
  headerLeading?: React.ReactNode
  /**
   * Controls placed at the end of the header row, before a header close button —
   * e.g. previous/next navigation (convenience header mode).
   */
  headerActions?: React.ReactNode
  /** Footer content rendered below the body (convenience header mode) */
  footer?: React.ReactNode
  /**
   * Replaces the icon / title / subtitle block in the header row with custom
   * content (convenience header mode — `title` is still required). Default: the
   * icon, title and subtitle.
   */
  headerContent?: React.ReactNode
  /** Draw the panel's 1px border. Default true. */
  hasBorder?: boolean
  /** Panel elevation. `'modal'` reads the `--shadow-modal` token. Default `'lg'`. */
  shadow?: DialogShadow
  /** Enter (and leave) motion — see `DialogAnimation`. Default `'scale'`. */
  animation?: DialogAnimation
  /**
   * Tallest the panel grows before its body scrolls (px or any CSS length).
   * Default `90vh`. Ignored when `height` is set (which caps at `100vh - 48px`).
   */
  maxHeight?: number | string
  /**
   * Keep this much space between the panel and the viewport's edges at every
   * width; the overlay drops its own padding. Default: 16px padding below the
   * `sm` breakpoint, none above.
   */
  viewportMargin?: DialogViewportMargin
  /**
   * Stop the overlay short of the viewport's right edge (any CSS length, e.g.
   * `var(--panel-inset-right, 0px)`), leaving a docked side panel uncovered; the
   * dialog centres in the space left. Default: the full viewport.
   */
  overlayInsetRight?: string
  /**
   * Keep the dialog mounted but out of sight — e.g. while a dialog opened over it
   * is showing, so it comes back as it was. While hidden it takes no keys, and
   * focus returns to where it was before the dialog showed. Default false.
   */
  isHidden?: boolean
  /** Accessible name of the close button. Default `'Close dialog'`. */
  closeLabel?: string
  /** Accessible name of the dialog panel (its `aria-label`). Default: none. */
  ariaLabel?: string
  /**
   * On open, leave focus where the content put it (e.g. an `autoFocus` field);
   * only when nothing inside holds focus, move it to the first enabled, visible
   * control (links included), else the panel. Default false: always the first
   * button, input, select, textarea or tabbable element.
   */
  keepInitialFocus?: boolean
  /**
   * Status pills beside the title; they wrap under it when the row is full
   * (convenience header mode). Default: none.
   */
  pills?: React.ReactNode
  /**
   * A wrapping row of short facts under the title and subtitle — ids, amount,
   * dates (convenience header mode). Default: none.
   */
  meta?: React.ReactNode
  /**
   * Previous / next through a list of records, with "3 of 7" between the arrows,
   * at the end of the header row (convenience header mode). Hidden below 2
   * records. With a pager the close button moves into the header row, after a
   * divider. Paging scrolls the body back to the top. Default: none.
   */
  pager?: RecordPager
  /**
   * Content pinned between the header and the scrolling body — a summary band, a
   * stepper, a tab bar. It never scrolls (convenience header mode). Default: none.
   */
  pinnedTop?: React.ReactNode
  /**
   * One line of context at the start of the footer; the `footer` buttons sit at
   * the end. The footer then grows to fit and wraps on narrow screens
   * (convenience header mode). Default: none.
   */
  footerNote?: React.ReactNode
  /**
   * When this value changes, the body scrolls back to the top — e.g. a record
   * or tab id (convenience header mode). Default: none (only paging resets it).
   */
  scrollKey?: string | number
}

interface DialogAppearance {
  headerVariant: DialogHeaderVariant
  bodyPadding: boolean
  footerVariant: DialogFooterVariant
  footerAlign: DialogFooterAlign
}

const DEFAULT_DIALOG_APPEARANCE: DialogAppearance = {
  headerVariant: 'default',
  bodyPadding: true,
  footerVariant: 'default',
  footerAlign: 'end',
}

const DialogSizeContext = React.createContext<DialogProps['size']>('md')
const DialogHasBodyContext = React.createContext(true)
const DialogAppearanceContext = React.createContext<DialogAppearance>(DEFAULT_DIALOG_APPEARANCE)

/**
 * Dialogs currently open, oldest first. Escape closes only the last entry, so a
 * dialog opened over another closes back to it instead of closing both.
 */
const openDialogStack: object[] = []

function hasDialogBodyChild(node: React.ReactNode): boolean {
  let found = false

  React.Children.forEach(node, (child) => {
    if (found || !React.isValidElement<{ children?: React.ReactNode }>(child)) return

    const childType = child.type as { displayName?: string } | string
    const displayName = typeof childType === 'string' ? childType : childType?.displayName

    if (displayName === 'DialogBody') {
      found = true
      return
    }

    if (child.props?.children) {
      found = hasDialogBodyChild(child.props.children)
    }
  })

  return found
}

const DialogHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const dialogSize = React.useContext(DialogSizeContext)
    const hasBody = React.useContext(DialogHasBodyContext)
    const { headerVariant } = React.useContext(DialogAppearanceContext)
    const isCompactHeader = headerVariant === 'compact'

    return (
      <div
        ref={ref}
        className={cn(
          isCompactHeader
            ? 'flex flex-col gap-1.5 px-3 py-3 text-left md:px-6 md:py-4'
            : 'flex flex-col gap-1.5 bg-secondary/40 px-6 py-5 text-left',
          hasBody && 'border-b border-border',
          dialogSize === 'sm' && !isCompactHeader && 'items-center bg-background px-8 py-8 text-center',
          className
        )}
        {...props}
      />
    )
  }
)
DialogHeader.displayName = 'DialogHeader'

const DialogTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    const { headerVariant } = React.useContext(DialogAppearanceContext)

    return (
      <h2
        ref={ref}
        className={cn(
          headerVariant === 'compact'
            ? 'text-[15px] font-semibold leading-[1.44] text-[var(--text-primary)] md:text-[18px]'
            : 'text-[18px] font-semibold leading-[1.2] tracking-tight',
          className
        )}
        {...props}
      />
    )
  }
)
DialogTitle.displayName = 'DialogTitle'

const DialogDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => {
    const { headerVariant } = React.useContext(DialogAppearanceContext)

    return (
      <p
        ref={ref}
        className={cn(
          headerVariant === 'compact'
            ? 'text-[14px] leading-[1.5] text-[var(--text-secondary)]'
            : 'text-[14px] leading-[1.4] text-muted-foreground',
          className
        )}
        {...props}
      />
    )
  }
)
DialogDescription.displayName = 'DialogDescription'

export interface DialogIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'default' | 'secondary'
}

const DialogIcon = React.forwardRef<HTMLSpanElement, DialogIconProps>(
  ({ className, tone = 'default', ...props }, ref) => {
    const { headerVariant } = React.useContext(DialogAppearanceContext)

    return (
      <span
        ref={ref}
        className={cn(
          headerVariant === 'compact'
            ? 'inline-flex shrink-0 items-center justify-center py-[4px] [&>svg]:size-[18px]'
            : 'inline-flex shrink-0 items-center justify-center [&>svg]:size-6',
          tone === 'secondary'
            ? 'text-muted-foreground'
            : headerVariant === 'compact'
              ? 'text-[var(--text-primary)]'
              : 'text-foreground',
          className
        )}
        {...props}
      />
    )
  }
)
DialogIcon.displayName = 'DialogIcon'

const DialogBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { bodyPadding } = React.useContext(DialogAppearanceContext)

    return (
      <div
        ref={ref}
        className={cn('min-h-0 flex-1 overflow-y-auto', bodyPadding && 'px-6 py-6', className)}
        {...props}
      />
    )
  }
)
DialogBody.displayName = 'DialogBody'

const DialogFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const dialogSize = React.useContext(DialogSizeContext)
    const { footerVariant, footerAlign } = React.useContext(DialogAppearanceContext)
    const isCompactFooter = footerVariant === 'compact'
    const footerLayoutClassName =
      dialogSize === 'sm'
        ? 'grid grid-cols-2 items-center gap-3 px-6 [&>*]:w-full'
        : `flex flex-col-reverse items-center gap-2 px-6 sm:flex-row ${
            footerAlign === 'between' ? 'sm:justify-between' : 'sm:justify-end'
          }`

    return (
      <div
        ref={ref}
        className={cn(
          isCompactFooter
            ? 'border-t border-border bg-[var(--surface-sunken)]'
            : 'h-[60px] border-t border-border bg-[var(--dialog-footer-bg)]',
          footerLayoutClassName,
          // After the layout classes so tailwind-merge drops the layout's px-6.
          isCompactFooter && 'px-3 py-3 md:px-6 md:py-4',
          className
        )}
        {...props}
      />
    )
  }
)
DialogFooter.displayName = 'DialogFooter'

const sizeClasses = {
  sm: 'sm:max-w-[360px]',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-[680px]',
  full: 'max-w-none sm:h-[90vh] sm:max-w-[96vw]',
}

const backdropClasses: Record<DialogBackdrop, string> = {
  default: 'bg-black/80 backdrop-blur-[1px]',
  light: 'bg-[rgba(15,16,35,0.55)]',
}

/** The tallest a fixed-`height` panel may grow: the viewport less 24px above and below. */
const FIXED_HEIGHT_VIEWPORT_CAP = 'calc(100vh - 48px)'

const ANIMATION_MS = 180

const DEFAULT_CLOSE_LABEL = 'Close dialog'

/** What the dialog focuses on open by default: the first of these in the panel. */
const INITIAL_FOCUS_SELECTOR = 'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'

/** What Tab cycles through inside the panel — enabled controls only, so a disabled one at either end can't let focus out. */
const TAB_TRAP_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** With `keepInitialFocus`: the controls that can take focus on open, in tab order. */
const ENABLED_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  "input:not([disabled]):not([type='hidden'])",
  'select:not([disabled])',
  'textarea:not([disabled])',
  "[tabindex]:not([tabindex='-1'])",
].join(',')

/** The first enabled control in the panel that is actually drawn. */
function firstVisibleEnabledControl(panel: HTMLElement): HTMLElement | null {
  const controls = Array.from(panel.querySelectorAll<HTMLElement>(ENABLED_FOCUSABLE_SELECTOR))
  return controls.find((control) => typeof control.checkVisibility !== 'function' || control.checkVisibility()) ?? null
}

const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  (
    {
      open,
      onClose,
      children,
      size = 'md',
      maxWidth,
      height,
      closeOnOverlay = true,
      closeOnEscape = true,
      showCloseButton = true,
      closeButtonPlacement = 'corner',
      backdrop = 'default',
      withinPortal = false,
      zIndex,
      headerVariant = 'default',
      bodyPadding = true,
      footerVariant = 'default',
      footerAlign = 'end',
      className,
      title,
      subtitle,
      icon,
      headerLeading,
      headerActions,
      footer,
      headerContent,
      hasBorder = true,
      shadow = 'lg',
      animation = 'scale',
      maxHeight,
      viewportMargin,
      overlayInsetRight,
      isHidden = false,
      closeLabel = DEFAULT_CLOSE_LABEL,
      ariaLabel,
      keepInitialFocus = false,
      pills,
      meta,
      pager,
      pinnedTop,
      footerNote,
      scrollKey,
    },
    ref
  ) => {
    const dialogRef = React.useRef<HTMLDivElement>(null)
    const bodyRef = React.useRef<HTMLDivElement>(null)
    const dialogStackEntry = React.useRef<object>({})
    const [rendered, setRendered] = React.useState(Boolean(open))
    const [visible, setVisible] = React.useState(false)
    const [isMounted, setIsMounted] = React.useState(false)
    const isFadeUp = animation === 'fade-up'

    React.useEffect(() => setIsMounted(true), [])

    const appearance = React.useMemo<DialogAppearance>(
      () => ({ headerVariant, bodyPadding, footerVariant, footerAlign }),
      [headerVariant, bodyPadding, footerVariant, footerAlign]
    )

    // Convenience "Modal" mode — `title` set means Dialog builds its own
    // header/body/footer rather than expecting compound children.
    const convenience = title != null
    const isCompactHeader = headerVariant === 'compact'
    const hasCloseButton = showCloseButton && Boolean(onClose)
    const hasPager = convenience && isRecordPagerShown(pager)
    // A pager takes the header row's end, where the corner close would sit, so the close joins the row.
    const isCloseButtonInHeader = convenience && (closeButtonPlacement === 'header' || hasPager)
    const hasHeaderRow =
      headerLeading != null || headerActions != null || hasPager || (isCloseButtonInHeader && hasCloseButton)

    const titleText = (
      <>
        {pills != null ? (
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <DialogTitle>{title}</DialogTitle>
            {pills}
          </div>
        ) : (
          <DialogTitle>{title}</DialogTitle>
        )}
        {subtitle && <DialogDescription>{subtitle}</DialogDescription>}
        {meta != null && (
          <div
            className={cn(
              'flex flex-wrap items-center gap-2 text-[13px] leading-[18px] tabular-nums text-muted-foreground',
              isCompactHeader && 'mt-1'
            )}
          >
            {meta}
          </div>
        )}
      </>
    )
    const titleTextColumn = (
      <div className={cn('flex flex-col', !isCompactHeader && 'gap-1.5')}>{titleText}</div>
    )
    const titleBlock =
      headerContent != null ? (
        headerContent
      ) : icon ? (
        <div className={cn('flex items-start', isCompactHeader ? 'gap-2' : 'gap-3')}>
          <DialogIcon tone={isCompactHeader ? 'default' : 'secondary'}>{icon}</DialogIcon>
          {titleTextColumn}
        </div>
      ) : hasHeaderRow || isCompactHeader ? (
        titleTextColumn
      ) : (
        titleText
      )

    const headerCloseButton =
      isCloseButtonInHeader && hasCloseButton ? (
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose} aria-label={closeLabel}>
          <X className="size-4" weight="bold" />
        </Button>
      ) : null

    const pagerControls = hasPager && pager ? (
      <>
        <RecordPagerControls pager={pager} />
        {headerCloseButton && <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-border" />}
      </>
    ) : null

    const hasFooterNote = footerNote != null
    const footerContent = hasFooterNote ? (
      <DialogFooter
        className={cn(
          'flex flex-row flex-wrap justify-between gap-3 sm:justify-between [&>*]:w-auto',
          footerVariant === 'default' && 'h-auto min-h-[60px] py-3'
        )}
      >
        <span className="min-w-0 flex-[1_1_200px] text-[13px] leading-[18px] text-muted-foreground">{footerNote}</span>
        {footer && <div className="flex flex-wrap items-center justify-end gap-2">{footer}</div>}
      </DialogFooter>
    ) : footer ? (
      <DialogFooter>{footer}</DialogFooter>
    ) : null

    const content = convenience ? (
      <>
        <DialogHeader>
          {hasHeaderRow ? (
            <div className={cn('flex items-start justify-between', (!isCompactHeader || hasPager) && 'gap-3')}>
              <div className="flex min-w-0 items-center gap-2.5">
                {headerLeading}
                {titleBlock}
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {headerActions}
                {pagerControls}
                {headerCloseButton}
              </div>
            </div>
          ) : (
            titleBlock
          )}
        </DialogHeader>
        {pinnedTop != null && <div className="shrink-0">{pinnedTop}</div>}
        <DialogBody ref={bodyRef}>{children}</DialogBody>
        {footerContent}
      </>
    ) : (
      children
    )

    // Back to the top of the body when the record changes (paging, or a new `scrollKey`). A child
    // may scroll something into view as it mounts, so it resets again on the next frame.
    const pagerIndex = hasPager ? pager?.index : undefined
    React.useEffect(() => {
      if (pagerIndex === undefined && scrollKey === undefined) return
      const toTop = () => {
        if (bodyRef.current) bodyRef.current.scrollTop = 0
      }
      toTop()
      const frame = window.requestAnimationFrame(toTop)
      return () => window.cancelAnimationFrame(frame)
    }, [pagerIndex, scrollKey])

    const hasBody = React.useMemo(
      () => (convenience ? true : hasDialogBodyChild(children)),
      [convenience, children]
    )

    const handleEscape = React.useCallback(
      (e: KeyboardEvent) => {
        if (!closeOnEscape || e.key !== 'Escape') return
        const topmostDialog = openDialogStack[openDialogStack.length - 1]
        if (topmostDialog !== dialogStackEntry.current) return
        onClose?.()
      },
      [closeOnEscape, onClose]
    )

    // Stack membership follows `open` alone: re-running it when a handler's identity
    // changes would move an underlying dialog back above the one opened over it.
    React.useEffect(() => {
      if (!open) return
      const entry = dialogStackEntry.current
      openDialogStack.push(entry)
      return () => {
        const index = openDialogStack.lastIndexOf(entry)
        if (index !== -1) openDialogStack.splice(index, 1)
      }
    }, [open])

    React.useEffect(() => {
      if (open) {
        setRendered(true)
        const raf = window.requestAnimationFrame(() => setVisible(true))
        return () => window.cancelAnimationFrame(raf)
      }

      setVisible(false)
      if (rendered) {
        // 'fade-up' leaves at once; 'scale' waits for its exit transition.
        if (isFadeUp) {
          setRendered(false)
          return
        }
        const timer = window.setTimeout(() => setRendered(false), ANIMATION_MS)
        return () => window.clearTimeout(timer)
      }
    }, [open, rendered, isFadeUp])

    // Basic focus trapping logic for a11y
    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Tab' && dialogRef.current) {
        const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(TAB_TRAP_SELECTOR)
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement?.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement?.focus()
          }
        }
      }
    }

    // Keys: only a shown dialog listens (a hidden one is waiting under another).
    React.useEffect(() => {
      if (!open || isHidden) return
      document.addEventListener('keydown', handleEscape)
      return () => document.removeEventListener('keydown', handleEscape)
    }, [open, isHidden, handleEscape])

    React.useEffect(() => {
      if (!open) return
      // Prevent body scroll
      document.body.style.setProperty('overflow', 'hidden')
      return () => {
        document.body.style.removeProperty('overflow')
      }
    }, [open])

    // Focus moves into the dialog when it shows and returns to where it was when
    // the dialog closes or is hidden. Keyed on visibility alone, so a new
    // `onClose` identity on a parent re-render never pulls focus back to the top.
    React.useEffect(() => {
      // Waits for the panel to be rendered (the first open renders it a commit later).
      if (!open || isHidden || !rendered) return
      const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
      const frame = requestAnimationFrame(() => {
        const panel = dialogRef.current
        if (!panel) return
        if (keepInitialFocus) {
          if (panel.contains(document.activeElement)) return
          ;(firstVisibleEnabledControl(panel) ?? panel).focus()
          return
        }
        const focusable = panel.querySelector<HTMLElement>(INITIAL_FOCUS_SELECTOR)
        ;(focusable ?? panel).focus()
      })
      return () => {
        window.cancelAnimationFrame(frame)
        if (opener?.isConnected) opener.focus()
      }
    }, [open, isHidden, rendered, keepInitialFocus])

    if (!rendered) return null
    // `document.body` only exists after mount, so a portalled dialog waits for it.
    if (withinPortal && !isMounted) return null

    const handleOverlayClick = (e: React.MouseEvent) => {
      if (closeOnOverlay && e.target === e.currentTarget) {
        onClose?.()
      }
    }

    const panelStyle: React.CSSProperties | undefined =
      maxWidth != null || height != null || maxHeight != null || viewportMargin != null
        ? {
            ...(maxWidth != null ? { maxWidth } : null),
            ...(maxHeight != null ? { maxHeight } : null),
            ...(height != null
              ? { height: `min(${height}px, ${FIXED_HEIGHT_VIEWPORT_CAP})`, maxHeight: FIXED_HEIGHT_VIEWPORT_CAP }
              : null),
            ...(viewportMargin != null
              ? {
                  width: `calc(100% - ${viewportMargin.x * 2}px)`,
                  margin: `${viewportMargin.y}px ${viewportMargin.x}px`,
                }
              : null),
          }
        : undefined

    const overlayStyle: React.CSSProperties | undefined =
      zIndex != null || overlayInsetRight != null || isHidden
        ? {
            ...(zIndex != null ? { zIndex } : null),
            ...(overlayInsetRight != null ? { right: overlayInsetRight } : null),
            ...(isHidden ? { display: 'none' } : null),
          }
        : undefined

    const overlay = (
      <div
        className={cn(
          'fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 sm:p-0',
          viewportMargin != null && 'p-0',
          backdropClasses[backdrop],
          !isFadeUp && 'transition-opacity duration-150',
          !isFadeUp && (visible ? 'opacity-100' : 'opacity-0')
        )}
        style={overlayStyle}
        onClick={handleOverlayClick}
        role="presentation"
      >
        <div
          ref={(node) => {
            ;(dialogRef as React.MutableRefObject<HTMLDivElement | null>).current = node
            if (typeof ref === 'function') ref(node)
            else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node
          }}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          className={cn(
            'relative flex flex-col w-full max-h-[90vh] overflow-hidden rounded-[16px]',
            hasBorder && 'border border-border',
            'bg-background',
            shadow === 'modal' ? 'shadow-[var(--shadow-modal)]' : 'shadow-lg',
            isFadeUp
              ? 'ds-dialog-fade-up'
              : [
                  'transform-gpu transition-[opacity,transform] duration-150 ease-out',
                  visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-1',
                ],
            sizeClasses[size],
            className
          )}
          style={panelStyle}
        >
          <DialogSizeContext.Provider value={size}>
            <DialogHasBodyContext.Provider value={hasBody}>
              <DialogAppearanceContext.Provider value={appearance}>
                {content}
              </DialogAppearanceContext.Provider>
            </DialogHasBodyContext.Provider>
          </DialogSizeContext.Provider>
          {hasCloseButton && !isCloseButtonInHeader && (
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 rounded-sm text-foreground/80 transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
            >
              <X className="size-4" weight="bold" />
              <span className="sr-only">{closeLabel}</span>
            </button>
          )}
        </div>
      </div>
    )

    return withinPortal ? createPortal(overlay, document.body) : overlay
  }
)
Dialog.displayName = 'Dialog'

export { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogIcon, DialogBody, DialogFooter }
export default Dialog
