"use client";

import * as React from "react";
import { ArrowsOutSimple, DotsSixVertical, Microphone, PaperPlaneRight } from "@phosphor-icons/react";
import { cn } from "../../../utils/cn";
import { AgentMascot } from "./AgentMascot";

/** Where the floating bar rests along the bottom of the page. */
export type AgentAskBarPlacement = "left" | "center" | "right";

const PLACEMENTS: AgentAskBarPlacement[] = ["left", "center", "right"];
const FIELD_MAX_H = 20 * 5 + 22;

export interface AgentAskBarProps {
  /** The agent's name: the placeholder "Ask {agentName} anything" and the button labels. */
  agentName: string;
  /** Called with the trimmed question on send (Cmd / Ctrl + Enter or the send button). The field then clears. */
  onSend: (text: string) => void;
  /** The mascot image at the bar's left end. Omit for the AI star. */
  mascotSrc?: string;
  /** Called when the mic is pressed. Omit to hide the mic. */
  onMicToggle?: () => void;
  /** The mic is on: it fills and pulses, the field reads `listeningText`. Default false. */
  isListening?: boolean;
  /** What has been heard so far, shown read-only while listening. */
  listeningText?: string;
  /** Opens the full chat. Omit to hide the expand button. */
  onExpand?: () => void;
  /** A conversation is waiting in the chat: a dot on the expand button. Default false. */
  hasOpenConversation?: boolean;
  /** Where the bar rests. Controlled with `onPlacementChange`; default `'center'`. */
  placement?: AgentAskBarPlacement;
  /** Called when the grip is dragged or arrowed to another place. Omit to hide the grip. */
  onPlacementChange?: (placement: AgentAskBarPlacement) => void;
  /** Placeholder. Default `"Ask {agentName} anything"`. */
  placeholder?: string;
  /** Disables the field and its buttons. Default false. */
  isDisabled?: boolean;
  /** Pin the bar to the bottom of the viewport (`position: fixed`). Default true; false lays it out in flow. */
  isFixed?: boolean;
  /** Bar width in px. Default 560. */
  width?: number;
  className?: string;
}

const iconBtn =
  "grid size-[30px] shrink-0 place-items-center rounded-[8px] transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed disabled:opacity-50";

/**
 * A floating pill to ask the agent from anywhere on the page: its mascot at the left, a field that grows to
 * five lines, then mic, send, expand-to-chat and a grip that moves the bar left, centre or right.
 */
export function AgentAskBar({
  agentName,
  onSend,
  mascotSrc,
  onMicToggle,
  isListening = false,
  listeningText = "",
  onExpand,
  hasOpenConversation = false,
  placement = "center",
  onPlacementChange,
  placeholder,
  isDisabled = false,
  isFixed = true,
  width = 560,
  className,
}: AgentAskBarProps) {
  const [draft, setDraft] = React.useState("");
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const dragging = React.useRef(false);
  const [isMoving, setIsMoving] = React.useState(false);

  React.useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(FIELD_MAX_H, el.scrollHeight)}px`;
    el.style.overflowY = el.scrollHeight > FIELD_MAX_H ? "auto" : "hidden";
  }, [draft, listeningText, isListening]);

  const send = () => {
    const text = (isListening ? listeningText : draft).trim();
    if (isDisabled || !text) return;
    onSend(text);
    setDraft("");
  };

  const step = (dir: -1 | 1) => {
    const i = PLACEMENTS.indexOf(placement);
    const next = PLACEMENTS[Math.max(0, Math.min(2, i + dir))];
    if (next !== placement) onPlacementChange?.(next);
  };

  const placeFromX = (x: number) => {
    const third = window.innerWidth / 3;
    const next: AgentAskBarPlacement = x < third ? "left" : x > third * 2 ? "right" : "center";
    if (next !== placement) onPlacementChange?.(next);
  };

  const fixedStyle: React.CSSProperties = isFixed
    ? {
        position: "fixed",
        bottom: 24,
        zIndex: 50,
        ...(placement === "left"
          ? { left: 24 }
          : placement === "right"
            ? { right: 24 }
            : { left: "50%", translate: "-50% 0" }),
      }
    : {};

  return (
    <div
      role="region"
      aria-label={`Ask ${agentName}`}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button, textarea")) return;
        e.preventDefault();
        inputRef.current?.focus();
      }}
      className={cn(
        "ds-agent-ask-bar flex items-end gap-1 rounded-[16px] border border-transparent bg-[var(--surface-base)] pr-2 text-[var(--text-primary)]",
        isDisabled ? "opacity-60" : "cursor-text",
        className,
      )}
      style={{ width, maxWidth: "calc(100vw - 48px)", minHeight: 44, ...fixedStyle }}
    >
      <span className="ml-1.5 flex h-[42px] shrink-0 items-center pl-1 pr-1">
        <AgentMascot src={mascotSrc} size={32} />
      </span>
      <textarea
        ref={inputRef}
        rows={1}
        value={isListening ? listeningText : draft}
        readOnly={isListening}
        disabled={isDisabled}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.nativeEvent.isComposing) {
            e.preventDefault();
            send();
          } else if (e.key === "Escape") {
            setDraft("");
            e.currentTarget.blur();
          }
        }}
        placeholder={isListening ? "Listening…" : (placeholder ?? `Ask ${agentName} anything`)}
        aria-label={`Ask ${agentName}`}
        aria-keyshortcuts="Meta+Enter Control+Enter"
        className="min-w-0 flex-1 resize-none bg-transparent py-[11px] text-[14px] leading-[20px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] disabled:cursor-not-allowed"
        style={{ maxHeight: FIELD_MAX_H }}
      />
      {onMicToggle && (
        <button
          type="button"
          disabled={isDisabled}
          aria-label={isListening ? "Stop listening" : `Talk to ${agentName}`}
          aria-pressed={isListening}
          onClick={onMicToggle}
          className={cn(
            iconBtn,
            "mb-[6px]",
            isListening
              ? "ds-agent-listening bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]"
              : "text-[var(--text-secondary)]",
          )}
        >
          <Microphone size={16} weight={isListening ? "fill" : "regular"} />
        </button>
      )}
      <button
        type="button"
        disabled={isDisabled}
        aria-label={`Send to ${agentName}`}
        title="Send (Cmd or Ctrl + Enter)"
        onClick={send}
        className={cn(iconBtn, "mb-[6px] text-[var(--text-primary)]")}
      >
        <PaperPlaneRight size={16} weight="fill" />
      </button>
      {onExpand && (
        <>
          <span aria-hidden="true" className="mb-[13px] h-[18px] w-px shrink-0 bg-[var(--border-default)]" />
          <button
            type="button"
            disabled={isDisabled}
            onClick={onExpand}
            aria-label={hasOpenConversation ? "Open your chat" : `Open the chat with ${agentName}`}
            title={hasOpenConversation ? "Open your chat" : `Open the chat with ${agentName}`}
            className={cn(iconBtn, "relative mb-[6px] text-[var(--text-secondary)]")}
          >
            <ArrowsOutSimple size={16} />
            {hasOpenConversation && (
              <span aria-hidden="true" className="absolute right-[5px] top-[5px] size-[7px] rounded-full bg-[var(--primary)] ring-2 ring-[var(--surface-base)]" />
            )}
          </button>
        </>
      )}
      {onPlacementChange && (
        <button
          type="button"
          disabled={isDisabled}
          aria-label={`Move ${agentName}'s bar to the left, centre or right`}
          aria-keyshortcuts="ArrowLeft ArrowRight"
          title="Drag, or use the arrow keys, to move it left, centre or right"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              step(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              step(1);
            }
          }}
          onDoubleClick={() => onPlacementChange("center")}
          onPointerDown={(e) => {
            dragging.current = true;
            setIsMoving(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (dragging.current) placeFromX(e.clientX);
          }}
          onPointerUp={(e) => {
            dragging.current = false;
            setIsMoving(false);
            e.currentTarget.releasePointerCapture(e.pointerId);
          }}
          className="mb-[7px] grid h-[30px] w-[14px] shrink-0 place-items-center rounded-[6px] text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          style={{ cursor: isMoving ? "grabbing" : "grab", touchAction: "none" }}
        >
          <DotsSixVertical size={14} weight="bold" />
        </button>
      )}
    </div>
  );
}
