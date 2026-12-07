"use client";

/* The small flags Allison's Ask Mercer puts on an answer (AskMercerPanel.tsx AnswerBlock):
   - `draft`: "✎ AI draft — review before sending · <title>" in the AI tint;
   - `staged`: the staged-notes callout (amber, a list of notes);
   - `unverified`: "unverified — may contain an ungrounded figure" when the grounding guardrail did not pass, with the
     violations on hover. */

import { Warning } from "@phosphor-icons/react";
import { T, TONE } from "./shared";

export interface AgentAnswerNoticeProps {
  variant: "draft" | "staged" | "unverified";
  /** draft: the draft's title. */
  title?: string;
  /** staged: the notes. unverified: the guardrail violations (shown on hover). */
  notes?: string[];
}

export function AgentAnswerNotice({ variant, title, notes = [] }: AgentAnswerNoticeProps) {
  if (variant === "draft") {
    return (
      <span className="flex w-fit items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold" style={{ background: T.aiWash, border: `1px solid ${T.aiBorder}`, color: T.ai }}>
        ✎ AI draft — review before sending{title ? ` · ${title}` : ""}
      </span>
    );
  }
  if (variant === "staged") {
    if (!notes.length) return null;
    return (
      <div className="flex items-start gap-2 rounded-lg p-2.5" style={{ background: TONE.warning.bg, border: `1px solid color-mix(in oklab, var(--warning) 35%, var(--card))` }}>
        <Warning size={15} weight="fill" className="mt-0.5 shrink-0" style={{ color: TONE.warning.fg }} />
        <ul className="m-0 flex list-none flex-col gap-1 p-0 text-[12px] leading-relaxed" style={{ color: TONE.warning.fg }}>
          {notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>
    );
  }
  return (
    <span
      className="inline-flex w-fit items-center gap-1 rounded px-1.5 py-0.5 text-[11px]"
      style={{ background: T.sunken, color: T.textSecondary }}
      title={notes.length ? notes.join(" · ") : "Answer did not pass grounding checks."}
    >
      unverified — may contain an ungrounded figure
    </span>
  );
}
