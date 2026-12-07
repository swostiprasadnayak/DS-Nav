"use client";

import * as React from "react";
import {
  ArrowUp,
  ClockCounterClockwise,
  Paperclip,
  PictureInPicture,
  SidebarSimple,
  X,
  type Icon,
} from "@phosphor-icons/react";
import { cn } from "../../../utils/cn";
import { Button } from "../../Button";
import { AiStar } from "../AiStar";
import { AgentMascot } from "./AgentMascot";

/** Docked: a full-height column at the edge. Floating: a card over the page, the mascot over its top edge. */
export type AgentChatPanelMode = "docked" | "floating";

export interface AgentChatMessage {
  id: string;
  /** Who wrote it: the person (a right-hand bubble) or the agent (its name over the answer). */
  role: "user" | "agent";
  /** The message. A string, or any node (a card, a list) for the agent's richer answers. */
  content: React.ReactNode;
}

export interface AgentChatSuggestion {
  /** The prompt as written on the button; it is what `onSuggestionSelect` receives. */
  label: string;
  /** A Phosphor icon before the label. */
  icon?: Icon;
}

export interface AgentChatPanelProps {
  /** The agent's name: in the header, over its answers, in the disclaimer. */
  agentName: string;
  /** Docked or floating. Default `'docked'`. */
  mode?: AgentChatPanelMode;
  /** Called with the other mode when the dock / float toggle is pressed. Omit to hide the toggle. */
  onModeChange?: (mode: AgentChatPanelMode) => void;
  /** Closes the panel (header X and Escape). */
  onClose: () => void;
  /** Opens the chat history. Omit to hide the history button. */
  onHistory?: () => void;
  /** The mascot image for the header, the floating overlap and the empty state. Omit for the AI star. */
  mascotSrc?: string;
  /** The person's first name, for the greeting "Hi, {userName}. I'm here to help." */
  userName?: string;
  /** One line under the greeting on what the agent can see from here. */
  contextLine?: React.ReactNode;
  /** Prompt buttons in the empty state. */
  suggestions?: AgentChatSuggestion[];
  /** Called with a suggestion's label. */
  onSuggestionSelect?: (label: string) => void;
  /** The conversation. Empty shows the greeting and the suggestions. */
  messages?: AgentChatMessage[];
  /** The agent is working on an answer: three dots after the last message. Default false. */
  isThinking?: boolean;
  /** A problem to show over the composer (e.g. the answer failed). */
  error?: string;
  /** Called with the trimmed text when the person sends. The composer then clears. */
  onSend: (text: string) => void;
  /** Called when the attach button is pressed. Omit to hide it. */
  onAttach?: () => void;
  /** Composer placeholder. Default `"Ask any question..."`. */
  placeholder?: string;
  /** The line under the composer. Default `"{agentName} is AI and can make mistakes. Please double-check responses."` */
  disclaimer?: React.ReactNode;
  /** Disables the composer and the suggestions. Default false. */
  isDisabled?: boolean;
  /** Focus the composer when the panel mounts, and return focus to the opener when it unmounts. Default true. */
  shouldManageFocus?: boolean;
  /** Docked width in px. Default 380. */
  width?: number;
  /** Floating card width × height in px. Default 400 × 600. */
  floatingSize?: { width: number; height: number };
  /** Where the floating card sits, as fixed viewport offsets. Default `{ right: 24, bottom: 24 }`. */
  floatingPosition?: { top?: number; right?: number; bottom?: number; left?: number };
  className?: string;
}

function TypingDots() {
  return (
    <div className="flex items-center gap-2" role="status" aria-label="Thinking">
      <AiStar size={14} className="shrink-0" />
      <span className="flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="ds-agent-typing-dot size-1.5 rounded-full bg-[var(--text-secondary)]"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </span>
    </div>
  );
}

/**
 * An agent's chat, docked as a column or floating as a card: a header (name, history, dock / float, close),
 * the greeting with suggested prompts until the conversation starts, the transcript, a composer that sends
 * on Enter, and the AI disclaimer. Every part is driven by props; it holds only the draft.
 */
export function AgentChatPanel({
  agentName,
  mode = "docked",
  onModeChange,
  onClose,
  onHistory,
  mascotSrc,
  userName,
  contextLine,
  suggestions = [],
  onSuggestionSelect,
  messages = [],
  isThinking = false,
  error,
  onSend,
  onAttach,
  placeholder = "Ask any question...",
  disclaimer,
  isDisabled = false,
  shouldManageFocus = true,
  width = 380,
  floatingSize = { width: 400, height: 600 },
  floatingPosition = { right: 24, bottom: 24 },
  className,
}: AgentChatPanelProps) {
  const floating = mode === "floating";
  const [draft, setDraft] = React.useState("");
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const logRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  const started = messages.length > 0 || isThinking;
  const canSend = !isDisabled && draft.trim().length > 0;

  React.useEffect(() => {
    if (!shouldManageFocus) return;
    const opener = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => {
      if (opener && document.contains(opener)) opener.focus();
    };
    // Mount and unmount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, isThinking]);

  const send = () => {
    if (!canSend) return;
    onSend(draft.trim());
    setDraft("");
    if (inputRef.current) inputRef.current.style.height = "auto";
  };

  const toggleLabel = floating ? "Dock the chat" : "Float the chat";

  return (
    <section
      role={floating ? "dialog" : "complementary"}
      aria-modal={floating ? false : undefined}
      aria-labelledby={titleId}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !e.defaultPrevented) {
          e.stopPropagation();
          onClose();
        }
      }}
      className={cn(
        "ds-agent-chat-panel flex flex-col text-[var(--text-primary)]",
        floating
          ? "ds-agent-chat-panel--floating fixed z-50 rounded-[20px] border border-[var(--border-default)] shadow-[var(--shadow-modal)]"
          : "ds-agent-chat-panel--docked relative h-full shrink-0 border-l border-[var(--border-default)] bg-[var(--surface-base)]",
        className,
      )}
      style={
        floating
          ? { ...floatingPosition, width: floatingSize.width, height: floatingSize.height, maxHeight: "calc(100vh - 48px)" }
          : { width }
      }
      data-mode={mode}
    >
      {floating && (
        <AgentMascot src={mascotSrc} size={56} className="pointer-events-none absolute -top-7 left-4 z-10" />
      )}

      {/* Header */}
      <header className={cn("flex w-full shrink-0 items-center justify-between gap-2 px-4", floating ? "h-[56px] pt-3" : "h-[52px]")}>
        <span className={cn("flex min-w-0 items-center gap-2", floating && "pl-[60px]")}>
          {!floating && <AgentMascot src={mascotSrc} size={24} />}
          <h2 id={titleId} className="truncate text-[14px] font-medium leading-[1.5]">
            {agentName}
          </h2>
        </span>
        <span className="flex shrink-0 items-center gap-1">
          {onHistory && (
            <Button variant="ghost" size="icon" onClick={onHistory} aria-label="Chat history" title="Chat history" className="size-7 rounded-[10px]">
              <ClockCounterClockwise size={15} />
            </Button>
          )}
          {onModeChange && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onModeChange(floating ? "docked" : "floating")}
              aria-label={toggleLabel}
              title={toggleLabel}
              className="size-7 rounded-[10px]"
            >
              {floating ? <SidebarSimple size={15} style={{ transform: "scaleX(-1)" }} /> : <PictureInPicture size={15} />}
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close chat" title="Close chat" className="size-7 rounded-[10px]">
            <X size={15} />
          </Button>
        </span>
      </header>

      {/* Body */}
      <div className="flex min-h-0 flex-1 px-2 pb-2">
        <div className="flex min-w-0 flex-1 flex-col justify-end gap-3 overflow-hidden rounded-[16px] bg-[var(--surface-base)]">
          {started ? (
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label={`Conversation with ${agentName}`}
              className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-3 pt-3"
            >
              {messages.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} className="mb-3 flex justify-end">
                    <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-[12px] bg-[var(--surface-sunken)] px-3 py-2 text-[14px] leading-[1.5]">
                      {m.content}
                    </div>
                  </div>
                ) : (
                  <div key={m.id} className="flex flex-col gap-1">
                    <span className="flex items-center gap-1 text-[12px] font-medium text-[var(--text-secondary)]">
                      <AiStar size={12} />
                      {agentName}
                    </span>
                    <div className="break-words text-[14px] leading-[1.5]">{m.content}</div>
                  </div>
                ),
              )}
              {isThinking && <TypingDots />}
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-end gap-4 overflow-y-auto px-3 pt-6">
              <div className="flex w-full flex-col items-center gap-3">
                <AgentMascot src={mascotSrc} size={floating ? 88 : 112} />
                <div className="flex w-full flex-col items-center gap-1 text-center">
                  <p className="text-[15px] font-medium leading-[1.5]">
                    {userName ? `Hi, ${userName}. I’m here to help.` : "Hi. I’m here to help."}
                  </p>
                  {contextLine && <p className="text-[13.5px] leading-[1.45] text-[var(--text-secondary)]">{contextLine}</p>}
                </div>
              </div>
              {suggestions.length > 0 && (
                <div className="flex w-full flex-col gap-2">
                  {suggestions.map((s) => {
                    const SuggestionIcon = s.icon;
                    return (
                      <Button
                        key={s.label}
                        variant="outline"
                        fullWidth
                        disabled={isDisabled}
                        onClick={() => onSuggestionSelect?.(s.label)}
                        title={s.label}
                        className="h-[38px] justify-start rounded-[12px] pl-4 pr-[18px] text-[13px] font-normal"
                        iconLeft={SuggestionIcon ? <SuggestionIcon size={14} /> : undefined}
                      >
                        <span className="truncate">{s.label}</span>
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Composer */}
          <div className="flex w-full shrink-0 flex-col gap-2.5 px-3 py-2">
            {error && (
              <p role="alert" className="rounded-[8px] bg-[var(--surface-danger-alt)] px-3 py-2 text-[13px] leading-[1.45] text-[var(--text-danger-vivid)]">
                {error}
              </p>
            )}
            <div
              className={cn(
                "ds-agent-composer flex w-full flex-col items-stretch gap-2 rounded-[12px] border border-[var(--border-default)] bg-[var(--surface-base)] pb-[13px] pl-[17px] pr-[15px] pt-[13px]",
                isDisabled && "opacity-60",
              )}
            >
              <textarea
                ref={inputRef}
                rows={2}
                value={draft}
                disabled={isDisabled}
                onChange={(e) => {
                  setDraft(e.target.value);
                  const el = e.currentTarget;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(120, el.scrollHeight)}px`;
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={placeholder}
                aria-label={`Ask ${agentName} a question`}
                className="max-h-[120px] min-h-[44px] w-full resize-none overflow-y-auto border-0 bg-transparent p-0 text-[14px] leading-[20px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-secondary)] disabled:cursor-not-allowed"
              />
              <div className="flex w-full items-center gap-1">
                {onAttach && (
                  <Button variant="ghost" size="icon" aria-label="Attach a file" title="Attach a file" onClick={onAttach} disabled={isDisabled} className="size-6 rounded-[8px]">
                    <Paperclip size={15} />
                  </Button>
                )}
                <span className="ml-auto" />
                <Button variant="primary" size="icon" aria-label="Send" title="Send" onClick={send} disabled={!canSend} className="size-6 rounded-[8px]">
                  <ArrowUp size={16} weight="bold" />
                </Button>
              </div>
            </div>
            <p className="w-full text-center text-[12px] leading-[1.5] text-[var(--text-secondary)]">
              {disclaimer ?? `${agentName} is AI and can make mistakes. Please double-check responses.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
