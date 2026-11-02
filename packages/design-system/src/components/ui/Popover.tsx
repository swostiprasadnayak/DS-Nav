"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export interface PopoverTriggerProps {
  open: boolean;
  toggle: () => void;
  close: () => void;
  /** Spread onto your trigger <button>. */
  triggerProps: {
    ref: React.Ref<HTMLButtonElement>;
    "aria-haspopup": "dialog";
    "aria-expanded": boolean;
    onClick: () => void;
  };
}

/** Viewport offsets in px for a panel pinned with `position: fixed`. */
export interface PopoverViewportPosition {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

/** Panel elevation token: `--shadow-menu` (default) or the heavier `--shadow-dropdown`. */
export type PopoverShadow = "menu" | "dropdown";

/** How the panel enters: at once (default) or rising 8px as it fades in. */
export type PopoverEnterAnimation = "none" | "fade-up";

/**
 * What takes focus when the panel opens: its first focusable element (default),
 * the panel itself, or nothing (focus stays where it is — e.g. on a field inside
 * the panel that focuses itself with `autoFocus`).
 */
export type PopoverInitialFocus = "first-focusable" | "panel" | "none";

/** Presses on these, outside the panel, do not close it: portalled menus, listboxes and other dialogs. */
const DEFAULT_DISMISS_EXEMPT_SELECTOR = '[role="listbox"],[role="menu"],[role="dialog"]';

export interface PopoverProps {
  /**
   * Render the trigger button. Spread `triggerProps` onto your <button>. Optional
   * when the popover is controlled (`open`) and opened from elsewhere — pass that
   * element as `anchorRef`.
   */
  trigger?: (props: PopoverTriggerProps) => React.ReactNode;
  /** Controlled open state. Omit to let the popover manage it. */
  open?: boolean;
  /** Called with the next open state whenever the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * The element that opens a trigger-less (controlled) popover. Clicks on it don't
   * count as outside clicks, and Escape returns focus to it.
   */
  anchorRef?: React.RefObject<HTMLElement | null>;
  /**
   * Pin the panel to a fixed viewport position (e.g. `{ left: 56, bottom: 12 }` beside
   * a side rail) instead of hanging below the trigger. `align` is then ignored.
   * Default: anchored below the trigger.
   */
  viewportPosition?: PopoverViewportPosition;
  /** Panel width in px. Default: sized to content. */
  width?: number;
  /** Panel minimum width in px. Default 240. */
  minWidth?: number;
  /** Panel corner radius in px. Default 10. */
  radius?: number;
  /** Panel shadow. Default `'menu'`. */
  shadow?: PopoverShadow;
  /** Panel padding in px. Default 8. */
  padding?: number;
  /** Panel stacking order. Default 50. */
  zIndex?: number;
  /**
   * Render the panel into `document.body` instead of beside the trigger, so a
   * scrolling or clipping ancestor cannot cut it off. Pair it with
   * `viewportPosition`. Default false.
   */
  withinPortal?: boolean;
  /**
   * Keep a `viewportPosition` panel at least this many px inside the window: after
   * it renders, its measured box is pulled back from any edge it would cross.
   * Default: not held.
   */
  viewportPadding?: number;
  /** Close when the page (or any scroller outside the panel) scrolls. Default false. */
  shouldCloseOnScroll?: boolean;
  /** Entry animation; skipped under `prefers-reduced-motion`. Default `'none'`. */
  enterAnimation?: PopoverEnterAnimation;
  /** What takes focus when the panel opens. Default `'first-focusable'`. */
  initialFocus?: PopoverInitialFocus;
  /** Panel border colour (any CSS colour). Default: the `--border-default` token. */
  borderColor?: string;
  /**
   * A press outside the panel inside an element matching this selector does not
   * close it. Default `'[role="listbox"],[role="menu"],[role="dialog"]'`, so a
   * nested Select's portalled options (and a dialog the popover sits over) keep it
   * open; pass `'[role="listbox"]'` to let a press elsewhere in a surrounding
   * dialog close it.
   */
  dismissExemptSelector?: string;
  /** Panel content. Receives `close` so items can dismiss the popover. */
  children: React.ReactNode | ((props: { close: () => void }) => React.ReactNode);
  /** Horizontal alignment of the panel relative to the trigger. */
  align?: "start" | "end";
  /** Accessible label for the dialog panel. */
  label?: string;
  className?: string;
  panelClassName?: string;
}

/**
 * The offsets that keep a panel of `size` inside a window of `viewport` with
 * `padding` to spare. Offsets on an axis that is not anchored by top/left are
 * left alone.
 */
function heldInsideViewport(
  position: PopoverViewportPosition,
  size: { width: number; height: number },
  viewport: { width: number; height: number },
  padding: number,
): PopoverViewportPosition {
  const held = { ...position };
  if (held.top != null) {
    held.top = Math.max(padding, Math.min(held.top, viewport.height - size.height - padding));
  }
  if (held.left != null) {
    held.left = Math.max(padding, Math.min(held.left, viewport.width - size.width - padding));
  }
  return held;
}

/**
 * Minimal, dependency-free popover primitive: focuses the panel on open, traps
 * Tab within it, closes on Escape (returning focus to the trigger) and on
 * outside click. Non-modal (role="dialog"); the trigger owns aria-expanded.
 */
export function Popover({
  trigger,
  open: controlledOpen,
  onOpenChange,
  anchorRef,
  viewportPosition,
  width,
  minWidth,
  radius,
  shadow = "menu",
  padding,
  zIndex,
  withinPortal = false,
  viewportPadding,
  shouldCloseOnScroll = false,
  enterAnimation = "none",
  initialFocus = "first-focusable",
  borderColor,
  dismissExemptSelector = DEFAULT_DISMISS_EXEMPT_SELECTOR,
  children,
  align = "end",
  label,
  className,
  panelClassName,
}: PopoverProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) setUncontrolledOpen(nextOpen);
      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange],
  );
  const close = React.useCallback(() => setOpen(false), [setOpen]);
  const toggle = React.useCallback(() => setOpen(!open), [open, setOpen]);

  // `document.body` only exists after mount, so a portalled panel waits for it.
  const [isMounted, setIsMounted] = React.useState(false);
  React.useEffect(() => setIsMounted(true), []);

  // A pinned panel held inside the window: measured before paint, then moved.
  const [heldPosition, setHeldPosition] = React.useState<PopoverViewportPosition | null>(null);
  const viewportTop = viewportPosition?.top;
  const viewportRight = viewportPosition?.right;
  const viewportBottom = viewportPosition?.bottom;
  const viewportLeft = viewportPosition?.left;
  React.useLayoutEffect(() => {
    setHeldPosition(null);
    if (!open || viewportPadding == null || viewportPosition == null) return;
    const panel = panelRef.current;
    if (!panel) return;
    setHeldPosition(
      heldInsideViewport(
        viewportPosition,
        { width: panel.offsetWidth, height: panel.offsetHeight },
        { width: window.innerWidth, height: window.innerHeight },
        viewportPadding,
      ),
    );
    // The offsets, not the object's identity, decide a re-measure; a portalled
    // panel first exists once mounted.
  }, [open, isMounted, viewportPadding, viewportTop, viewportRight, viewportBottom, viewportLeft]);

  // Focus the panel's first focusable element (or the panel) when it opens.
  React.useEffect(() => {
    if (!open || initialFocus === "none") return;
    const panel = panelRef.current;
    if (!panel) return;
    const first = initialFocus === "first-focusable" ? panel.querySelector<HTMLElement>(FOCUSABLE) : null;
    (first ?? panel).focus();
  }, [open, initialFocus, isMounted]);

  // Close on outside click (mousedown so it beats focus moves).
  React.useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        triggerRef.current?.contains(target) ||
        anchorRef?.current?.contains(target)
      )
        return;
      // Spare clicks landing in portaled menus/listboxes (e.g. a nested Select's
      // body-portaled options) so choosing a value doesn't dismiss the popover.
      if (target instanceof Element && target.closest(dismissExemptSelector)) return;
      setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open, setOpen, anchorRef, dismissExemptSelector]);

  // Close when something outside the panel scrolls (capture: any scroller).
  React.useEffect(() => {
    if (!open || !shouldCloseOnScroll) return;
    function onScroll(e: Event) {
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    }
    window.addEventListener("scroll", onScroll, true);
    return () => window.removeEventListener("scroll", onScroll, true);
  }, [open, shouldCloseOnScroll, setOpen]);

  // Escape closes + returns focus to the trigger; Tab is trapped inside the panel.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      // Defer to an open nested control (e.g. a Select listbox): its trigger keeps
      // focus as an expanded combobox, so let the first Escape close that instead.
      const ae = document.activeElement;
      if (ae?.getAttribute("role") === "combobox" && ae.getAttribute("aria-expanded") === "true") return;
      e.stopPropagation();
      setOpen(false);
      (triggerRef.current ?? anchorRef?.current)?.focus();
      return;
    }
    if (e.key !== "Tab") return;
    const panel = panelRef.current;
    if (!panel) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null || el === document.activeElement,
    );
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const isPinnedToViewport = viewportPosition != null;
  const pinnedPosition = heldPosition ?? viewportPosition;
  const hasPanelStyle =
    isPinnedToViewport ||
    width != null ||
    minWidth != null ||
    radius != null ||
    padding != null ||
    zIndex != null ||
    borderColor != null;
  const panelStyle: React.CSSProperties | undefined = hasPanelStyle
    ? {
        ...pinnedPosition,
        ...(width != null ? { width } : null),
        ...(minWidth != null ? { minWidth } : null),
        ...(radius != null ? { borderRadius: radius } : null),
        ...(padding != null ? { padding } : null),
        ...(zIndex != null ? { zIndex } : null),
        ...(borderColor != null ? { borderColor } : null),
      }
    : undefined;

  const panel = open ? (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      className={cn(
        isPinnedToViewport ? "fixed z-50" : "absolute z-50 mt-2",
        "min-w-[240px] rounded-[10px] border border-[var(--border-default)] bg-[var(--surface-base)] p-2 shadow-[var(--shadow-menu)] focus:outline-none",
        shadow === "dropdown" && "shadow-[var(--shadow-dropdown)]",
        !isPinnedToViewport && (align === "end" ? "right-0" : "left-0"),
        enterAnimation === "fade-up" && "ds-popover-fade-up",
        panelClassName,
      )}
      style={panelStyle}
    >
      {typeof children === "function" ? children({ close }) : children}
    </div>
  ) : null;

  return (
    <div className={cn("relative inline-block", className)}>
      {trigger?.({
        open,
        toggle,
        close,
        triggerProps: {
          ref: triggerRef,
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          onClick: toggle,
        },
      })}
      {withinPortal ? panel && isMounted && createPortal(panel, document.body) : panel}
    </div>
  );
}
