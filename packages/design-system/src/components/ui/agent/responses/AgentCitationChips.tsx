"use client";

/* Where an answer came from.
   - `refs`: Allison's CitationChips (AskMercerPanel.tsx) — a "Sources" label and a row of [C1] pills, the table and
     summary on hover (title), instead of a wall of table names. The portal strips the schema prefix from the table.
   - `lines`: the supply-chain / Baladna source line under a step or result ("Source: SAP open items (FBL1N) at 06:30"),
     one per source, linked where it has an href. */

import { ArrowSquareOut } from "@phosphor-icons/react";
import { T, TYPE } from "./shared";

export interface AgentCitation {
  /** Short ref shown on the chip, e.g. "C1". */
  ref: string;
  /** Where it was read from, e.g. "opp.evidence_factor" (the schema prefix is dropped on display). */
  table?: string;
  /** One line on what it says. */
  summary?: string;
  href?: string;
}

export interface AgentCitationChipsProps {
  citations: AgentCitation[];
  variant?: "refs" | "lines";
  /** Label before the chips (refs) or before each line (lines). */
  label?: string;
}

const tableLabel = (t?: string) => (t ? t.split(".").pop() || t : "");

export function AgentCitationChips({ citations, variant = "refs", label }: AgentCitationChipsProps) {
  if (!citations.length) return null;
  if (variant === "lines") {
    return (
      <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
        {citations.map((c) => {
          const text = `${label ? `${label}: ` : ""}${c.summary ?? c.ref}`;
          return (
            <li key={`${c.ref}-${c.summary}`} style={{ ...TYPE.label, color: T.textSecondary }}>
              {c.href ? (
                <a href={c.href} className="inline-flex items-center gap-1 hover:underline" style={{ color: T.textSecondary }}>
                  {text}
                  <ArrowSquareOut size={11} aria-hidden="true" />
                </a>
              ) : (
                text
              )}
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="mr-0.5 text-[10px] font-medium uppercase tracking-wide" style={{ color: T.textSecondary }}>
        {label ?? "Sources"}
      </span>
      {citations.map((c) => {
        const title = [tableLabel(c.table), c.summary].filter(Boolean).join(" — ");
        const chip = (
          <span
            title={title || undefined}
            className="inline-flex cursor-default items-center rounded px-1.5 py-0.5 text-[10px] font-medium"
            style={{ background: T.aiWash, border: `1px solid ${T.aiBorder}`, color: T.ai }}
          >
            {c.ref}
          </span>
        );
        return c.href ? (
          <a key={`${c.ref}-${c.table}`} href={c.href} aria-label={title || c.ref}>
            {chip}
          </a>
        ) : (
          <span key={`${c.ref}-${c.table}`}>{chip}</span>
        );
      })}
    </div>
  );
}
