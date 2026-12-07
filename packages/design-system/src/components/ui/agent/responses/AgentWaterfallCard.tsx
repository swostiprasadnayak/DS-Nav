"use client";

/* DS port of the supply-chain WaterfallCard (src/components/chat/WaterfallCard.tsx): a worked sum a reader can add up.
   Two views, as the portal has them: Distribution (where the money went — each component as a bar against the total,
   largest first) and Calculation (the sum top to bottom: the opening figure, each component with its working and its
   source, the total). The first step is the opening balance, `isFinal` marks the total. */

import { useState } from "react";
import { ArrowSquareOut } from "@phosphor-icons/react";
import { T, TYPE } from "./shared";

export interface AgentWaterfallStep {
  label: string;
  /** "−" or "+" in front of a component. */
  delta?: string;
  /** As printed, e.g. "$1,860" or "QAR 1,860". */
  value: string;
  /** The working under the label. */
  sub?: string;
  source?: string;
  sourceHref?: string;
  isFinal?: boolean;
}

export interface AgentWaterfallCardProps {
  title?: string;
  steps: AgentWaterfallStep[];
  /** Fix one view (no tabs). */
  view?: "distribution" | "calculation";
}

const amountOf = (s: AgentWaterfallStep) => Number(s.value.replace(/[^0-9.-]/g, "")) || 0;

export function AgentWaterfallCard({ title, steps, view }: AgentWaterfallCardProps) {
  const [tab, setTab] = useState<"distribution" | "calculation">("distribution");
  const shown = view ?? tab;
  const opening = steps[0];
  const total = steps.find((s) => s.isFinal);
  const parts = steps.filter((s) => s !== opening && !s.isFinal && amountOf(s) > 0).sort((a, b) => amountOf(b) - amountOf(a));
  const sum = parts.reduce((n, s) => n + amountOf(s), 0) || 1;

  return (
    <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-[12px]" style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
      <div className="flex items-center justify-between gap-2 px-3 pt-3">
        <span style={{ ...TYPE.bodyMedium, color: T.text }}>{title ?? "The working"}</span>
        {!view && (
          <span className="flex rounded-[8px] p-0.5" style={{ background: T.sunken }} role="tablist" aria-label="View">
            {(["distribution", "calculation"] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={tab === v}
                onClick={() => setTab(v)}
                className="rounded-[6px] px-2 py-0.5 capitalize"
                style={{ ...TYPE.label, fontWeight: 500, color: tab === v ? T.text : T.textSecondary, background: tab === v ? T.surface : "transparent", boxShadow: tab === v ? T.shadow : undefined }}
              >
                {v}
              </button>
            ))}
          </span>
        )}
      </div>

      {shown === "distribution" ? (
        <div className="flex flex-col gap-2.5 px-3 py-3">
          {total && (
            <span className="flex items-baseline justify-between" style={TYPE.label}>
              <span style={{ color: T.textSecondary }}>{total.label}</span>
              <span style={{ ...TYPE.bodyMedium, color: T.text, fontVariantNumeric: "tabular-nums" }}>{total.value}</span>
            </span>
          )}
          {parts.map((s) => {
            const share = amountOf(s) / sum;
            return (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="flex items-baseline justify-between gap-2" style={TYPE.label}>
                  <span className="truncate" style={{ color: T.text }}>{s.label}</span>
                  <span className="shrink-0" style={{ color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>
                    {s.value} · {Math.round(share * 100)}%
                  </span>
                </span>
                <span className="block h-1.5 w-full overflow-hidden rounded-full" style={{ background: T.sunken }}>
                  <span className="block h-full rounded-full" style={{ width: `${Math.max(2, share * 100)}%`, background: T.aiMark }} />
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <ol className="m-0 flex list-none flex-col px-3 py-2 p-0">
          {steps.map((s, i) => (
            <li
              key={`${s.label}-${i}`}
              className="flex items-start justify-between gap-3 py-2"
              style={{ borderTop: i === 0 ? undefined : s.isFinal ? `1.5px solid ${T.text}` : `1px solid ${T.borderSubtle}` }}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span style={{ ...TYPE.small, fontWeight: s.isFinal || i === 0 ? 600 : 500, color: T.text }}>{s.label}</span>
                {s.sub && <span style={{ ...TYPE.label, color: T.textSecondary }}>{s.sub}</span>}
                {s.source &&
                  (s.sourceHref ? (
                    <a href={s.sourceHref} className="inline-flex items-center gap-1 hover:underline" style={{ ...TYPE.micro, color: T.textSecondary }}>
                      {s.source}
                      <ArrowSquareOut size={10} aria-hidden="true" />
                    </a>
                  ) : (
                    <span style={{ ...TYPE.micro, color: T.textSecondary }}>{s.source}</span>
                  ))}
              </span>
              <span className="shrink-0 text-right" style={{ ...TYPE.small, fontWeight: s.isFinal ? 700 : 500, color: T.text, fontVariantNumeric: "tabular-nums" }}>
                {s.delta ? `${s.delta} ` : ""}
                {s.value}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
