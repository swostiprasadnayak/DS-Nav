"use client";

/* What to ask next, under an answer.
   - `chips`: the supply-chain outcome's `prompts` and Mercer's suggested prompts — outlined pills that send the text.
   - `links`: the Baladna / supply-chain "continue" buttons in the AI tint with an arrow ("Open the lane book →"). */

import { ArrowRight } from "@phosphor-icons/react";
import { T, TYPE } from "./shared";

export interface AgentFollowUp {
  label: string;
  href?: string;
}

export interface AgentFollowUpChipsProps {
  items: (string | AgentFollowUp)[];
  onSelect?: (label: string) => void;
  variant?: "chips" | "links";
}

export function AgentFollowUpChips({ items, onSelect, variant = "chips" }: AgentFollowUpChipsProps) {
  const list = items.map((x) => (typeof x === "string" ? { label: x } : x));
  if (!list.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label="Follow-up questions">
      {list.map((x) => {
        const links = variant === "links";
        const style = links
          ? { ...TYPE.small, fontWeight: 500, color: T.ai, background: T.aiWash, border: `1px solid ${T.aiBorder}` }
          : { ...TYPE.label, fontWeight: 500, color: T.text, background: T.surface, border: `1px solid ${T.border}` };
        const cls = `inline-flex max-w-full cursor-pointer items-center gap-1.5 text-left transition-colors hover:brightness-95 ${links ? "rounded-md px-2 py-1.5" : "rounded-full px-2.5 py-1"}`;
        const inner = (
          <>
            <span className="truncate">{x.label}</span>
            {links && <ArrowRight size={13} className="shrink-0" aria-hidden="true" />}
          </>
        );
        return x.href ? (
          <a key={x.label} href={x.href} className={cls} style={style} onClick={() => onSelect?.(x.label)}>
            {inner}
          </a>
        ) : (
          <button key={x.label} type="button" className={cls} style={style} onClick={() => onSelect?.(x.label)}>
            {inner}
          </button>
        );
      })}
    </div>
  );
}
