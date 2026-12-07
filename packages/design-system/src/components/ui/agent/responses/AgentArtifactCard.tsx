"use client";

/* The evidence a run carries. DS port of the supply-chain ArtifactCard and its previews (src/components/chat/TaskRun.tsx
   ArtifactCard / ArtifactHeader / DocPreview / ComparePreview / RankedPreview / IndexChartPreview; the FlowArtifact type
   in data/agent-actions.ts). Kinds: `doc` (a kicker, fields, body), `compare` (two columns and a delta, good / behind),
   `ranked` (a table with the leading row marked and a footnote), `mini-chart` (a small bar series). The `waterfall` kind
   is AgentWaterfallCard. The position-keyed kinds (math, gates, trajectory) read the portal's own deck and stay there. */

import { Crown } from "@phosphor-icons/react";
import { CardFrame, T, TYPE } from "./shared";

export type AgentArtifact =
  | { kind: "doc"; kicker: string; title: string; fields?: { label: string; value: string }[]; body: string[] }
  | { kind: "compare"; title: string; aLabel: string; bLabel: string; rows: { label: string; a: string; b: string; delta?: string; tone?: "good" | "behind" }[] }
  | { kind: "ranked"; title: string; kicker?: string; columns: string[]; rows: { cells: string[]; leader?: boolean }[]; footnote?: string }
  | { kind: "mini-chart"; title: string; unit: string; points: { period: string; value: number }[]; note?: string };

function Header({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="flex flex-col gap-0.5 px-3 pt-3">
      {kicker && <span className="uppercase tracking-wide" style={{ ...TYPE.micro, fontWeight: 600, color: T.textSecondary }}>{kicker}</span>}
      <span style={{ ...TYPE.bodyMedium, color: T.text }}>{title}</span>
    </div>
  );
}

export function AgentArtifactCard({ artifact }: { artifact: AgentArtifact }) {
  const a = artifact;
  if (a.kind === "doc") {
    return (
      <CardFrame label={a.title}>
        <Header kicker={a.kicker} title={a.title} />
        <div className="flex flex-col gap-2 px-3 pb-3 pt-2">
          {a.fields && (
            <dl className="m-0 grid gap-x-3 gap-y-1" style={{ gridTemplateColumns: "auto minmax(0,1fr)" }}>
              {a.fields.map((f) => (
                <div key={f.label} className="contents">
                  <dt style={{ ...TYPE.label, color: T.textSecondary }}>{f.label}</dt>
                  <dd className="m-0" style={{ ...TYPE.label, color: T.text, fontWeight: 500 }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {a.body.map((p, i) => (
            <p key={i} className="m-0 whitespace-pre-line" style={{ ...TYPE.small, color: T.text }}>{p}</p>
          ))}
        </div>
      </CardFrame>
    );
  }
  if (a.kind === "compare") {
    return (
      <CardFrame label={a.title}>
        <Header title={a.title} />
        <div className="overflow-x-auto px-3 pb-3 pt-2">
          <table className="w-full border-collapse" style={TYPE.label}>
            <thead>
              <tr style={{ color: T.textSecondary }}>
                <th className="py-1 pr-2 text-left font-medium" />
                <th className="py-1 pl-2 text-right font-medium">{a.aLabel}</th>
                <th className="py-1 pl-2 text-right font-medium">{a.bLabel}</th>
                <th className="py-1 pl-2 text-right font-medium" aria-label="Difference" />
              </tr>
            </thead>
            <tbody>
              {a.rows.map((r) => (
                <tr key={r.label} style={{ borderTop: `1px solid ${T.borderSubtle}` }}>
                  <td className="py-1.5 pr-2" style={{ color: T.text }}>{r.label}</td>
                  <td className="py-1.5 pl-2 text-right" style={{ color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{r.a}</td>
                  <td className="py-1.5 pl-2 text-right" style={{ color: T.text, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{r.b}</td>
                  <td className="whitespace-nowrap py-1.5 pl-2 text-right" style={{ fontWeight: 600, fontVariantNumeric: "tabular-nums", color: r.tone === "good" ? T.success : r.tone === "behind" ? T.warning : T.textSecondary }}>
                    {r.delta ?? ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardFrame>
    );
  }
  if (a.kind === "ranked") {
    return (
      <CardFrame label={a.title}>
        <Header kicker={a.kicker} title={a.title} />
        <div className="overflow-x-auto px-3 pb-3 pt-2">
          <table className="w-full border-collapse" style={TYPE.label}>
            <thead>
              <tr style={{ color: T.textSecondary }}>
                {a.columns.map((c, i) => (
                  <th key={c} className={`py-1 font-medium ${i === 0 ? "pr-2 text-left" : "pl-2 text-right"}`}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.rows.map((r) => (
                <tr key={r.cells.join("|")} style={{ borderTop: `1px solid ${T.borderSubtle}`, background: r.leader ? T.aiWash : undefined }}>
                  {r.cells.map((c, i) => (
                    <td key={i} className={`py-1.5 ${i === 0 ? "pl-1 pr-2 text-left" : "pl-2 pr-1 text-right"}`} style={{ color: T.text, fontWeight: r.leader ? 600 : 400, fontVariantNumeric: "tabular-nums" }}>
                      {i === 0 && r.leader ? (
                        <span className="inline-flex items-center gap-1">
                          <Crown size={11} weight="fill" style={{ color: T.aiMark }} aria-label="Leads" />
                          {c}
                        </span>
                      ) : (
                        c
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {a.footnote && <p className="m-0 mt-2" style={{ ...TYPE.label, color: T.textSecondary }}>{a.footnote}</p>}
        </div>
      </CardFrame>
    );
  }
  const max = Math.max(...a.points.map((p) => p.value), 1);
  return (
    <CardFrame label={a.title}>
      <Header kicker={a.unit} title={a.title} />
      <div className="flex flex-col gap-2 px-3 pb-3 pt-2">
        <div className="flex items-end gap-1.5" style={{ height: 72 }} role="img" aria-label={`${a.title}: ${a.points.map((p) => `${p.period} ${p.value}${a.unit}`).join(", ")}`}>
          {a.points.map((p, i) => (
            <div key={p.period} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <span style={{ ...TYPE.micro, color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{p.value}</span>
              <span className="block w-full rounded-t-[3px]" style={{ height: Math.max(4, (p.value / max) * 44), background: i === a.points.length - 1 ? T.aiMark : `color-mix(in oklab, ${T.aiMark} 40%, var(--card))` }} />
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          {a.points.map((p) => (
            <span key={p.period} className="flex-1 text-center" style={{ ...TYPE.micro, color: T.textSecondary }}>{p.period}</span>
          ))}
        </div>
        {a.note && <p className="m-0" style={{ ...TYPE.label, color: T.textSecondary }}>{a.note}</p>}
      </div>
    </CardFrame>
  );
}
