"use client";

/* DS port of the portal's ChatPanel (Navanta-AI/navanta-supply-chain, demo @ ff3f33c, src/components/chat/ChatPanel.tsx).
   The markup, classes and behaviour of the shell are the portal's own, copied: the collapsed rail, the docked column
   (resizable, docked right or left), the floating frosted card (dragged by its header, resized from its edges), the
   options menu with the chat history, the greeting with suggested prompts, the transcript, the composer and the AI line.
   What changed for a library: the persona, route, company and portal data are props; the conversation is the caller's
   (`messages`, `onSend`); the claim / task / call / override / build flows and their cards stay in the portal, and a
   card arrives as a message with a node. Search "DS port" for each change. */

import { useEffect, useRef, useState } from "react";
import {
  Database,
  ArrowUp,
  CalendarBlank,
  ChatsCircle,
  ChartLine,
  Paperclip,
  Prohibit,
  SlidersHorizontal,
  Storefront,
  X,
  type Icon,
  ArrowRight, ArrowUUpLeft, CaretLeft, CaretRight, Check, CheckCircle, ClockCounterClockwise, Minus, PictureInPicture, Plus, SidebarSimple, XCircle} from "@phosphor-icons/react";
import { AiStar } from "../AiStar";
import { Button } from "../../Button";
import { Popover } from "../Popover";
import { GlobeMascot, type Mascot } from "./AgentMascot";
import { useChatPanel, type ChatLayout } from "./AgentChatContext";
import { ChatHistoryList, type ChatThreadInfo } from "./ChatHistoryList";

export type { ChatThreadInfo };

/** DS port: a suggested prompt (the portal's ChatPrompt, without its page routing). */
export interface ChatPrompt {
  label: string;
  icon: Icon;
}

/** DS port: one line of the conversation. The portal's cards (claims, calls, runs) arrive as `kind: "card"` with a node. */
export type AgentChatMessage =
  | { id: number | string; kind: "user"; text: string }
  | { id: number | string; kind: "agent"; text: string }
  | { id: number | string; kind: "card"; node: React.ReactNode; title?: string };
type Message = AgentChatMessage;

/** DS port: the portal's WebGL AgentMarble is replaced by the agent's own mark (its logo image, its mascot's face, or the
 *  AI star in an orb), which is what AgentMarble drew for every agent with an icon. */
function AgentMarble({ size, logoSrc, mascot, mascotAssetBase }: { size: number; logoSrc?: string; mascot?: Mascot | null; mascotAssetBase?: string; agent?: string; state?: string; sustain?: boolean; speed?: number; symbol?: boolean }) {
  if (logoSrc)
    // eslint-disable-next-line @next/next/no-img-element -- a small static mark
    return <img src={logoSrc} alt="" aria-hidden="true" width={size} height={size} style={{ width: size, height: size, objectFit: "contain", flexShrink: 0, display: "inline-block" }} />;
  if (mascot) return <GlobeMascot mascot={mascot} size={size} assetBase={mascotAssetBase} />;
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size, borderRadius: size, background: "linear-gradient(105.93deg,#E2D2FF 24.945%,#EEE5FF 67.273%,#FFF 81.02%)", boxShadow: "0 0 2px rgba(85,26,196,.23), 0 .706px 1.413px rgba(23,23,28,.05)" }}>
      <AiStar size={Math.round(size * 0.37)} variant="small" />
    </span>
  );
}

/* The panel's width, dragged from its leading edge. It is a CSS variable that the docked column
   and the floating panel already read, so the slide-in keyframes and both
   layouts follow it, and it is kept per browser so the panel reopens at the
   width it was left at. Double-click the edge to go back to 360. The key is
   new with the narrower panel: every width kept under the old one was 420 or
   more, and would have held the panel at the old size. */
const PANEL_MIN = 360;
const PANEL_KEY = "navanta.chat-panel-w.v2";

function applyPanelWidth(w: number) {
  const root = document.documentElement.style;
  root.setProperty("--chat-panel-w", `${w}px`);
  root.setProperty("--chat-panel-overlay-w", `${w}px`);
}

function clampPanelWidth(w: number) {
  const max = Math.max(PANEL_MIN, Math.round(window.innerWidth * 0.7));
  return Math.min(max, Math.max(PANEL_MIN, Math.round(w)));
}

function keepPanelWidth(w: number) {
  try {
    window.localStorage.setItem(PANEL_KEY, String(w));
  } catch {
    /* Not kept — it still applies for this page. */
  }
}

/** The strip on the panel's leading edge that drags its width: its left edge where it lies against the right of the
 *  window, its right edge where it lies against the left or floats (the edge with the page beside it). */
function PanelResizer({ target, edge = "left" }: { target: React.RefObject<HTMLElement | null>; edge?: "left" | "right" }) {
  /* THE EDGE SHOWS ITSELF. A strip nobody can see is a feature nobody finds:
     hovering draws a line down the panel's edge, and dragging holds it at full
     strength until the width is let go. */
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(PANEL_KEY));
      if (saved) applyPanelWidth(clampPanelWidth(saved));
    } catch {
      /* Storage refused — the panel opens at its default. */
    }
  }, []);
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Resize the chat panel"
      title="Drag to resize"
      style={{ position: "absolute", top: 0, bottom: 0, ...(edge === "left" ? { left: -3 } : { right: -3 }), width: 8, cursor: "col-resize", zIndex: 5 }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerDown={(e) => {
        setDragging(true);
        const start = e.clientX;
        const from = target.current?.getBoundingClientRect().width ?? PANEL_MIN;
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        document.body.style.userSelect = "none";
        let last = from;
        const move = (ev: PointerEvent) => {
          last = clampPanelWidth(from + (edge === "left" ? start - ev.clientX : ev.clientX - start));
          applyPanelWidth(last);
        };
        /* However the drag ends — released, cancelled, or the capture lost
           to the browser — the edge lets go of its highlight. */
        const up = () => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          el.removeEventListener("lostpointercapture", up);
          document.body.style.userSelect = "";
          setDragging(false);
          setHover(false);
          keepPanelWidth(last);
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("lostpointercapture", up);
      }}
      onDoubleClick={() => {
        applyPanelWidth(PANEL_MIN);
        keepPanelWidth(PANEL_MIN);
      }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          ...(edge === "left" ? { left: 3 } : { right: 3 }),
          width: dragging ? 3 : 2,
          /* Neutral: the edge is a control of the panel, not the agent's. */
          background: dragging ? "var(--ds-text-secondary)" : "var(--ds-border-strong, #a1a1aa)",
          opacity: dragging || hover ? 1 : 0,
          transition: "opacity 120ms ease, width 120ms ease",
        }}
      />
    </div>
  );
}
/* ─── Where the chat sits, where the agent roams ──────────────────────────
   Docked on the right or on the left (beside the navigation), or floating where it is dragged (Ashish, 28 Nov:
   "options like fixed chat box at the left panel, view on right panel, even allow to be floated and dragable. miminize
   the chat box"). Docked, it is the column it used to be: the full height of the window, flush against its edge, the
   page beside it ("When I say dock to left or right I mean take full height of the page like we used have and keep it
   on the left and right not margin"). Floating, it is the frosted card, shorter than the window so it can be put
   somewhere; its corner is kept per browser, like the layout itself (ChatPanelContext). */
const FLOAT_KEY = "navanta.chat-float.v1";
/* Off the window's edges by the panel's inset, so the agent perched on its header keeps his head on screen. */
const EDGE = 16;
/* The floating card's own size, apart from the docked column's width (Ashish, 28 Nov: "let the floating chat be
   adjustable to height and width. but limit the width"): dragged from its sides and its bottom corners (the header
   moves it, and the agent stands on its top edge), kept per browser like its place. Its width runs from the dock's
   360 to 560 and no wider, so it stays a card over the page rather than a second page; its height from 360 to the
   window's. It starts at 360 × 600. */
type FloatSize = { w: number; h: number };
const FLOAT_SIZE_KEY = "navanta.chat-float-size.v1";
const FLOAT_MIN_W = 360;
const FLOAT_MAX_W = 560;
const FLOAT_MIN_H = 360;
const FLOAT_H = 600;
function clampFloatSize(s: FloatSize): FloatSize {
  const maxW = Math.max(FLOAT_MIN_W, Math.min(FLOAT_MAX_W, window.innerWidth - 2 * EDGE));
  const maxH = Math.max(FLOAT_MIN_H, window.innerHeight - 2 * EDGE);
  return {
    w: Math.round(Math.min(Math.max(s.w, FLOAT_MIN_W), maxW)),
    h: Math.round(Math.min(Math.max(s.h, FLOAT_MIN_H), maxH)),
  };
}
const defaultFloatSize = () => clampFloatSize({ w: FLOAT_MIN_W, h: FLOAT_H });
function clampFloat(p: { x: number; y: number }, s: FloatSize) {
  return {
    x: Math.round(Math.min(Math.max(p.x, EDGE), Math.max(EDGE, window.innerWidth - s.w - EDGE))),
    y: Math.round(Math.min(Math.max(p.y, EDGE), Math.max(EDGE, window.innerHeight - s.h - EDGE))),
  };
}
/** First time it floats: on the right, below the top bar. */
function defaultFloat(s: FloatSize) {
  return clampFloat({ x: window.innerWidth - s.w - 40, y: 80 }, s);
}

type FloatEdge = "left" | "right" | "bottom" | "bottom-left" | "bottom-right";
/* Where each handle lies on the card: 8 px across its edge (half outside), the sides starting under the 56 px header
   so they never take the header's drag, the corners 20 px squares. */
const FLOAT_HANDLES: { edge: FloatEdge; box: React.CSSProperties; cursor: string; mark: React.CSSProperties }[] = [
  { edge: "left", box: { left: -4, top: 56, bottom: 16, width: 8 }, cursor: "ew-resize", mark: { left: 3, top: 0, bottom: 0, width: 2 } },
  { edge: "right", box: { right: -4, top: 56, bottom: 16, width: 8 }, cursor: "ew-resize", mark: { right: 3, top: 0, bottom: 0, width: 2 } },
  { edge: "bottom", box: { left: 16, right: 16, bottom: -4, height: 8 }, cursor: "ns-resize", mark: { left: 0, right: 0, bottom: 3, height: 2 } },
  {
    edge: "bottom-left",
    box: { left: -4, bottom: -4, width: 20, height: 20 },
    cursor: "nesw-resize",
    mark: { left: 3, bottom: 3, width: 16, height: 16, borderLeft: "2px solid", borderBottom: "2px solid", borderBottomLeftRadius: 16 },
  },
  {
    edge: "bottom-right",
    box: { right: -4, bottom: -4, width: 20, height: 20 },
    cursor: "nwse-resize",
    mark: { right: 3, bottom: 3, width: 16, height: 16, borderRight: "2px solid", borderBottom: "2px solid", borderBottomRightRadius: 16 },
  },
];

/** The card's size and place after its `edge` has moved by (dx, dy) from `base`: the width kept from 360 to 560 and
 *  inside the window on the side that moves, the height from 360 down to the window's bottom margin. Pulled from the
 *  left, its right edge stays put. */
function resizeFloat(edge: FloatEdge, base: { x: number; y: number } & FloatSize, dx: number, dy: number) {
  const left = edge === "left" || edge === "bottom-left";
  const right = edge === "right" || edge === "bottom-right";
  let w = base.w;
  if (right) w = Math.min(base.w + dx, window.innerWidth - EDGE - base.x);
  if (left) w = Math.min(base.w - dx, base.x + base.w - EDGE);
  w = Math.round(Math.min(Math.max(w, FLOAT_MIN_W), FLOAT_MAX_W));
  const h = edge.startsWith("bottom")
    ? Math.round(Math.max(FLOAT_MIN_H, Math.min(base.h + dy, window.innerHeight - EDGE - base.y)))
    : base.h;
  return { at: { x: left ? base.x + base.w - w : base.x, y: base.y }, size: { w, h } };
}

/** The floating card's resize handles. Each edge shows itself on hover, as the docked column's does; the sides and
 *  the bottom also take the arrow keys (Shift for bigger steps), and a double-click puts that side back to 360 × 600.
 *  While one is held, FloatingAtlas keeps the agent in his seat without balancing: a resize isn't the card being
 *  pulled from under him. */
function FloatResizers({
  at,
  size,
  onResize,
  onDone,
}: {
  at: { x: number; y: number };
  size: FloatSize;
  onResize: (at: { x: number; y: number }, size: FloatSize) => void;
  onDone: (at: { x: number; y: number }, size: FloatSize) => void;
}) {
  const [hover, setHover] = useState<FloatEdge | null>(null);
  const [held, setHeld] = useState<FloatEdge | null>(null);
  const from = useRef<{ px: number; py: number; edge: FloatEdge; base: { x: number; y: number } & FloatSize } | null>(null);
  const last = useRef<{ at: { x: number; y: number }; size: FloatSize } | null>(null);
  const finish = () => {
    if (!from.current) return;
    from.current = null;
    setHeld(null);
    document.body.style.userSelect = "";
    delete document.documentElement.dataset.chatResizing;
    if (last.current) onDone(last.current.at, last.current.size);
    last.current = null;
  };
  useEffect(() => () => {
    document.body.style.userSelect = "";
    delete document.documentElement.dataset.chatResizing;
  }, []);
  const apply = (edge: FloatEdge, dx: number, dy: number, done: boolean) => {
    const r = resizeFloat(edge, { ...at, ...size }, dx, dy);
    onResize(r.at, r.size);
    if (done) onDone(r.at, r.size);
  };
  return (
    <>
      {FLOAT_HANDLES.map(({ edge, box, cursor, mark }) => {
        const side = edge === "left" || edge === "right";
        const keys = side || edge === "bottom";
        const value = side ? size.w : size.h;
        return (
          <div
            key={edge}
            {...(keys
              ? {
                  role: "separator",
                  tabIndex: 0,
                  "aria-orientation": side ? ("vertical" as const) : ("horizontal" as const),
                  "aria-label": side ? `Resize the chat's width from its ${edge} edge` : "Resize the chat's height",
                  "aria-valuenow": value,
                  "aria-valuemin": side ? FLOAT_MIN_W : FLOAT_MIN_H,
                  "aria-valuemax": side ? FLOAT_MAX_W : undefined,
                }
              : { "aria-hidden": true })}
            title={side ? "Drag to change the width (up to 560 px)" : edge === "bottom" ? "Drag to change the height" : "Drag to resize"}
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-iris-400)]"
            style={{ position: "absolute", zIndex: 6, cursor, touchAction: "none", ...box }}
            onPointerEnter={() => setHover(edge)}
            onPointerLeave={() => setHover((h) => (h === edge ? null : h))}
            onPointerDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
              from.current = { px: e.clientX, py: e.clientY, edge, base: { ...at, ...size } };
              last.current = null;
              setHeld(edge);
              e.currentTarget.setPointerCapture(e.pointerId);
              document.body.style.userSelect = "none";
              document.documentElement.dataset.chatResizing = "true";
            }}
            onPointerMove={(e) => {
              const f = from.current;
              if (!f) return;
              const r = resizeFloat(f.edge, f.base, e.clientX - f.px, e.clientY - f.py);
              last.current = r;
              onResize(r.at, r.size);
            }}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
            onDoubleClick={() => {
              /* Back to 360 wide and 600 tall on the sides this handle moves (resizeFloat ignores the other). */
              const fromLeft = edge === "left" || edge === "bottom-left";
              apply(edge, fromLeft ? size.w - FLOAT_MIN_W : FLOAT_MIN_W - size.w, FLOAT_H - size.h, true);
            }}
            onKeyDown={(e) => {
              if (!keys) return;
              const step = e.shiftKey ? 64 : 16;
              const k = e.key;
              const dx = side ? (k === "ArrowRight" ? step : k === "ArrowLeft" ? -step : 0) : 0;
              const dy = !side ? (k === "ArrowDown" ? step : k === "ArrowUp" ? -step : 0) : 0;
              if (!dx && !dy) return;
              e.preventDefault();
              apply(edge, dx, dy, true);
            }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                ...mark,
                /* Neutral, like the docked column's edge: it is a control of the panel, not the agent's. */
                background: mark.borderBottom ? undefined : held === edge ? "var(--ds-text-secondary)" : "var(--ds-border-strong, #a1a1aa)",
                borderColor: held === edge ? "var(--ds-text-secondary)" : "var(--ds-border-strong, #a1a1aa)",
                opacity: held === edge || hover === edge ? 1 : 0,
                transition: "opacity 120ms ease",
                pointerEvents: "none",
              }}
            />
          </div>
        );
      })}
    </>
  );
}

const LAYOUTS: { value: ChatLayout; label: string; hint: string }[] = [
  { value: "left", label: "Dock left", hint: "Full height, beside the navigation" },
  { value: "right", label: "Dock right", hint: "Full height, at the right edge" },
  { value: "float", label: "Float", hint: "Drag it anywhere by its header" },
];
function LayoutIcon({ layout, size }: { layout: ChatLayout; size: number }) {
  if (layout === "float") return <PictureInPicture size={size} />;
  /* The sidebar drawn on the side the chat docks to. */
  return <SidebarSimple size={size} style={layout === "right" ? { transform: "scaleX(-1)" } : undefined} />;
}

/** The header's options (Ashish, 28 Nov: "move history in options"): where the chat sits — dock left, dock right or
 *  float — and the chat history. */
function ChatOptionsMenu({
  layout,
  onPick,
  threads,
  onReopen,
  onRecentActivity,
}: {
  layout: ChatLayout;
  onPick: (next: ChatLayout) => void;
  threads: ChatThreadInfo[];
  onReopen: (id: number) => void;
  onRecentActivity: () => void;
}) {
  return (
    <Popover
      align="end"
      label="Chat history"
      /* 272 px, so it fits inside the panel: it hangs from the ⋯ button, 80 px in from the panel's right edge, and the
         panel (360 px at its narrowest) clips anything past its own edges. At 300 it was cut off on the left (Ashish,
         28 Nov: "the popover is cropping"). */
      panelClassName="w-[272px] p-1.5"
      trigger={({ triggerProps }) => {
        const { ref, ...rest } = triggerProps;
        return (
          <Button ref={ref} {...rest} variant="ghost" size="icon" aria-label="Chat history" title="Chat history" className="size-7 rounded-[12px]">
            <ClockCounterClockwise size={15} />
          </Button>
        );
      }}
    >
      {({ close }) => (
        <ChatOptionsBody
          layout={layout}
          onPick={onPick}
          threads={threads}
          onReopen={onReopen}
          onRecentActivity={onRecentActivity}
          close={close}
          startOn="history"
        />
      )}
    </Popover>
  );
}

const MENU_ROW =
  "flex w-full gap-2 rounded-[8px] px-2 py-1.5 text-left transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-iris-400)]";

/**
 * The menu's two views. Chat history is one button under Position (Ashish, 28 Nov: "keep button for chat history"),
 * and the list opens in its place, with a way back, so the menu stays three choices and a button until it is asked
 * for. The popover mounts this afresh each time it opens, so it always opens on Position.
 */
function ChatOptionsBody({
  layout,
  onPick,
  threads,
  onReopen,
  onRecentActivity,
  close,
  startOn = "menu",
}: {
  layout: ChatLayout;
  onPick: (next: ChatLayout) => void;
  threads: ChatThreadInfo[];
  onReopen: (id: number) => void;
  onRecentActivity: () => void;
  close: () => void;
  /** Which view it opens on (the header's history button opens straight on the history) */
  startOn?: "menu" | "history";
}) {
  const [view, setView] = useState<"menu" | "history">(startOn);
  const backRef = useRef<HTMLButtonElement>(null);
  const historyRef = useRef<HTMLButtonElement>(null);
  const switched = useRef(false);
  /* The button that was pressed leaves with its view, so focus goes to the one that takes it back: otherwise it falls
     to the page, and Tab and Escape stop working inside the menu. */
  useEffect(() => {
    if (!switched.current) return;
    (view === "history" ? backRef : historyRef).current?.focus();
  }, [view]);
  const go = (next: "menu" | "history") => {
    switched.current = true;
    setView(next);
  };

  if (view === "history") {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1">
          <Button
            ref={backRef}
            variant="ghost"
            size="icon"
            aria-label="Back to chat options"
            title="Back"
            className="size-7 rounded-[8px]"
            onClick={() => go("menu")}
          >
            <CaretLeft size={14} weight="bold" />
          </Button>
          <p className="text-[13px] font-medium text-[var(--text-primary)]">Chat history</p>
        </div>
        <div className="border-t border-[var(--border-light)] pt-1">
          <ChatHistoryList
            threads={threads}
            onPick={(id) => {
              close();
              onReopen(id);
            }}
            onRecentActivity={() => {
              close();
              onRecentActivity();
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      <div role="group" aria-label="Chat position" className="flex flex-col gap-0.5">
        <p className="px-2 pb-0.5 pt-1 text-[12px] font-medium text-[var(--text-secondary)]">Position</p>
        {LAYOUTS.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={layout === o.value}
            onClick={() => {
              close();
              onPick(o.value);
            }}
            className={`${MENU_ROW} items-start`}
          >
            <span className="mt-0.5 shrink-0 text-[var(--text-secondary)]">
              <LayoutIcon layout={o.value} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] text-[var(--text-primary)]">{o.label}</span>
              <span className="block text-[12px] text-[var(--text-secondary)]">{o.hint}</span>
            </span>
            {layout === o.value && <Check size={14} weight="bold" className="mt-1 shrink-0 text-[var(--color-iris-600)]" />}
          </button>
        ))}
      </div>
      <div className="border-t border-[var(--border-light)] pt-1">
        <button ref={historyRef} type="button" onClick={() => go("history")} className={`${MENU_ROW} items-center`}>
          <ClockCounterClockwise size={16} className="shrink-0 text-[var(--text-secondary)]" />
          <span className="min-w-0 flex-1 text-[13px] text-[var(--text-primary)]">Chat history</span>
          {threads.length > 0 && (
            <span className="text-[12px] tabular-nums text-[var(--text-secondary)]">{threads.length}</span>
          )}
          <CaretRight size={12} weight="bold" className="shrink-0 text-[var(--text-secondary)]" />
        </button>
      </div>
    </div>
  );
}

/* The AI wordmark colour. Not in our token set — the DS hardcodes the same
   #3b0764 inside ChristySuggestions, so this matches the system's own usage. */
/* The dashboard dock's token, so the two panels read as one (9 Oct). */
const AI_TEXT = "var(--color-iris-800, #3B0764)";

/* The chips are authored per seat AND per page in `@/data/chat-prompts` — see
   `promptsForPage`. They used to be a single fixed four, which on the buyer's
   opportunity feed asked four questions about somebody else's job. */

/** DS outline Button resized to the design's 38px / 12px-radius chip with a
 *  left-aligned label. The DS merges className through twMerge, so these win
 *  over the variant's own height, radius and padding. */
/* Only the two fields it draws. It took a whole `ChatPrompt`, which meant a
   caller with a label and a glyph — the watchlist reasons — had to invent a
   `kind` the chip never reads. */
function SuggestionChip({
  icon: ChipIcon,
  label,
  onSelect,
}: Pick<ChatPrompt, "icon" | "label"> & { onSelect: () => void }) {
  return (
    <Button
      variant="outline"
      fullWidth
      onClick={onSelect}
      className="h-[38px] justify-start rounded-[12px] pl-4 pr-[18px] text-[13px] font-normal"
      iconLeft={<ChipIcon size={14} />}
    >
      <span className="truncate">{label}</span>
    </Button>
  );
}

/* ── The transcript ──────────────────────────────────────────────────────── */

/** Cards are named rather than embedded so the transcript stays serialisable
 *  and a card can re-render from the flow state it belongs to. */
/**
 * Why a planner holds a position.
 *
 * Offered rather than typed. A free-text reason sounds more expressive and is
 * worse for the thing a watchlist is for: six planners write six sentences for
 * one situation, so the list cannot be counted, filtered or reported on, and by
 * the time anybody reads it back the wording tells them less than a label would.
 * These five are the reasons a deployment planner actually parks a line — three
 * of them are waiting on somebody else, two are the position being wrong for a
 * reason the model cannot see.
 *
 * The last one takes a note, because "something else" without one is the free
 * text problem again with an extra click.
 */
/**
 * Why a planner would hold a different figure from the one policy proposed.
 *
 * Picked, not typed — the same rule the watchlist follows, and for the same
 * reason: this text is what the next planner reads when the position breaches
 * again, so it has to be one of a set somebody can search on rather than five
 * different phrasings of "customer asked".
 */
function titleOf(ms: Message[]) {
  for (const m of ms) {
    if (m.kind === "user" || m.kind === "agent") {
      const t = m.text.replace(/\s+/g, " ").trim();
      if (t) return t.length > 72 ? `${t.slice(0, 71).trimEnd()}…` : t;
    }
  }
  return "Conversation";
}

/** How far through the flow each card sits, so a card can tell whether the
 *  conversation has moved past it. */
/**
 * HOW LONG A RUN TAKES TO NARRATE.
 *
 * Every figure in a run is already in the fixtures, so the beats are not a
 * wait for anything — they are what stops the whole answer appearing in one
 * frame and reading as a canned block rather than as work being done. That is
 * the only thing they buy, so they are priced accordingly: roughly half what
 * they were, which puts a three-step read at about two and a half seconds
 * instead of four and a half. Long enough to watch the agent work through it,
 * short enough that a reader who already knows what it says is not held.
 *
 * Gathered here rather than spelled out at each call site, because they only
 * make sense against each other — a step has to outlast a stage, and the pause
 * before the outcome has to outlast a step.
 */
function UserBubble({ text }: { text: string }) {
  return (
    /* Extra room underneath, on top of the transcript's own 12px gap. What
       follows a user bubble is the agent's whole response — an intro, a card, a
       run of steps — and at the same spacing as the steps use between
       themselves, the ask read as the first item of the answer rather than the
       thing being answered. */
    <div className="mb-3 flex justify-end">
      <div
        className="max-w-[85%] rounded-[12px] px-3 py-2"
        style={{ background: "var(--surface-sunken)" }}
      >
        <p className="ds-body" style={{ color: "var(--ds-text-primary)" }}>
          {text}
        </p>
      </div>
    </div>
  );
}

/* The agent's name over its answer, as the dashboard's Atlas dock writes it
   (Ashish, 9 Oct: "the same shell and experience as in the dashboard"). */
function AgentBubble({ text, agent }: { text: string; agent?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="flex items-center gap-1 text-[12px] font-medium" style={{ color: AI_TEXT }}>
        <AiStar size={12} variant="small" />
        {agent ?? "Agent"}
      </span>
      <p className="text-[14px] leading-[1.5]" style={{ color: "var(--text-primary)" }}>
        {text}
      </p>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-2">
      <AiStar size={14} variant="small" className="shrink-0" />
      <span className="flex items-center gap-1" aria-label="Thinking">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full"
            style={{
              background: "var(--ds-text-placeholder)",
              animation: `chat-typing 1s ${i * 0.15}s infinite ease-in-out`,
            }}
          />
        ))}
      </span>
    </div>
  );
}

/** The next claim id, taken off the end of the fixture set. Deterministic —
 *  a random id would differ between the server and the client. */

export interface AgentChatPanelProps {
  /** The agent's name (the portal's seatAgent). */
  agentName: string;
  /** The person's first name, for "Hi, {userName}. I'm here to help." (the portal's seatName). */
  userName: string;
  /** The line under the greeting (the portal's page intro, e.g. "6 loads need you. Ask me:"). */
  contextLine?: React.ReactNode;
  /** The suggested prompts on the empty panel. */
  suggestions?: ChatPrompt[];
  /** Called with a prompt's label (the portal's onChipSelect). Default: sends it. */
  onSuggestionSelect?: (label: string) => void;
  /** The conversation. */
  messages: AgentChatMessage[];
  /** The agent is answering: the typing dots. */
  isThinking?: boolean;
  /** Called with the question when the person sends. */
  onSend: (text: string) => void;
  /** Called by "New" (the portal put the conversation into the history and emptied the panel). */
  onNewChat?: () => void;
  /** Earlier conversations, for the history (options menu / header button). */
  threads?: ChatThreadInfo[];
  /** Reopens an earlier conversation. */
  onReopen?: (id: number) => void;
  /** "Recent activity" in the history menu / the session history button. */
  onRecentActivity?: () => void;
  /** Called with the names of attached files. */
  onAttach?: (names: string[]) => void;
  /** The agent's logo (e.g. Tova's mark): drawn where the portal drew the agent's marble. */
  logoSrc?: string;
  /** The agent's mascot (Atlas, Mercer, Iris, Christy): the empty panel's centre and, with `roams`, the floating seat. */
  mascot?: Mascot | null;
  /** Where the mascot sprites are served. Default "/mascot". */
  mascotAssetBase?: string;
  /** V2 dock chat: the portal's "roaming" agent (its mascot walks the page with FloatingAtlas): no rail, the dock / float
   *  toggle and the options menu in the header, and the chat can float. Default false: V1, the primary right-side panel
   *  (the rail and the docked column). */
  roams?: boolean;
  /** The disclaimer. Default "{agentName} is AI and can make mistakes. Please double-check responses." */
  disclaimer?: string;
}

/** The agent's chat. V1 (primary, the default): the right-side panel, docked full height on the right, folding into the rail
 *  when closed. V2 (dock chat): with `roams` and FloatingAtlas, the bottom ask bar expands into this panel, which can float.
 *  State (open, layout "right" by default) comes from AgentChatProvider. */
export interface AgentRailProps {
  agentName: string;
  onOpen: () => void;
  /** The agent's logo (e.g. Tova's red infinity mark). */
  logoSrc?: string;
  /** The agent's mascot, when it has one (its face is the mark). */
  mascot?: Mascot | null;
  mascotAssetBase?: string;
  /** Play the rail's fade-in. Default false. */
  animate?: boolean;
}

/** The slim right rail the chat folds into: the agent's mark, its name written vertically, and the chat button. */
export function AgentRail({ agentName, onOpen, logoSrc, mascot = null, mascotAssetBase, animate = false }: AgentRailProps) {
  const agent = agentName;
  const openChat = () => onOpen();
  const subject = null;
  return (
      <div
        /* 48px and built like the left rail, which is the Agent Console's own
           treatment and the reason to take it: two rails bookend the page, and
           at 32px against 48px this one read as a scrollbar with a word in it.
           THE WHOLE STRIP OPENS THE PANEL. It used to be the 36px button alone,
           with the marble and the name above it inert — which made a 48px
           column of agent identity into decoration, and left the reader aiming
           at a small target to reach the room it was advertising. The strip is
           the door now, so it takes the hover: one target, one hover state, and
           the button inside it keeps its own for the keyboard. */
        onClick={() => openChat()}
        className={`${animate ? "chat-rail-in " : ""}group/rail flex w-12 shrink-0 cursor-pointer flex-col items-center gap-1 py-3 transition-colors hover:bg-[var(--sidebar-hover-bg,#f5f5f5)]`}
        style={{
          background: "var(--surface-chrome)",
          borderLeft: "1px solid var(--ds-border-default)",
        }}
      >
        {/* Identity, not a control. With a chat button below it there is one
            way to open the panel; a mark that also opened it would be a second,
            and the rail would have two doors to the same room. Vertical,
            because 48px will not hold "Christy" any other way. */}
        <span className="flex flex-col items-center gap-1.5 px-1 py-2">
          {/* The agent's own marble rather than the generic star — larger
              here than in the header, because on a 48px strip it is the only
              thing identifying whose dock this is. "thinking" while collapsed:
              the panel is shut and the agent has still done the legwork behind
              the counts on the page. */}
          <AgentMarble logoSrc={logoSrc} mascot={mascot} mascotAssetBase={mascotAssetBase} agent={agent} size={26} state="thinking" />
          <span
            aria-hidden="true"
            style={{
              writingMode: "vertical-rl",
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: AI_TEXT,
            }}
          >
            {agent}
          </span>
        </span>

        {/* Opens the conversation. Set down from the identity above it: the
            mark and the vertical name are who this is, the button is what you
            can do. */}
        <button
          type="button"
          onClick={(e) => {
            /* The strip already opens it — this is the keyboard's way in, and
               without the stop it would open the same panel twice. */
            e.stopPropagation();
            openChat();
          }}
          aria-label={`Open ${agent}`}
          title={`Open ${agent}`}
          className="group mt-2 flex size-9 cursor-pointer items-center justify-center rounded-lg transition-all hover:bg-[var(--sidebar-hover-bg,#f5f5f5)]"
        >
          <ChatsCircle
            size={20}
            weight="bold"
            className="text-[var(--text-secondary,#4b5563)] transition-colors group-hover:text-[var(--text-primary,#09090b)]"
          />
        </button>
      </div>
  );
}

export function AgentChatPanel({
  agentName,
  userName,
  contextLine,
  suggestions: suggestionsProp = [],
  onSuggestionSelect,
  messages,
  isThinking = false,
  onSend,
  onNewChat,
  threads = [],
  onReopen,
  onRecentActivity,
  onAttach,
  logoSrc,
  mascot = null,
  mascotAssetBase,
  roams: agentRoams = false,
  disclaimer,
}: AgentChatPanelProps) {
  const { open, animate, subject, openChat, closeChat, layout, setLayout, reportThread } = useChatPanel();
  const agent = agentName;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const asideRef = useRef<HTMLElement | null>(null);

  const [detached] = useState(false);
  const [dragX, setDragX] = useState(0);
  const dragFrom = useRef<{ pointerX: number; startX: number } | null>(null);
  /* Where the agent roams (the frosted sheet), the panel docks left or right, or floats where it is dragged (the
     layout, ChatPanelContext). Floating, it stands at `floatAt` (its top-left corner, kept per browser); dragging the
     header of a docked panel lifts it off into a float, and a double-click on a floating header docks it again on the
     side it came from. */
  const [floatAt, setFloatAt] = useState<{ x: number; y: number } | null>(null);
  /* And its size, dragged from its sides and bottom corners (FloatResizers). */
  const [floatSize, setFloatSize] = useState<FloatSize | null>(null);
  const sheetDrag = useRef<{ px: number; py: number; x: number; y: number; torn: boolean; last: { x: number; y: number } | null } | null>(null);
  const lastDock = useRef<"left" | "right">("right");
  useEffect(() => {
    try {
      const v = JSON.parse(window.localStorage.getItem(FLOAT_KEY) ?? "null") as { x: number; y: number } | null;
      if (v && Number.isFinite(v.x) && Number.isFinite(v.y)) setFloatAt(v);
      const s = JSON.parse(window.localStorage.getItem(FLOAT_SIZE_KEY) ?? "null") as FloatSize | null;
      if (s && Number.isFinite(s.w) && Number.isFinite(s.h)) setFloatSize(s);
    } catch {
      /* Nothing kept: it floats at the right the first time, at 360 × 600. */
    }
  }, []);
  /* A window resize re-clamps a floating panel into view. */
  const [, setViewport] = useState(0);
  useEffect(() => {
    const measure = () => setViewport((n) => n + 1);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  /* State as well as the ref, because the cursor is rendered: a ref read during
     render is not a thing React will re-run for, and the grab/grabbing swap has
     to happen on screen. The ref carries the arithmetic, this carries the
     appearance. */
  const [dragging, setDragging] = useState(false);
  const typing = isThinking;
  const [draft, setDraft] = useState("");
  /* DS port: tells the roaming mascot that the reader is typing (it puts on its detective's hat), as the portal did. */
  const drafting = draft.trim().length > 0;
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("atlas:typing", { detail: drafting }));
  }, [drafting]);
  /* DS port: a question sent from the ask bar (FloatingAtlas) lands here, as in the portal. */
  const sendRef = useRef<(asked?: string) => void>(() => {});
  useEffect(() => {
    const onAsk = (e: Event) => {
      const d = (e as CustomEvent<string | { q: string; speak?: boolean }>).detail;
      const q = typeof d === "string" ? d : d?.q;
      if (q) sendRef.current(q);
    };
    window.addEventListener("atlas:ask", onAsk);
    return () => window.removeEventListener("atlas:ask", onAsk);
  }, []);

  const [agentAway, setAgentAway] = useState(false);
  useEffect(() => {
    setAgentAway(document.documentElement.dataset.agentAway === "true");
    const on = (e: Event) => setAgentAway(Boolean((e as CustomEvent<{ away: boolean }>).detail?.away));
    window.addEventListener("atlas:seat", on);
    return () => window.removeEventListener("atlas:seat", on);
  }, []);
  /* Files attached to the next question, by name (the dashboard dock's). */
  const [attached, setAttached] = useState<string[]>([]);
  const fileInput = useRef<HTMLInputElement>(null);
  const askRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [exiting, setExiting] = useState(false);
  const wasOpen = useRef(open);
  useEffect(() => {
    if (wasOpen.current && !open) {
      setExiting(true);
      const t = setTimeout(() => setExiting(false), 240);
      wasOpen.current = open;
      return () => clearTimeout(t);
    }
    wasOpen.current = open;
  }, [open]);

  /* Follow the transcript (DS port: on new messages). */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, typing]);
  const started = messages.length > 0;
  /* DS port: the portal kept the history itself; here the caller does (threads, onReopen, onNewChat). */
  const threadInfos = threads;
  const reopen = (id: number) => onReopen?.(id);
  const putAway = () => {};
  const resetChat = () => onNewChat?.();
  const threadTitle = started ? titleOf(messages) : null;
  useEffect(() => {
    reportThread(threadTitle);
  }, [threadTitle, reportThread]);
  const send = (asked?: string) => {
    const q = (asked ?? draft).trim();
    if (!q) return;
    if (!open) openChat();
    onSend(q);
    if (asked === undefined) setDraft("");
    if (attached.length) setAttached([]);
    if (askRef.current) askRef.current.style.height = "auto";
  };
  sendRef.current = send;
  const onChipSelect = (label: string) => {
    if (label === "Recent activity" && onRecentActivity) return onRecentActivity();
    if (onSuggestionSelect) onSuggestionSelect(label);
    else send(label);
  };
  /* Docked left where the agent roams, the chat's column goes before the page (the portal's [data-chat-side]). */
  const leftColumn = !detached && agentRoams && layout === "left" && (open || exiting);
  useEffect(() => {
    const root = document.documentElement;
    if (leftColumn) root.dataset.chatSide = "left";
    else delete root.dataset.chatSide;
    return () => {
      delete root.dataset.chatSide;
    };
  }, [leftColumn]);
  /* Escape closes the open chat (DS port: added for the library's accessibility bar). */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented && asideRef.current?.contains(document.activeElement)) closeChat();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeChat]);

  /* No rail where the agent roams: it is out on the page with its bar (FloatingAtlas). */
  if (!open && !exiting && agentRoams) return null;


  if (!open && !exiting) {
    /* DS port: the collapsed rail is its own export (AgentRail); its markup is the portal's, unchanged. */
    return <AgentRail agentName={agent} logoSrc={logoSrc} mascot={mascot} mascotAssetBase={mascotAssetBase} animate={animate} onOpen={() => openChat(subject ?? undefined)} />;
  }

  const suggestions = suggestionsProp;
  const overPage = false;

  const overlay = detached;
  /* Where the agent roams (every Atlas seat; Mercer on White Cap's buyer seat), the reader picks where the chat sits
     (`layout`, ChatPanelContext). Docked left or right it is the column it used to be: the full height of the window,
     flush against its edge, the page beside it (Ashish, 28 Nov: "When I say dock to left or right I mean take full
     height of the page like we used have and keep it on the left and right not margin"). Floating, it is the frosted
     sheet that rises from the bottom and lies over the page, the page showing through it, softened (26 Nov: "coming
     from bottom … the background is like cloudy transparent"), dragged anywhere by its header. */
  const roams = !overlay && agentRoams;
  const floating = roams && layout === "float";
  const dockLeft = roams && layout === "left";
  /* The header moves it: a floating card by its header; a docked column lifts off into a float when its header is
     dragged (see `floatAt`). */
  const movable = overlay || roams;
  /* The floating card's size and place, kept inside the window (a resize of the window takes it in). */
  const fs = typeof window !== "undefined" ? clampFloatSize(floatSize ?? defaultFloatSize()) : null;
  const fa = floating && fs ? clampFloat(floatAt ?? defaultFloat(fs), fs) : null;
  /* Picked from the header's position menu. Floating starts where it last floated (or at the right). */
  const pickLayout = (next: ChatLayout) => {
    if (next === "float") {
      if (!floatAt && fs) setFloatAt(defaultFloat(fs));
    } else lastDock.current = next;
    setLayout(next);
  };
  const keepFloat = (at: { x: number; y: number }) => {
    try {
      window.localStorage.setItem(FLOAT_KEY, JSON.stringify(at));
    } catch {
      /* Not kept: it floats here until the page is reloaded. */
    }
  };
  const keepFloatSize = (s: FloatSize) => {
    try {
      window.localStorage.setItem(FLOAT_SIZE_KEY, JSON.stringify(s));
    } catch {
      /* Not kept: it keeps this size until the page is reloaded. */
    }
  };
  /* On Inventory planning, where the buy plan's table runs edge to edge, the panel keeps its docked shape — full height, against the
     window's edge — but lies over the page instead of taking a column from it (Ashish, 27 Oct: "make this chat as over the page chat
     rather than in the page chat"; then, of the floating card: "no. not like this it should be attached … but it should be over the
     page"). */

  return (
    <>
    <div
      ref={panelRef}
      /* The entrance classes only where something actually changed — see
         `animate`. On the first paint the panel is simply there, at its width,
         with no slide. */
      data-chat-column={roams && !floating ? "true" : undefined}
      className={
        floating
          ? exiting
            ? "chat-sheet-out"
            : animate
              ? "chat-sheet-in"
              : ""
          : overlay
          ? exiting
            ? "chat-overlay-out"
            : animate
              ? "chat-overlay-in"
              : ""
          : `shrink-0 overflow-hidden ${
              exiting ? "chat-dock-out" : animate ? "chat-dock-in" : ""
            }`
      }
      style={
        floating && fa && fs
          ? /* Floating: where it was dragged, at the size it was given (FloatResizers). No filter here: a filter on this
               box would stop the panel's frosted blur from reaching the page. The shadow is the panel's own. */
            { position: "fixed", left: fa.x, top: fa.y, height: fs.h, zIndex: 40 }
          : overlay
          ? {
              position: "fixed",
              /* Clear of all three edges rather than flush to them. Flush, a
                 floating panel is indistinguishable from a docked one that
                 lost its column — the gap is what says it is over the page,
                 and it is what lets the corners be round. */
              top: "var(--chat-panel-inset)",
              right: `calc(var(--chat-panel-inset) + ${dragX}px)`,
              bottom: "var(--chat-panel-inset)",
              zIndex: 40,
              /* Cast DOWN and out, not sideways. The old shadow came off the
                 right edge only, which was right for a panel welded to it and
                 wrong for a card with air on three sides. */
              filter: "drop-shadow(0 6px 24px rgba(10,24,48,0.16))",
            }
          : overPage
            ? {
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 40,
                /* Over the page, so it casts a shadow onto it from its leading edge. */
                boxShadow: "-8px 0 24px -12px rgba(10,24,48,0.22)",
              }
            : dockLeft
              ? /* Docked left: the column goes between the navigation and the page (globals.css, [data-chat-side]). */
                { order: 1 }
              : undefined
      }
    >
      <aside
        ref={asideRef}
        aria-label={`${agent} chat`}
        data-chat-dock="true"
        className={`relative flex h-full flex-col justify-between${
          overlay || floating
            ? ""
            : exiting
              ? dockLeft
                ? " chat-panel-out-left"
                : " chat-panel-out"
              : animate
                ? dockLeft
                  ? " chat-panel-in-left"
                  : " chat-panel-in"
                : ""
        }`}
        style={{
          width: floating && fs ? fs.w : overlay ? "var(--chat-panel-overlay-w)" : "var(--chat-panel-w)",
          background: floating ? "color-mix(in srgb, var(--surface-chrome) 62%, transparent)" : "var(--surface-chrome)",
          ...(floating ? { backdropFilter: "blur(22px) saturate(1.5)", WebkitBackdropFilter: "blur(22px) saturate(1.5)" } : {}),
          /* A CARD when it floats, a COLUMN when it docks. Floating it has air
             on three sides, so it is outlined all the way round and rounded;
             docked it is flush against the page and only its leading edge is
             an edge at all — a border on the other three would draw lines
             along the window's own sides. */
          ...(overlay || floating
            ? {
                border: floating ? "1px solid rgba(255,255,255,0.55)" : "1px solid var(--ds-border-default)",
                borderRadius: 16,
                /* So the header and the composer take the corners with it. */
                overflow: "hidden",
              }
            : dockLeft
              ? { borderRight: "1px solid var(--ds-border-default)" }
              : { borderLeft: "1px solid var(--ds-border-default)" }),
          boxShadow: floating ? "0 18px 44px -12px rgba(10,24,48,0.28), 0 1px 2px 0 rgba(10,24,48,0.08)" : "0px 1px 2px 0px rgba(10,24,48,0.1)",
        }}
      >
        {/* Docked, the edge facing the page sets the column's width; floating, the card has its own handles (below). */}
        {!floating && <PanelResizer target={asideRef} edge={roams && layout !== "right" ? "right" : "left"} />}
        {/* Header */}
        {/* THE HEADER IS THE HANDLE. Only when floating — docked, the panel is a
            column in the layout and there is nowhere for it to go. Pointer
            capture rather than window listeners so a fast drag cannot outrun
            the element, and a bail-out on any control inside the bar so the
            New, history and close buttons still take their own clicks. */}
        <div
          data-chat-header
          /* Where the agent roams he stands in the header, and his name and the controls sit level with his legs (Ashish,
             28 Nov: "let this be aligned around legs of the mascot"): the row is centred 15 px above the header's bottom,
             and FloatingAtlas stands him with his legs on the row's middle. Docked, the header is 72 px, so his head
             (Mercer's hat) stays on screen at the top of the window; floating, it is 56 px and his head rises over the
             card's top edge, as before. */
          className={`flex w-full shrink-0 items-center justify-between px-4 ${
            roams ? (floating ? "h-[56px] pb-0 pt-[26px]" : "h-[72px] pb-0 pt-[42px]") : "h-[48px] py-3"
          }`}
          /* No text selection while it is a handle. Dragging the bar was
             highlighting the agent's own name as it went, which reads as the
             panel breaking rather than moving. */
          style={
            movable
              ? { cursor: dragging ? "grabbing" : "grab", userSelect: "none" }
              : undefined
          }
          onPointerDown={
            movable
              ? (e) => {
                  /* Not from a control, nor from inside the header's menus (they open in it). */
                  if ((e.target as HTMLElement).closest("button, a, input, [role='dialog']")) return;
                  if (roams) {
                    /* Floating, it follows the pointer; docked, it stays put until the pointer has really moved, then
                       lifts off into a float under it. */
                    const r = panelRef.current?.getBoundingClientRect();
                    sheetDrag.current = { px: e.clientX, py: e.clientY, x: r?.left ?? 0, y: r?.top ?? 0, torn: floating, last: null };
                    if (floating) setDragging(true);
                  } else {
                    dragFrom.current = { pointerX: e.clientX, startX: dragX };
                    setDragging(true);
                  }
                  e.currentTarget.setPointerCapture(e.pointerId);
                }
              : undefined
          }
          onPointerMove={
            movable
              ? (e) => {
                  const d = sheetDrag.current;
                  if (roams && d) {
                    const dx = e.clientX - d.px;
                    const dy = e.clientY - d.py;
                    if (!d.torn) {
                      if (Math.hypot(dx, dy) < 6) return;
                      d.torn = true;
                      lastDock.current = layout === "left" ? "left" : "right";
                      setLayout("float");
                      setDragging(true);
                    }
                    d.last = clampFloat({ x: d.x + dx, y: d.y + dy }, fs ?? defaultFloatSize());
                    setFloatAt(d.last);
                    return;
                  }
                  const from = dragFrom.current;
                  if (!from) return;
                  /* Rightward travel is negative offset, so the panel cannot be
                     pushed past its resting place; leftward stops where the
                     panel would leave the window. Clamped on both ends, because
                     a panel dragged off-screen is a panel the reader has to
                     reload the page to get back. */
                  const width = panelRef.current?.getBoundingClientRect().width ?? PANEL_MIN;
                  const max = Math.max(0, window.innerWidth - width - 24);
                  setDragX(Math.min(max, Math.max(0, from.startX + (from.pointerX - e.clientX))));
                }
              : undefined
          }
          onPointerUp={
            movable
              ? (e) => {
                  if (sheetDrag.current?.last) keepFloat(sheetDrag.current.last);
                  sheetDrag.current = null;
                  dragFrom.current = null;
                  setDragging(false);
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
                }
              : undefined
          }
          onPointerCancel={movable ? () => { sheetDrag.current = null; dragFrom.current = null; setDragging(false); } : undefined}
          onDoubleClick={
            roams
              ? floating
                ? (e) => {
                    if (!(e.target as HTMLElement).closest("button, a, input, [role='dialog']")) setLayout(lastDock.current);
                  }
                : undefined
              : movable
                ? () => setDragX(0)
                : undefined
          }
          title={
            roams
              ? floating
                ? "Drag to move · double-click to dock it again"
                : "Drag to float the chat"
              : movable
                ? "Drag to move · double-click to send it back"
                : undefined
          }
        >
          <span className="flex min-w-0 items-center gap-2">
            {/* The agent's own marble rather than the generic star: a star
                says "AI", the marble says WHICH agent you are talking to — and
                it is the same mark the collapsed rail carries, so the two
                states are recognisably one dock. "listening", because the
                composer below it is open and waiting. */}
            <span className="flex items-center gap-2">
              {/* The agent symbol (Atlas's globe with its ring), not his face: in Fossil Atlas himself is out on the page (Ashish, 26 Nov: "use our agent symbol here … we had an icon earlier with the ring"). */}
              {agentRoams && mascot ? (
                /* Atlas himself sits here while the chat is open, in place of his icon: FloatingAtlas teleports him
                   into this seat (Ashish, 27 Nov: "I had meant in place of this icon. like we had put for the center
                   chat"). */
                /* Dragged out of it while the chat is open, the seat holds a "Call home" chip, as his bar's seat does
                   (Ashish, 28 Nov: "need bring home button here as well to bring the agent home"): a click teleports
                   him back into it. */
                <span
                  data-atlas-seat
                  aria-hidden={agentAway ? undefined : true}
                  /* Empty until the conversation starts (the agent stands in the middle of the chat then): the name
                     sits at the left (Ashish, 29 Nov: "move the heading on the left for this instance") */
                  style={{ display: "inline-flex", alignItems: "center", minWidth: started || agentAway ? 56 : 0, height: 18, flexShrink: 0 }}
                >
                  {agentAway && (
                    <button
                      type="button"
                      aria-label={`Call ${agent} home`}
                      title={`Call ${agent} home`}
                      onClick={() => {
                        setAgentAway(false);
                        window.dispatchEvent(new CustomEvent("atlas:seat-call"));
                      }}
                      onDoubleClick={(e) => e.stopPropagation()}
                      className="flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-[10px] border px-2 text-[12px] font-medium transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--color-iris-400)]"
                      style={{ cursor: "pointer", borderColor: "var(--border-light)", color: "var(--text-secondary)", background: "var(--surface-base)" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- the agent's own mark, a small PNG */}
                      <ArrowUUpLeft size={15} weight="bold" aria-hidden="true" />
                      Call home
                    </button>
                  )}
                </span>
              ) : (
                <AgentMarble logoSrc={logoSrc} mascot={mascot} mascotAssetBase={mascotAssetBase} agent={agent} size={18} state="listening" symbol={agentRoams} />
              )}
              {/* 14 px (Ashish, 28 Nov: "use smaller text for this"): the agent himself stands in the header now, so
                  his name only needs to label him. No "AI Agent" badge after it either ("remove the AI agent
                  context"): the line under the composer already says he is AI and to check his answers. */}
              <span style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.5, color: AI_TEXT }}>
                {agent}
              </span>
            </span>
          </span>
          <span className="flex items-center gap-1">
            {/* What this agent has already done on this seat, without asking for
                it in the composer. The activity trail existed as a chat prompt
                somebody had to know to type; a header button is where a reader
                looks for "what happened before I got here". */}
            {/* The dashboard dock's controls, in its order: New, then the
                history, then close (9 Oct). */}
            {started && (
              <Button
                variant="ghost"
                size="sm"
                iconLeft={<ArrowUUpLeft />}
                onClick={() => {
                  /* The conversation it replaces is kept in the history. */
                  putAway();
                  resetChat();
                }}
                className="h-7 rounded-[12px] px-2 text-[12px] font-normal"
              >
                New
              </Button>
            )}
            {roams ? (
              /* Where the agent roams: one options menu, where the chat sits and the chat history (Ashish, 28 Nov:
                 "move history in options"). */
              <>
              {/* One click to attach or detach the chat (Ashish, 29 Nov: "make this a one click button to attch or
                  de-atach"): docked, it floats; floating, it docks back on the side it came from */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => pickLayout(layout === "float" ? lastDock.current : "float")}
                aria-label={layout === "float" ? "Attach the chat" : "Detach the chat"}
                title={layout === "float" ? `Attach: dock it on the ${lastDock.current}` : "Detach: float it, drag it anywhere"}
                className="size-7 rounded-[12px]"
              >
                {layout === "float" ? <SidebarSimple size={15} style={lastDock.current === "right" ? { transform: "scaleX(-1)" } : undefined} /> : <PictureInPicture size={15} />}
              </Button>
              <ChatOptionsMenu
                layout={layout}
                onPick={pickLayout}
                threads={threadInfos}
                onReopen={reopen}
                onRecentActivity={() => onChipSelect("Recent activity")}
              />
              </>
            ) : (
              /* What this agent has already done on this seat. */
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onChipSelect("Recent activity")}
                aria-label="Session history"
                title="Session history"
                className="size-7 rounded-[12px]"
              >
                <ClockCounterClockwise size={14} />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              /* One way out (Ashish, 29 Nov: "both do the same thing, can you keep only one"): where the agent roams, the
                 chat goes down into its bar as it is (the bar's expand button opens it again, and it is in Chat history) */
              onClick={closeChat}
              aria-label={roams ? "Close chat" : "Collapse chat"}
              title={roams ? `Close: the chat waits in ${agent}'s bar` : undefined}
              className="size-7 rounded-[12px]"
            >
              <X size={14} />
            </Button>
          </span>
        </div>

        {/* Body */}
        <div className="flex min-h-px flex-1 items-stretch px-2 pb-2">
          {/* No outline round the conversation (Ashish, 28 Nov: "remove this kind of outline"). Docked, it is the
              column's own white, so the conversation simply fills the column; floating, the white still sets it off
              from the frosted glass around it. */}
          <div
            className="flex min-w-px flex-1 flex-col justify-end gap-3 overflow-hidden rounded-[16px]"
            style={{ background: "var(--surface-base)" }}
          >
            {started ? (
              /* Transcript */
              <div
                ref={scrollRef}
                className="chat-transcript hide-scrollbar flex min-h-px flex-1 flex-col gap-3 overflow-y-auto px-3 pt-3 pb-6"
              >
                {messages.map((m) => {
                  if (m.kind === "user") return <UserBubble key={m.id} text={m.text} />;
                  if (m.kind === "agent") return <AgentBubble key={m.id} text={m.text} agent={agent} />;
                  return <div key={m.id}>{m.node}</div>;
                })}
                {typing && <TypingDots />}
              </div>
            ) : (
              /* Empty state — the Agent Console's own shape.
                 This is the one moment in the panel with nothing in it: no
                 question asked, no answer to read. So it is the one place the
                 agent introduces ITSELF rather than marking a line of
                 somebody else's text — a 56px marble, centred, and the
                 reader's name in front of it. Every reply below goes back to
                 the small star at the head of its paragraph, where a marble
                 would be a second subject competing with the sentence. */
              <div className="flex min-h-px flex-1 flex-col items-center justify-center gap-6 px-3">
                <div className="flex w-full flex-col items-center gap-3">
                  {/* Sustained, and a little faster. Everywhere else the
                      marble settles after ten seconds because a mark that has
                      said what it needs to say should stop; here it IS the
                      subject, and a still sphere on an empty panel reads as a
                      picture of an agent rather than one waiting. Nothing
                      behind or under it — the shader already lights the
                      sphere. */}
                  {/* The agent's icon at 88px on the empty panel, for every seat (Ashish, 18 Nov: "increase the icon size here as
                      standard"). An agent with a mascot stands here in full instead: it waves on a click, can be
                      picked up and dropped, and puts on its detective's hat to read what the reader is typing. */}
                  {/* Where Atlas roams the page (FloatingAtlas), the panel shows no Atlas at all: he is already out on the page
                      (Ashish, 26 Nov: "no need to show the face here"). */}
                  {/* A roaming agent stands here, in the middle above the greeting, until the conversation starts (Ashish,
                      29 Nov: "have the agent in center, above the Hi stephanie name until user has started the chat"):
                      FloatingAtlas draws it over this spot, then moves it up to its seat in the header. */}
                  {/* DS port: a roaming agent without a mascot (Tova, Sawyer floated) keeps its logo here. */}
                  {agentRoams && mascot ? (
                    <div data-atlas-hello aria-hidden="true" style={{ width: 120, height: 128, flexShrink: 0 }} />
                  ) : mascot ? (
                    <GlobeMascot
                      mascot={mascot ?? undefined}
                      assetBase={mascotAssetBase}
                      stayInside='[data-chat-dock="true"]'
                      variant="full"
                      size={128}
                      interactive
                      inspecting={draft.trim().length > 0}
                      alt={`${agent}. Click to wave hello`}
                    />
                  ) : (
                    <AgentMarble
                      logoSrc={logoSrc}
                      mascot={mascot}
                      mascotAssetBase={mascotAssetBase}
                      agent={agent}
                      size={88}
                      state="listening"
                      sustain
                      speed={2}
                    />
                  )}
                  <div
                    className="flex w-full flex-col items-center gap-1 text-center"
                    style={{ color: "var(--ds-text-primary)" }}
                  >
                    {/* By name. The panel knows whose seat it is sitting in and
                        the agent works alongside one person all day; opening
                        with "I'm here to help" to nobody in particular was the
                        one line in the portal that could have been on any
                        screen in any product. */}
                    <p style={{ fontSize: 15, lineHeight: 1.5, fontWeight: 500 }}>
                      Hi, {userName}. I&rsquo;m here to help.
                    </p>
                    <p
                      style={{
                        fontSize: 13.5,
                        lineHeight: 1.45,
                        color: "var(--ds-text-secondary)",
                      }}
                    >
                      {subject
                        ? `Contacting ${subject.party} about ${subject.ref}. Choose something:`
                        : contextLine}
                    </p>
                  </div>
                </div>

                {/* One column. Two put a half-panel of width behind each chip,
                    which truncated every prompt worth reading — "Where is the
                    mon…", "How much value …". These are questions, and a
                    question you cannot finish reading is not one you can pick. */}
                <div className="flex w-full flex-col gap-2">
                  {suggestions.map((s) => (
                    <SuggestionChip key={s.label} {...s} onSelect={() => onChipSelect(s.label)} />
                  ))}
                </div>
              </div>
            )}

            {/* Follow-up prompts, docked just above the composer — the "what
                to ask next" the last run surfaced. Clicking one drops it into
                the composer, ready to send or edit. */}

            {/* Composer */}
            {/* NO TOP PADDING. The column above already sets the gap between
                the transcript and this — `gap-3` — and an 8px top pad here
                stacked on top of it for 20px of dead space between the last
                card and a composer that carries its own edge and shadow. One
                source for one gap; the bottom pad stays, because nothing below
                is setting it. */}
            <div className="flex w-full shrink-0 flex-col gap-2.5 px-3 py-2">
              <div
                className="chat-composer flex w-full flex-col items-stretch gap-2 rounded-[12px] pb-[13px] pl-[17px] pr-[15px] pt-[13px]"
                /* Its border only, no drop shadow (Ashish, 28 Nov: "dropshadow is not needed on this"). */
                style={{ background: "var(--surface-base)" }}
              >
                {/* A textarea, not an input, and bare rather than the DS
                    control — the composer card already owns the border, padding
                    and shadow, and an <input> can only ever scroll sideways.
                    What people type here is a sentence about a purchase order,
                    and the drafts this panel writes are longer than the box: at
                    one line "Move the reorder point to 327 units on
                    SKU HH5605-5605" arrives with its head already cut off.
                    Grows with the text and stops at five lines, after which it
                    scrolls rather than eating the transcript. */}
                {/* Files the reader attached, inside the box, as the dashboard dock
                    shows them. Named only — the demo does not read the file. */}
                {attached.length > 0 && (
                  <div className="flex w-full flex-wrap items-center gap-1.5">
                    {attached.map((name) => (
                      <span
                        key={name}
                        className="inline-flex max-w-full items-center gap-1 rounded-[6px] border px-2 py-1 text-[11px]"
                        style={{ borderColor: "var(--ds-border-default)", color: "var(--text-secondary)" }}
                      >
                        <Paperclip size={11} />
                        <span className="truncate">{name}</span>
                        <button
                          type="button"
                          onClick={() => setAttached((list) => list.filter((n) => n !== name))}
                          aria-label={`Remove ${name}`}
                          className="shrink-0 cursor-pointer opacity-70 hover:opacity-100"
                        >
                          <X size={10} weight="bold" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <textarea
                  ref={askRef}
                  rows={2}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = `${Math.min(120, el.scrollHeight)}px`;
                  }}
                  onKeyDown={(e) => {
                    /* Enter sends, shift-enter breaks the line — the textarea
                       would otherwise swallow Enter as a newline. */
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  placeholder="Ask any question..."
                  aria-label={`Ask ${agent} a question`}
                  className="w-full resize-none border-0 bg-transparent p-0 text-[14px] outline-none placeholder:text-[var(--text-muted)]"
                  style={{ lineHeight: "20px", minHeight: 44, maxHeight: 120, overflowY: "auto" }}
                />
                <div className="flex w-full items-center gap-1">
                  <input
                    ref={fileInput}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      const names = Array.from(e.target.files ?? []).map((f) => f.name);
                      if (names.length) setAttached((list) => [...new Set([...list, ...names])]);
                      e.target.value = "";
                    }}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Attach a file"
                    title="Attach a file"
                    onClick={() => fileInput.current?.click()}
                    className="size-6 rounded-[8px]"
                  >
                    <Paperclip size={15} />
                  </Button>
                  {/* No pin beside attach (Ashish, 28 Nov: "the pin button is not needed"). */}
                  <span className="ml-auto" />
                  <Button
                    variant="primary"
                    size="icon"
                    aria-label="Send"
                    onClick={() => send()}
                    disabled={draft.trim().length === 0}
                    className="size-6 rounded-[8px]"
                    style={{ background: "var(--btn-primary-bg)" }}
                  >
                    <ArrowUp size={16} weight="bold" color="#FFFFFF" />
                  </Button>
                </div>
              </div>
              <p
                className="w-full text-center"
                style={{ fontSize: 12, lineHeight: 1.5, color: "var(--ds-text-placeholder)" }}
              >
                {`${agent} is AI and can make mistakes. Please double-check responses.`}
              </p>
            </div>
          </div>
        </div>
      </aside>
      {floating && fa && fs && (
        <FloatResizers
          at={fa}
          size={fs}
          onResize={(at, size) => {
            setFloatAt(at);
            setFloatSize(size);
          }}
          onDone={(at, size) => {
            keepFloat(at);
            keepFloatSize(size);
          }}
        />
      )}
    </div>
    </>
  );
}
