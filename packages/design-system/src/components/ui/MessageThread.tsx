"use client";

/* MessageThread: the trail behind a record, written and spoken. Emails in and out, calls (with outcome, length and an
   optional folded transcript) and notes, newest first, each with what it is cited as. DS port of the supply-chain
   EmailThread (src/components/chat/EmailThread.tsx).

   Opt-in on top of the plain list:
   - `groupBySubject`: one group per subject ("Re:" and "Fwd:" ignored, or an explicit `topic`), newest group first.
   - `kind: "note"` entries: a person's note in the same trail.
   - `compose`: a reply box and an add-note box at the top of the thread (a reply goes at the top of the chain, not at
     the end of a scroll), on DS Textarea and Button. A box only shows when its handler is passed.

   AgentEmailThread is this component with `tone="agent"`: the agent's own entries carry the AI tint. With no opt-in
   props the output is the same list AgentEmailThread drew before. */

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowBendUpLeft, ArrowDownLeft, ArrowUpRight, CaretDown, NotePencil, PaperPlaneTilt, Phone } from "@phosphor-icons/react";
import { Button } from "../Button";
import { Textarea } from "../Textarea";
import { Skeleton, SkeletonGroup } from "../Skeleton";
import { AgentStatusChip, T, TYPE } from "./agent/responses/shared";

export type MessageThreadEntryKind = "email" | "call" | "note";

export interface MessageThreadEntry {
  id: string;
  kind: MessageThreadEntryKind;
  /** Email and call: sent by our side (true) or received (false). */
  outbound?: boolean;
  from: string;
  to?: string;
  when: string;
  /** Email and call subject. A note may carry one to join that subject's group. */
  subject?: string;
  body: string;
  /** Groups by this instead of the subject, when one conversation runs under different subjects. */
  topic?: string;
  /** What a decision cites this entry as ("Lead time · +10 days"). */
  citedAs?: string;
  /** Calls: "Answered", "No answer · voicemail left". */
  outcome?: string;
  durationMin?: number;
  automated?: boolean;
  /** Calls: the transcript, folded under the entry. */
  turns?: { speaker: string; text: string }[];
}

export type MessageThreadComposeMode = "none" | "reply" | "note";

export interface MessageThreadCompose {
  /** Which box is open. Leave unset and the thread opens and closes its boxes itself. */
  mode?: MessageThreadComposeMode;
  onModeChange?: (mode: MessageThreadComposeMode) => void;
  /** The reply box heading reads "Reply to {replyTo}". */
  replyTo?: string;
  /** Text the reply box opens with, e.g. a drafted reply. */
  draft?: string;
  /** Sends the reply. Omit and there is no reply box. */
  onSend?: (text: string) => void;
  /** Saves a note. Omit and there is no note box. */
  onAddNote?: (text: string) => void;
  /**
   * The send or save is in flight: the button is busy and the text is locked. Without `mode`, the box stays open
   * while this is true or `error` is set, and closes after a send that leaves neither.
   */
  isSending?: boolean;
  /** A message under the open box, tied to the field, e.g. "Couldn't send. Try again." Clear it when you send again. */
  error?: string;
  /** Turns the reply and note controls off. */
  isDisabled?: boolean;
}

export interface MessageThreadProps {
  entries: MessageThreadEntry[];
  /** Entries are given oldest first (as written); shown newest first. */
  newestFirst?: boolean;
  /** One group per subject (or `topic`), newest group first. */
  groupBySubject?: boolean;
  /** `agent`: outbound mail and calls are the agent's, marked in the AI tint. Default `neutral`. */
  tone?: "neutral" | "agent";
  /** Reply and note boxes at the top. Omit for a read-only thread. */
  compose?: MessageThreadCompose;
  /** Placeholder entries while the thread loads. */
  isLoading?: boolean;
  /** Shown when there are no entries. Omit to show nothing. */
  emptyText?: string;
  /** Names the list for screen readers. */
  label?: string;
}

const subjectKey = (s: string) => s.replace(/^\s*((re|fwd?|aw|sv)\s*:\s*)+/i, "").trim();

function groupLabel(e: MessageThreadEntry) {
  if (e.topic) return e.topic;
  if (e.subject) return subjectKey(e.subject) || e.subject;
  return e.kind === "note" ? "Notes" : "No subject";
}

function Entry({ e, tone, showSubject }: { e: MessageThreadEntry; tone: "neutral" | "agent"; showSubject: boolean }) {
  const [open, setOpen] = useState(false);
  const isNote = e.kind === "note";
  const Dir = e.outbound ? ArrowUpRight : ArrowDownLeft;
  const ownMark = tone === "agent" ? T.aiMark : T.textSecondary;
  return (
    <li
      className="flex flex-col gap-1.5 rounded-[10px] px-3 py-2.5"
      style={{ background: isNote ? T.sunken : T.surface, border: `1px solid ${T.borderSubtle}` }}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          {isNote ? (
            <NotePencil size={13} weight="bold" className="shrink-0" style={{ color: T.textSecondary }} role="img" aria-label="Note" />
          ) : e.kind === "call" ? (
            <Phone size={13} weight="fill" className="shrink-0" style={{ color: ownMark }} role="img" aria-label="Call" />
          ) : (
            <Dir size={13} weight="bold" className="shrink-0" style={{ color: e.outbound ? ownMark : T.infoMark }} role="img" aria-label={e.outbound ? "Sent" : "Received"} />
          )}
          <span className="truncate" style={{ ...TYPE.label, fontWeight: 600, color: T.text }}>{e.from}</span>
        </span>
        <span className="shrink-0" style={{ ...TYPE.label, color: T.textSecondary }}>{e.when}</span>
      </span>
      {showSubject && e.subject && <span style={{ ...TYPE.small, fontWeight: 500, color: T.text }}>{e.subject}</span>}
      <p className="m-0" style={{ ...TYPE.small, color: isNote ? T.text : T.textSecondary }}>{e.body}</p>
      {(e.citedAs || e.outcome) && (
        <span className="flex flex-wrap items-center gap-1.5">
          {e.outcome && <AgentStatusChip tone={/no answer|failed/i.test(e.outcome) ? "warning" : "neutral"}>{e.outcome}{e.durationMin ? ` · ${e.durationMin} min` : ""}</AgentStatusChip>}
          {e.citedAs && <AgentStatusChip tone="ai">{e.citedAs}</AgentStatusChip>}
        </span>
      )}
      {e.turns && e.turns.length > 0 && (
        <>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-1 self-start" style={{ ...TYPE.label, color: T.textSecondary }}>
            {open ? "Hide transcript" : `Read transcript · ${e.turns.length} turns`}
            <CaretDown size={11} weight="bold" style={{ transform: open ? "rotate(180deg)" : undefined }} />
          </button>
          {open && (
            <div className="flex flex-col gap-1">
              {e.turns.map((t, i) => (
                <p key={i} className="m-0" style={{ ...TYPE.small, color: T.textSecondary }}>
                  <span style={{ fontWeight: 500, color: T.text }}>{t.speaker}</span> {t.text}
                </p>
              ))}
            </div>
          )}
        </>
      )}
    </li>
  );
}

const launcherClass =
  "flex min-w-[140px] flex-1 items-center gap-2 rounded-[12px] bg-[var(--card)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

function ComposeBox({
  heading,
  initial,
  submitLabel,
  busyLabel,
  isReply,
  isSending,
  error,
  isDisabled,
  autoFocus,
  onCancel,
  onSubmit,
}: {
  heading: string;
  initial: string;
  submitLabel: string;
  busyLabel: string;
  isReply: boolean;
  isSending?: boolean;
  error?: string;
  isDisabled?: boolean;
  /** Focus the field on open. Off when the thread first renders with the box already open. */
  autoFocus: boolean;
  onCancel: () => void;
  onSubmit: (text: string) => void;
}) {
  const [text, setText] = useState(initial);
  const headingId = useId();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (autoFocus) fieldRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const canSubmit = text.trim().length > 0 && !isSending && !isDisabled;
  const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    if (ev.key === "Escape" && !isSending) {
      ev.stopPropagation();
      onCancel();
    }
  };
  return (
    <div className="flex flex-col gap-3 rounded-[12px] p-3" style={{ background: "var(--surface-sunken)" }} onKeyDown={onKeyDown}>
      <span id={headingId} style={{ ...TYPE.bodyMedium, color: T.text }}>{heading}</span>
      <Textarea
        ref={fieldRef}
        value={text}
        onChange={(ev) => setText(ev.target.value)}
        rows={isReply ? 6 : 4}
        aria-labelledby={headingId}
        readOnly={isSending}
        disabled={isDisabled}
        error={error}
      />
      <div className="flex items-center justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onCancel} disabled={isSending}>
          Cancel
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={!canSubmit}
          aria-busy={isSending || undefined}
          iconLeft={isReply ? <PaperPlaneTilt size={14} weight="bold" /> : <NotePencil size={14} weight="bold" />}
          onClick={() => canSubmit && onSubmit(text.trim())}
        >
          {isSending ? busyLabel : submitLabel}
        </Button>
      </div>
    </div>
  );
}

function Composer({ compose }: { compose: MessageThreadCompose }) {
  const [ownMode, setOwnMode] = useState<MessageThreadComposeMode>("none");
  const isControlled = compose.mode !== undefined;
  const mode = compose.mode ?? ownMode;
  const replyRef = useRef<HTMLButtonElement>(null);
  const noteRef = useRef<HTMLButtonElement>(null);
  const openedFrom = useRef<MessageThreadComposeMode>("none");
  /* A box open on first render (mode set by the host) does not pull focus; one opened later does. */
  const hasMounted = useRef(false);
  useEffect(() => {
    hasMounted.current = true;
  }, []);
  /* Uncontrolled: after a submit, wait until the host is not sending; close unless it reports an error. */
  const [awaiting, setAwaiting] = useState(false);

  const setMode = (next: MessageThreadComposeMode) => {
    if (next !== "none") openedFrom.current = next;
    if (!isControlled) setOwnMode(next);
    compose.onModeChange?.(next);
  };

  useEffect(() => {
    if (!awaiting || compose.isSending) return;
    setAwaiting(false);
    if (!compose.error) setMode("none");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [awaiting, compose.isSending, compose.error]);

  /* Closing a box sends focus back to the button that opened it. */
  useEffect(() => {
    if (mode !== "none" || openedFrom.current === "none") return;
    (openedFrom.current === "reply" ? replyRef : noteRef).current?.focus();
    openedFrom.current = "none";
  }, [mode]);

  const canReply = Boolean(compose.onSend);
  const canNote = Boolean(compose.onAddNote);
  if (!canReply && !canNote) return null;

  if (mode === "reply" && compose.onSend) {
    const send = compose.onSend;
    return (
      <ComposeBox
        heading={compose.replyTo ? `Reply to ${compose.replyTo}` : "Reply"}
        initial={compose.draft ?? ""}
        submitLabel="Send"
        busyLabel="Sending…"
        isReply
        isSending={compose.isSending}
        error={compose.error}
        isDisabled={compose.isDisabled}
        autoFocus={hasMounted.current}
        onCancel={() => setMode("none")}
        onSubmit={(text) => {
          send(text);
          if (!isControlled) setAwaiting(true);
        }}
      />
    );
  }

  if (mode === "note" && compose.onAddNote) {
    const save = compose.onAddNote;
    return (
      <ComposeBox
        heading="Add a note"
        initial=""
        submitLabel="Save note"
        busyLabel="Saving…"
        isReply={false}
        isSending={compose.isSending}
        error={compose.error}
        isDisabled={compose.isDisabled}
        autoFocus={hasMounted.current}
        onCancel={() => setMode("none")}
        onSubmit={(text) => {
          save(text);
          if (!isControlled) setAwaiting(true);
        }}
      />
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {canReply && (
        <button
          ref={replyRef}
          type="button"
          onClick={() => setMode("reply")}
          disabled={compose.isDisabled}
          className={launcherClass}
          style={{ border: `1px dashed ${T.border}` }}
        >
          <ArrowBendUpLeft size={14} weight="bold" style={{ color: T.textSecondary }} aria-hidden="true" />
          <span style={{ ...TYPE.bodyMedium, color: T.text }}>{compose.replyTo ? `Reply to ${compose.replyTo}` : "Reply"}</span>
        </button>
      )}
      {canNote && (
        <button
          ref={noteRef}
          type="button"
          onClick={() => setMode("note")}
          disabled={compose.isDisabled}
          className={launcherClass}
          style={{ border: `1px dashed ${T.border}` }}
        >
          <NotePencil size={14} weight="bold" style={{ color: T.textSecondary }} aria-hidden="true" />
          <span style={{ ...TYPE.bodyMedium, color: T.text }}>Add a note</span>
        </button>
      )}
    </div>
  );
}

const listClass = "m-0 flex w-full list-none flex-col gap-2 p-0";

export function MessageThread({
  entries,
  newestFirst = true,
  groupBySubject = false,
  tone = "neutral",
  compose,
  isLoading = false,
  emptyText,
  label = "Thread",
}: MessageThreadProps) {
  const groupId = useId();
  const list = newestFirst ? [...entries].reverse() : entries;
  const plain = !compose && !groupBySubject && !isLoading && !(list.length === 0 && emptyText);

  /* The list exactly as AgentEmailThread drew it: one <ol>, nothing around it. */
  const flatList = (
    <ol className={listClass} aria-label={label}>
      {list.map((e) => (
        <Entry key={e.id} e={e} tone={tone} showSubject />
      ))}
    </ol>
  );
  if (plain) return flatList;

  let body;
  if (isLoading) {
    body = (
      <SkeletonGroup label="Loading messages" className="flex flex-col gap-2">
        <Skeleton variant="rounded" height={76} className="rounded-[10px]" count={3} />
      </SkeletonGroup>
    );
  } else if (list.length === 0) {
    body = emptyText ? <p className="m-0" style={{ ...TYPE.small, color: T.textSecondary }}>{emptyText}</p> : null;
  } else if (groupBySubject) {
    const groups = new Map<string, { title: string; rows: MessageThreadEntry[] }>();
    for (const e of list) {
      const title = groupLabel(e);
      const key = title.toLowerCase();
      const g = groups.get(key);
      if (g) g.rows.push(e);
      else groups.set(key, { title, rows: [e] });
    }
    body = (
      <div className="flex w-full flex-col gap-4" role="group" aria-label={label}>
        {[...groups.values()].map((g, gi) => {
          const headingId = `${groupId}-subject-${gi}`;
          return (
            <div key={headingId} role="group" aria-labelledby={headingId} className="flex flex-col gap-2">
              <span className="flex items-baseline gap-1.5">
                <span id={headingId} className="min-w-0" style={{ ...TYPE.small, fontWeight: 600, color: T.text }}>{g.title}</span>
                <span className="shrink-0" aria-hidden="true" style={{ ...TYPE.label, color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{g.rows.length}</span>
              </span>
              <ol className={listClass}>
                {g.rows.map((e) => (
                  <Entry key={e.id} e={e} tone={tone} showSubject={false} />
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    );
  } else {
    body = flatList;
  }

  return (
    <div className="flex w-full flex-col gap-2">
      {compose && !isLoading && <Composer compose={compose} />}
      {body}
    </div>
  );
}
