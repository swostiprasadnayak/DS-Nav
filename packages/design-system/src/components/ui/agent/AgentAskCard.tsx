"use client";

/* Ask the agent about one record, in the page: suggested prompts, a question box, the answer and its verification line.

   Copied from the agent portal's ContextualAskPanel (src/components/shared/ContextualAskPanel.tsx) and Allison's
   AskMercerPanel (frontend/src/components/mercer/AskMercerPanel.tsx), rebuilt on the chat's own parts, so it is the same
   chat in a card rather than a second one: the panel's suggestion chips and composer (ChatComposer.tsx), the transcript
   bubbles and typing dots (AgentMessageBubble), the source chips (AgentCitationChips) and the agent's mark (AgentMark).
   What changed for a library: the conversation is the caller's (`question`, `answer`, `isThinking`, `onAsk`), as in
   AgentChatPanel; the portal's canned prompt matching, its greeting and its full-height sticky frame are dropped; the
   evidence card becomes one verification line (verified or not, and the sources). */

import { useRef, useState, type ReactNode } from "react";
import { ArrowClockwise, ArrowUUpLeft, SealCheck, WarningCircle } from "@phosphor-icons/react";
import { Button } from "../../Button";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "../../Card";
import { AgentMark } from "./AgentMark";
import { ChatComposer, SuggestionChip } from "./ChatComposer";
import type { ChatPrompt } from "./AgentChatPanel";
import type { AgentKey } from "./agents";
import { AgentMessageBubble } from "./responses/AgentMessageBubble";
import { AgentCitationChips, type AgentCitation } from "./responses/AgentCitationChips";

/** How far the answer can be trusted: checked against the record or not, and where it was read from. */
export interface AgentAskVerification {
  /** The answer was checked against the record's data. */
  isVerified: boolean;
  /** The line's words. Default "Verified" or "Not verified". */
  label?: string;
  /** Where it was read from: chips, each with its source on hover. */
  sources?: AgentCitation[];
}

export interface AgentAskCardProps {
  /** The agent's name ("Ask {agentName}", and over its answer). */
  agentName: string;
  /** Whose mark sits in the header: that agent's logo (under `logoBase`). Without it, or `logoSrc`, the AI orb. */
  agent?: AgentKey;
  /** A logo URL for the header mark. Wins over `agent`. */
  logoSrc?: string;
  /** Where the app serves `brand/agents/*.png`. Default "/". */
  logoBase?: string;
  /** The card's title. Default "Ask {agentName}". */
  title?: ReactNode;
  /** One short line above the prompts, on what the agent is looking at. */
  contextLine?: ReactNode;
  /** Suggested prompts, shown until something is asked. */
  suggestions?: (string | ChatPrompt)[];
  /** Called with a prompt's label. Default: asks it (`onAsk`). */
  onSuggestionSelect?: (label: string) => void;
  /** Called with the question when the person sends or picks a prompt. */
  onAsk: (question: string) => void;
  /** The question being answered. */
  question?: string | null;
  /** The agent's answer: text, or rich content (markdown, chips, cards). */
  answer?: ReactNode;
  /** The agent is answering: the typing dots. */
  isThinking?: boolean;
  /** The answer failed: says so, with "Try again" when `onRetry` is set. */
  error?: ReactNode;
  onRetry?: () => void;
  /** The verification line under the answer. */
  verification?: AgentAskVerification;
  /** Buttons under the answer ("Open the record"). */
  actions?: ReactNode;
  /** Called by "New question" (shown once something is asked): the caller clears the question and answer. */
  onReset?: () => void;
  /** Called with the names of attached files. Set, the composer shows the attach button. */
  onAttach?: (names: string[]) => void;
  /** Turns the prompts and the question box off. Default false. */
  isDisabled?: boolean;
  /** Default "Ask any question...". */
  placeholder?: string;
  className?: string;
}

/** Verified or not, and the sources. Green tick for verified; grey for not, in words as well as colour. */
function VerificationLine({ verification }: { verification: AgentAskVerification }) {
  const { isVerified, label, sources = [] } = verification;
  const Glyph = isVerified ? SealCheck : WarningCircle;
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className="inline-flex items-center gap-1" style={{ fontSize: 12, lineHeight: "18px", color: "var(--muted-foreground)" }}>
        <Glyph size={14} weight="fill" aria-hidden="true" style={{ color: isVerified ? "var(--success)" : "var(--muted-foreground)", flexShrink: 0 }} />
        {label ?? (isVerified ? "Verified" : "Not verified")}
      </span>
      {sources.length > 0 && <AgentCitationChips citations={sources} />}
    </div>
  );
}

/** Ask the agent about one record: suggested prompts, a question box, the answer and its verification line. */
export function AgentAskCard({
  agentName,
  agent,
  logoSrc,
  logoBase,
  title,
  contextLine,
  suggestions = [],
  onSuggestionSelect,
  onAsk,
  question,
  answer,
  isThinking = false,
  error,
  onRetry,
  verification,
  actions,
  onReset,
  onAttach,
  isDisabled = false,
  placeholder,
  className = "",
}: AgentAskCardProps) {
  const [draft, setDraft] = useState("");
  const [attached, setAttached] = useState<string[]>([]);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || isDisabled) return;
    onAsk(q);
  };
  const send = () => {
    if (!draft.trim()) return;
    ask(draft);
    setDraft("");
    if (attached.length) setAttached([]);
    if (inputRef.current) inputRef.current.style.height = "auto";
  };
  /* A picked prompt, "New question" and "Try again" leave the card as they are used, so focus goes to the question box. */
  const pick = (label: string) => {
    if (onSuggestionSelect) onSuggestionSelect(label);
    else ask(label);
    inputRef.current?.focus();
  };

  const asked = Boolean(question) || answer != null || Boolean(error);
  const prompts = suggestions.map((s) => (typeof s === "string" ? { label: s } : s));
  const showIdle = !asked && !isThinking;
  const hasBody = asked || isThinking || (showIdle && (contextLine != null || prompts.length > 0));

  return (
    <Card
      padding="compact"
      role="region"
      aria-label={`Ask ${agentName}`}
      className={`min-h-0 gap-0 overflow-hidden py-0 ${className}`.trim()}
    >
      <CardHeader className="items-center border-b py-3" style={{ borderColor: "var(--border)" }}>
        <span className="flex min-w-0 items-center gap-2">
          <AgentMark agent={agent} logoSrc={logoSrc} logoBase={logoBase} size="sm" />
          <CardTitle size="sm" className="min-w-0 truncate">
            {title ?? `Ask ${agentName}`}
          </CardTitle>
        </span>
        {asked && onReset && (
          <CardAction>
            <Button
              size="sm"
              variant="ghost"
              disabled={isDisabled}
              iconLeft={<ArrowUUpLeft size={14} />}
              onClick={() => {
                onReset();
                inputRef.current?.focus();
              }}
            >
              New question
            </Button>
          </CardAction>
        )}
      </CardHeader>

      {hasBody && (
        <CardContent className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto py-4">
          {showIdle ? (
            <>
              {contextLine != null && (
                <p className="m-0" style={{ fontSize: 13, lineHeight: "20px", color: "var(--muted-foreground)" }}>
                  {contextLine}
                </p>
              )}
              {prompts.length > 0 && (
                <div className="flex w-full flex-col gap-2" role="group" aria-label="Suggested questions">
                  {prompts.map((p) => (
                    <SuggestionChip key={p.label} icon={"icon" in p ? p.icon : undefined} label={p.label} isDisabled={isDisabled} onSelect={() => pick(p.label)} />
                  ))}
                </div>
              )}
            </>
          ) : (
            /* Read out as it arrives. */
            <div className="flex flex-col gap-3" aria-live="polite">
              {question && <AgentMessageBubble role="user" text={question} />}
              {isThinking ? (
                <AgentMessageBubble role="agent" agentName={agentName} streaming />
              ) : error != null ? (
                <div role="alert" className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-start gap-1.5" style={{ fontSize: 14, lineHeight: "22px", color: "color-mix(in oklab, var(--destructive) 72%, var(--foreground))" }}>
                    <WarningCircle size={16} weight="fill" aria-hidden="true" className="mt-[3px] shrink-0" />
                    {error}
                  </span>
                  {onRetry && (
                    <Button
                      size="sm"
                      variant="outline"
                      iconLeft={<ArrowClockwise size={14} />}
                      disabled={isDisabled}
                      onClick={() => {
                        onRetry();
                        inputRef.current?.focus();
                      }}
                    >
                      Try again
                    </Button>
                  )}
                </div>
              ) : answer != null ? (
                <>
                  {typeof answer === "string" ? (
                    <AgentMessageBubble role="agent" agentName={agentName} text={answer} />
                  ) : (
                    <AgentMessageBubble role="agent" agentName={agentName}>
                      {answer}
                    </AgentMessageBubble>
                  )}
                  {verification && <VerificationLine verification={verification} />}
                  {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
                </>
              ) : null}
            </div>
          )}
        </CardContent>
      )}

      <CardFooter className={`py-3 ${hasBody ? "border-t" : ""}`.trim()} style={{ borderColor: "var(--border)" }}>
        <ChatComposer
          agentName={agentName}
          draft={draft}
          onDraftChange={setDraft}
          onSend={send}
          inputRef={inputRef}
          attached={attached}
          onAttachedChange={setAttached}
          onFilesAdded={onAttach}
          canAttach={Boolean(onAttach)}
          isDisabled={isDisabled}
          placeholder={placeholder}
        />
      </CardFooter>
    </Card>
  );
}
