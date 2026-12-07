"use client";

/* DS port of the Shaw CSR cards' shell (Supply chain - Shaw src/components/chat/christy/ui.tsx CardShell, IconTile,
   StatusPill, Fact / FactRow, Checklist, Tag, Callout) with HealthCard (CsrCards.tsx) as the worked example. About
   sixteen of Christy's answer cards (status, change, impact, recovery, request, claim status, health, substitute,
   invoice, procedure, priorities, watch…) are this one shell with different rows, so it is one prop-driven component:
   a kicker, a title, a status chip, figure facts, an optional trend, a checklist, link rows, tags and actions. */

import type { ReactNode } from "react";
import { CaretRight, CheckCircle, Circle, WarningCircle, type Icon } from "@phosphor-icons/react";
import { AgentStatusChip, CardFrame, T, TONE, TYPE, type AgentTone } from "./shared";

export interface AgentFact {
  label: string;
  value: string;
  tone?: "danger" | "muted";
  sub?: string;
}

export interface AgentFactCardProps {
  kicker: string;
  title?: string;
  icon?: Icon;
  /** Tints the icon tile. */
  accent?: AgentTone;
  status?: { label: string; tone: AgentTone };
  facts?: AgentFact[];
  /** Small bar trend (Shaw TrendBars), e.g. monthly on-time %. */
  trend?: { label: string; demoLabel?: string; points: { label: string; value: number }[]; min?: number; suffix?: string };
  checklist?: { label: string; items: { state: "ok" | "warn" | "open"; text: string }[] };
  /** Rows that open something ("1 delayed order ›"). */
  rows?: { icon?: Icon; tone?: AgentTone; label: string; onClick?: () => void }[];
  callout?: ReactNode;
  tags?: { icon?: Icon; label: string }[];
  actions?: ReactNode;
}

function Trend({ t }: { t: NonNullable<AgentFactCardProps["trend"]> }) {
  const min = t.min ?? 70;
  const last = t.points.length - 1;
  const falling = t.points.length > 1 && t.points[last].value < t.points[0].value;
  return (
    <div className="flex flex-col gap-1 rounded-[10px] px-3 py-2.5" style={{ border: `1px solid ${T.borderSubtle}` }}>
      <span className="flex items-center gap-1.5">
        <span style={{ ...TYPE.label, fontWeight: 600, color: T.text }}>{t.label}</span>
        {t.demoLabel && <AgentStatusChip>{t.demoLabel}</AgentStatusChip>}
      </span>
      <figure className="m-0 flex flex-col gap-1" aria-label={`${t.label}: ${t.points.map((d) => `${d.label} ${d.value}${t.suffix ?? "%"}`).join(", ")}`}>
        <div className="flex h-[64px] items-end gap-3 px-1">
          {t.points.map((d, i) => (
            <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
              <span style={{ ...TYPE.micro, fontWeight: i === last ? 600 : 400, color: T.text }}>{`${d.value}${t.suffix ?? "%"}`}</span>
              <span className="w-full rounded-t" style={{ height: Math.max(6, ((d.value - min) / (100 - min)) * 40), background: i === last && falling ? T.warningMark : "var(--color-iris-300, #c4b5fd)" }} />
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-1">
          {t.points.map((d) => (
            <span key={d.label} className="flex-1 text-center" style={{ ...TYPE.micro, color: T.textSecondary }}>{d.label}</span>
          ))}
        </div>
      </figure>
    </div>
  );
}

export function AgentFactCard(p: AgentFactCardProps) {
  const I = p.icon;
  const accent = TONE[p.accent ?? p.status?.tone ?? "ai"];
  return (
    <CardFrame label={p.kicker} style={{ boxShadow: "none" }}>
      <div className="flex items-start justify-between gap-3 px-3.5 pt-3.5">
        <span className="flex min-w-0 items-start gap-2.5">
          {I && (
            <span className="flex shrink-0 items-center justify-center rounded-[8px]" style={{ width: 28, height: 28, background: accent.bg, color: accent.fg }}>
              <I size={15} weight="duotone" aria-hidden="true" />
            </span>
          )}
          <span className="flex min-w-0 flex-col">
            <span className="truncate" style={{ ...TYPE.label, fontWeight: 500, color: T.textSecondary }}>{p.kicker}</span>
            {p.title && <span className="line-clamp-2" style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.35, color: T.text }}>{p.title}</span>}
          </span>
        </span>
        {p.status && <AgentStatusChip tone={p.status.tone}>{p.status.label}</AgentStatusChip>}
      </div>
      <div className="flex flex-col gap-3 px-3.5 pb-3.5 pt-3">
        {p.facts && p.facts.length > 0 && (
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${p.facts.length === 2 ? 2 : 3}, minmax(0, 1fr))` }}>
            {p.facts.map((f) => (
              <div key={f.label} className="flex min-w-0 flex-col rounded-[8px] px-2.5 py-2" style={{ background: T.sunken }}>
                <span style={{ ...TYPE.micro, color: T.textSecondary }}>{f.label}</span>
                <span className="truncate" style={{ fontSize: 15, fontWeight: 600, lineHeight: "22px", fontVariantNumeric: "tabular-nums", color: f.tone === "danger" ? T.danger : f.tone === "muted" ? T.textSecondary : T.text }}>
                  {f.value}
                </span>
                {f.sub && <span style={{ ...TYPE.micro, color: T.textSecondary }}>{f.sub}</span>}
              </div>
            ))}
          </div>
        )}
        {p.trend && <Trend t={p.trend} />}
        {p.callout && (
          <div className="rounded-[8px] px-2.5 py-2" style={{ ...TYPE.small, background: T.aiWash, color: T.text }}>
            {p.callout}
          </div>
        )}
        {p.checklist && (
          <div className="flex flex-col gap-1.5">
            <span style={{ ...TYPE.label, fontWeight: 600, color: T.text }}>{p.checklist.label}</span>
            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {p.checklist.items.map((it) => (
                <li key={it.text} className="flex items-start gap-2" style={{ ...TYPE.small, color: T.text }}>
                  {it.state === "ok" ? (
                    <CheckCircle size={14} weight="fill" className="mt-[3px] shrink-0" style={{ color: T.successMark }} />
                  ) : it.state === "warn" ? (
                    <WarningCircle size={14} weight="fill" className="mt-[3px] shrink-0" style={{ color: T.warningMark }} />
                  ) : (
                    <Circle size={14} className="mt-[3px] shrink-0" style={{ color: T.textMuted }} />
                  )}
                  {it.text}
                </li>
              ))}
            </ul>
          </div>
        )}
        {p.rows && p.rows.length > 0 && (
          <div className="flex flex-col overflow-hidden rounded-[8px]" style={{ border: `1px solid ${T.borderSubtle}` }}>
            {p.rows.map((r, i) => {
              const RI = r.icon;
              return (
                <button
                  key={r.label}
                  type="button"
                  onClick={r.onClick}
                  className="flex cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left hover:bg-[var(--muted)]"
                  style={{ borderTop: i ? `1px solid ${T.borderSubtle}` : undefined }}
                >
                  <span className="flex items-center gap-2" style={{ ...TYPE.body, color: T.text }}>
                    {RI && <RI size={15} weight="duotone" style={{ color: r.tone ? TONE[r.tone].mark : T.textSecondary }} aria-hidden="true" />}
                    {r.label}
                  </span>
                  <CaretRight size={13} aria-hidden="true" style={{ color: T.textSecondary }} />
                </button>
              );
            })}
          </div>
        )}
        {(p.tags || p.actions) && (
          <div className="flex items-center justify-between gap-2">
            <span className="flex flex-wrap gap-1.5">
              {p.tags?.map((t) => {
                const TI = t.icon;
                return (
                  <span key={t.label} className="inline-flex items-center gap-1 rounded-full px-2 py-0.5" style={{ ...TYPE.label, color: T.textSecondary, border: `1px solid ${T.border}` }}>
                    {TI && <TI size={12} aria-hidden="true" />}
                    {t.label}
                  </span>
                );
              })}
            </span>
            {p.actions}
          </div>
        )}
      </div>
    </CardFrame>
  );
}
