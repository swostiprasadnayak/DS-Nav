"use client";

/* Shared pieces of the AI chat response cards (DS port of the portals' transcript cards).

   One token map. The portals hard-code hex (PoStateCard's #0D9467 / #2B58A1, the Mercer chips' #F5EFFF / #59349C, the
   W&B panel's #18181B, the Baladna record card's #C64A0B) and lean on variables the DS does not define
   (--ds-border-subtle, --text-danger, --text-warning, --surface-danger). Every one of those routes through `T` below,
   which only reads DS tokens, so each card follows the `.dark` class with no stylesheet of its own.

   Status text colours are the status hue mixed toward --foreground: on white that darkens the hue enough to read as
   text, on the dark surface it lifts it. */

import type { ReactNode } from "react";
import { AiStar } from "../../AiStar";

const mixText = (hue: string) => `color-mix(in oklab, ${hue} 72%, var(--foreground))`;
const mixWash = (hue: string) => `color-mix(in oklab, ${hue} 12%, var(--card))`;

export const T = {
  text: "var(--foreground)",
  textSecondary: "var(--muted-foreground)",
  textMuted: "color-mix(in oklab, var(--muted-foreground) 80%, var(--card))",
  surface: "var(--card)",
  sunken: "var(--muted)",
  border: "var(--border)",
  borderSubtle: "color-mix(in oklab, var(--border) 70%, var(--card))",
  borderStrong: "var(--border-strong)",
  /** The agent's name and headings in the AI tint (agent-chat.css lifts it in dark). */
  ai: "var(--color-iris-800, #492a7e)",
  /** Accent marks (dots, bars) in the AI hue. */
  aiMark: "var(--color-iris-500, #8b5cf6)",
  aiWash: "var(--color-iris-50, #f7f2ff)",
  aiBorder: "color-mix(in oklab, var(--color-iris-500, #8b5cf6) 28%, var(--card))",
  success: mixText("var(--success)"),
  successMark: "var(--success)",
  successWash: mixWash("var(--success)"),
  danger: mixText("var(--destructive)"),
  dangerMark: "var(--destructive)",
  dangerWash: mixWash("var(--destructive)"),
  warning: mixText("var(--warning)"),
  warningMark: "var(--warning)",
  warningWash: mixWash("var(--warning)"),
  info: mixText("var(--info)"),
  infoMark: "var(--info)",
  link: "var(--text-link, var(--info))",
  shadow: "0 0.5px 2px rgba(0,0,0,0.15)",
} as const;

export type AgentTone = "neutral" | "success" | "warning" | "danger" | "info" | "ai";

export const TONE: Record<AgentTone, { fg: string; bg: string; mark: string }> = {
  neutral: { fg: "var(--pill-neutral-fg)", bg: "var(--pill-neutral-bg)", mark: T.borderStrong },
  success: { fg: T.success, bg: T.successWash, mark: T.successMark },
  warning: { fg: "var(--pill-warning-fg)", bg: "var(--pill-warning-bg)", mark: T.warningMark },
  danger: { fg: "var(--pill-danger-fg)", bg: "var(--pill-danger-bg)", mark: T.dangerMark },
  info: { fg: "var(--pill-info-fg)", bg: "var(--pill-info-bg)", mark: T.infoMark },
  ai: { fg: T.ai, bg: T.aiWash, mark: T.aiMark },
};

/** Type scale the portals use in the 360px panel (they lean on .ds-body / .ds-label, which the DS does not ship). */
export const TYPE = {
  body: { fontSize: 14, lineHeight: "22px" },
  bodyMedium: { fontSize: 14, lineHeight: "22px", fontWeight: 500 },
  small: { fontSize: 13, lineHeight: "20px" },
  label: { fontSize: 12, lineHeight: "18px" },
  micro: { fontSize: 11, lineHeight: "16px" },
} as const;

/** A small status chip; the DS Pill's success variant is light-only, so the cards draw their own from `TONE`. */
export function AgentStatusChip({ tone = "neutral", children }: { tone?: AgentTone; children: ReactNode }) {
  const t = TONE[tone];
  return (
    <span
      className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2"
      style={{ ...TYPE.label, fontWeight: 500, color: t.fg, background: t.bg, height: 20 }}
    >
      {children}
    </span>
  );
}

/** The agent's name over its answer, as the panel's own AgentBubble writes it. */
export function AgentNameLine({ agentName }: { agentName: string }) {
  return (
    <span className="flex items-center gap-1" style={{ ...TYPE.label, fontWeight: 500, color: T.ai }}>
      <AiStar size={12} variant="small" />
      {agentName}
    </span>
  );
}

/** The white card every transcript card sits on (ClaimFlow's Card, PoStateCard, CsrCards' CardShell). */
export function CardFrame({ children, className = "", style, label }: { children: ReactNode; className?: string; style?: React.CSSProperties; label?: string }) {
  return (
    <section
      aria-label={label}
      className={`flex w-full min-w-0 shrink-0 flex-col overflow-hidden rounded-[12px] ${className}`}
      style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow, color: T.text, ...style }}
    >
      {children}
    </section>
  );
}

export type StageState = "done" | "active" | "action" | "pending";

/** The dot stepper (PoStateCard / Baladna RecordCard): green done, blue active, red where someone must act, grey to
 *  come. Never purple. Stage names sit on aria-label, as in the portal. */
export function AgentStepper({ stages }: { stages: { label: string; state: StageState }[] }) {
  const colour = (s: StageState) =>
    s === "done" ? T.successMark : s === "active" ? T.infoMark : s === "action" ? T.dangerMark : T.border;
  return (
    <div className="flex w-full items-center" role="list" aria-label="Progress">
      {stages.map((s, i) => {
        const c = colour(s.state);
        const nextReached = i < stages.length - 1 && stages[i + 1].state !== "pending";
        return (
          <div key={s.label} className="flex min-w-0 flex-1 items-center last:flex-none">
            <span
              role="listitem"
              title={s.label}
              aria-label={`${s.label} — ${s.state === "done" ? "complete" : s.state === "pending" ? "not started" : "in progress"}`}
              className="block shrink-0 rounded-full"
              style={{ width: 12, height: 12, background: s.state === "pending" ? "transparent" : c, border: `1.5px solid ${s.state === "pending" ? T.borderStrong : c}` }}
            />
            {i < stages.length - 1 && (
              <span aria-hidden="true" className="block min-w-px flex-1" style={{ height: 2, background: nextReached ? T.successMark : T.border }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Label / value rows with hairlines between (ClaimFlow ReviewCard, the outcome's change table). */
export function KeyValueRows({ rows }: { rows: { label: ReactNode; value: ReactNode; tone?: AgentTone }[] }) {
  return (
    <div className="flex flex-col">
      {rows.map((r, i) => (
        <div
          key={i}
          className="flex items-baseline justify-between gap-3 py-1.5"
          style={{ borderTop: i === 0 ? undefined : `1px solid ${T.borderSubtle}` }}
        >
          <span className="shrink-0" style={{ ...TYPE.label, color: T.textSecondary }}>{r.label}</span>
          <span className="text-right" style={{ ...TYPE.bodyMedium, color: r.tone ? TONE[r.tone].fg : T.text, fontVariantNumeric: "tabular-nums" }}>
            {r.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/** A native select styled with tokens (the Sawyer override form draws selects inline, the same way). */
export function TokenSelect({ value, onChange, options, label, placeholder }: { value: string; onChange: (v: string) => void; options: { value: string; label: string; disabled?: boolean }[]; label: string; placeholder?: string }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full min-w-0"
      style={{ height: 32, padding: "0 8px", border: `1px solid ${T.border}`, borderRadius: 8, background: T.surface, color: T.text, fontSize: 13 }}
    >
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value} disabled={o.disabled}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
