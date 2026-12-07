"use client";

/* DS port of the supply-chain EmailThread (src/components/chat/EmailThread.tsx, data from action-center.ts threadFor):
   the trail behind a decision — emails in and out, and the calls the agent placed — newest first, each with what it is
   cited as. A call entry carries its outcome, duration and (optionally) its transcript, folded. The portal's reply
   composer and manual call log (Select / Input / Textarea bound to its row store) are not ported; pass a drafted reply
   to AgentMessageCard variant="draft" instead. */

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CaretDown, Phone } from "@phosphor-icons/react";
import { AgentStatusChip, T, TYPE } from "./shared";
import type { AgentCallTurn } from "./AgentCallCard";

export interface AgentThreadEntry {
  id: string;
  kind: "email" | "call";
  outbound: boolean;
  from: string;
  to: string;
  when: string;
  subject: string;
  body: string;
  /** What the decision cites this entry as ("Lead time · +10 days for three months"). */
  citedAs?: string;
  /** Calls: "Answered", "No answer · voicemail left". */
  outcome?: string;
  durationMin?: number;
  automated?: boolean;
  turns?: AgentCallTurn[];
}

export interface AgentEmailThreadProps {
  entries: AgentThreadEntry[];
  /** Entries are given oldest first (as written); shown newest first. */
  newestFirst?: boolean;
}

function Entry({ e }: { e: AgentThreadEntry }) {
  const [open, setOpen] = useState(false);
  const Dir = e.outbound ? ArrowUpRight : ArrowDownLeft;
  return (
    <li className="flex flex-col gap-1.5 rounded-[10px] px-3 py-2.5" style={{ background: T.surface, border: `1px solid ${T.borderSubtle}` }}>
      <span className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          {e.kind === "call" ? (
            <Phone size={13} weight="fill" className="shrink-0" style={{ color: T.aiMark }} aria-label="Call" />
          ) : (
            <Dir size={13} weight="bold" className="shrink-0" style={{ color: e.outbound ? T.aiMark : T.infoMark }} aria-label={e.outbound ? "Sent" : "Received"} />
          )}
          <span className="truncate" style={{ ...TYPE.label, fontWeight: 600, color: T.text }}>{e.from}</span>
        </span>
        <span className="shrink-0" style={{ ...TYPE.label, color: T.textSecondary }}>{e.when}</span>
      </span>
      <span style={{ ...TYPE.small, fontWeight: 500, color: T.text }}>{e.subject}</span>
      <p className="m-0" style={{ ...TYPE.small, color: T.textSecondary }}>{e.body}</p>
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

export function AgentEmailThread({ entries, newestFirst = true }: AgentEmailThreadProps) {
  const list = newestFirst ? [...entries].reverse() : entries;
  return (
    <ol className="m-0 flex w-full list-none flex-col gap-2 p-0" aria-label="Thread">
      {list.map((e) => (
        <Entry key={e.id} e={e} />
      ))}
    </ol>
  );
}
