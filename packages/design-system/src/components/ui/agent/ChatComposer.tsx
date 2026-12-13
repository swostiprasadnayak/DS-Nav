"use client";

/* The chat's suggested-prompt chip and its composer, shared by AgentChatPanel and AgentAskCard so the card is the same
   chat, not a second one. Lifted out of AgentChatPanel.tsx unchanged (markup, classes, the .chat-composer box); the
   panel still owns the draft and the attached files and passes them in. Not exported from the package. */

import { useRef, type RefObject } from "react";
import { ArrowUp, Paperclip, X, type Icon } from "@phosphor-icons/react";
import { Button } from "../../Button";

/** DS outline Button resized to the design's 38px / 12px-radius chip with a
 *  left-aligned label. The DS merges className through twMerge, so these win
 *  over the variant's own height, radius and padding. */
/* Only the two fields it draws. It took a whole `ChatPrompt`, which meant a
   caller with a label and a glyph — the watchlist reasons — had to invent a
   `kind` the chip never reads. */
export function SuggestionChip({
  icon: ChipIcon,
  label,
  onSelect,
  isDisabled,
}: { icon?: Icon; label: string; onSelect: () => void; isDisabled?: boolean }) {
  return (
    <Button
      variant="outline"
      fullWidth
      onClick={onSelect}
      disabled={isDisabled}
      className="h-[38px] justify-start rounded-[12px] pl-4 pr-[18px] text-[13px] font-normal"
      iconLeft={ChipIcon ? <ChipIcon size={14} /> : undefined}
    >
      <span className="truncate">{label}</span>
    </Button>
  );
}

export interface ChatComposerProps {
  /** The agent's name, for the field's label ("Ask Iris a question"). */
  agentName: string;
  /** The text in the field (controlled). */
  draft: string;
  onDraftChange: (text: string) => void;
  /** Enter or the send button. */
  onSend: () => void;
  /** The textarea, for the owner to focus it or reset its height after a send. */
  inputRef?: RefObject<HTMLTextAreaElement | null>;
  /** Files attached to the next question, by name (controlled). */
  attached?: string[];
  onAttachedChange?: (names: string[]) => void;
  /** Called with the names of newly picked files. */
  onFilesAdded?: (names: string[]) => void;
  /** Show the attach button. Default true (the panel always shows it). */
  canAttach?: boolean;
  /** Turns the field and its buttons off. Default false. */
  isDisabled?: boolean;
  /** Default "Ask any question...". */
  placeholder?: string;
}

/** The composer box: attached files, a field that grows to five lines (Enter sends, Shift+Enter breaks the line),
 *  attach and send. */
export function ChatComposer({
  agentName,
  draft,
  onDraftChange,
  onSend,
  inputRef,
  attached = [],
  onAttachedChange,
  onFilesAdded,
  canAttach = true,
  isDisabled = false,
  placeholder = "Ask any question...",
}: ChatComposerProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  return (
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
                onClick={() => onAttachedChange?.(attached.filter((n) => n !== name))}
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
        ref={inputRef}
        rows={2}
        value={draft}
        disabled={isDisabled}
        onChange={(e) => {
          onDraftChange(e.target.value);
          const el = e.currentTarget;
          el.style.height = "auto";
          el.style.height = `${Math.min(120, el.scrollHeight)}px`;
        }}
        onKeyDown={(e) => {
          /* Enter sends, shift-enter breaks the line — the textarea
             would otherwise swallow Enter as a newline. */
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        placeholder={placeholder}
        aria-label={`Ask ${agentName} a question`}
        className="w-full resize-none border-0 bg-transparent p-0 text-[14px] outline-none placeholder:text-[var(--text-muted)] disabled:cursor-not-allowed"
        style={{ lineHeight: "20px", minHeight: 44, maxHeight: 120, overflowY: "auto" }}
      />
      <div className="flex w-full items-center gap-1">
        {canAttach && (
          <>
            <input
              ref={fileInput}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => {
                const names = Array.from(e.target.files ?? []).map((f) => f.name);
                if (names.length) {
                  onAttachedChange?.([...new Set([...attached, ...names])]);
                  onFilesAdded?.(names);
                }
                e.target.value = "";
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label="Attach a file"
              title="Attach a file"
              disabled={isDisabled}
              onClick={() => fileInput.current?.click()}
              className="size-6 rounded-[8px]"
            >
              <Paperclip size={15} />
            </Button>
          </>
        )}
        {/* No pin beside attach (Ashish, 28 Nov: "the pin button is not needed"). */}
        <span className="ml-auto" />
        <Button
          variant="primary"
          size="icon"
          aria-label="Send"
          onClick={() => onSend()}
          disabled={isDisabled || draft.trim().length === 0}
          className="size-6 rounded-[8px]"
          style={{ background: "var(--btn-primary-bg)" }}
        >
          <ArrowUp size={16} weight="bold" color="#FFFFFF" />
        </Button>
      </div>
    </div>
  );
}
