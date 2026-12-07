"use client";

/* Where a record has got to. DS port of the supply-chain PoStateCard (src/components/chat/PoStateCard.tsx, Figma
   Customer Ops 632:13417) and Baladna's RecordCard (baladna-portal src/v2/components/SterlingChat.tsx), which copied it:
   a "View the record" bar, the ref and its status, the dot stepper, who, the problem, the date or amount, and what it
   holds. Variants: `po` (package icon, ETA line, moved date in amber) and `invoice` (file icon, amount line; a stage that
   needs someone goes red). Colours come from the DS tokens instead of the portal's hex. */

import { ArrowSquareOut, Buildings, Factory, FileText, Package, Warning } from "@phosphor-icons/react";
import { AgentStatusChip, AgentStepper, CardFrame, T, TONE, TYPE, type AgentTone, type StageState } from "./shared";

export interface AgentPoStateCardProps {
  recordRef: string;
  status: string;
  statusTone?: AgentTone;
  stages: { label: string; state: StageState }[];
  by: string;
  byRef?: string;
  alert?: string;
  /** `po`: "ETA: 22 Aug (moved)"; `invoice`: "Amount … QAR 53,940". */
  variant?: "po" | "invoice";
  etaLabel?: string;
  eta?: string;
  etaLate?: boolean;
  amountLabel?: string;
  /** Right-hand figure (PO value or invoice amount). */
  value?: string;
  contents?: string;
  /** Renders the "View the record" bar. */
  href?: string;
  onOpen?: () => void;
}

export function AgentPoStateCard(p: AgentPoStateCardProps) {
  const invoice = p.variant === "invoice";
  const Icon = invoice ? FileText : Package;
  const ByIcon = invoice ? Buildings : Factory;
  const bar = p.href || p.onOpen;
  return (
    <CardFrame label={p.recordRef}>
      {bar && (
        <a
          href={p.href}
          onClick={p.onOpen ? (e) => { if (!p.href) e.preventDefault(); p.onOpen?.(); } : undefined}
          className="flex cursor-pointer items-center gap-1 px-4 py-2 hover:underline"
          style={{ background: T.sunken, borderBottom: `1px solid ${T.border}`, color: T.link }}
        >
          <span style={{ fontSize: 14, fontWeight: 500 }}>View the record</span>
          <ArrowSquareOut size={14} />
        </a>
      )}
      <div className="flex flex-col gap-4 px-4 pb-4 pt-2" style={{ paddingTop: bar ? 8 : 14 }}>
        <div className="flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1">
            <Icon size={14} weight="duotone" style={{ color: T.text }} />
            <span className="truncate" style={{ fontSize: 14, fontWeight: 600, color: T.text }}>{p.recordRef}</span>
          </span>
          <AgentStatusChip tone={p.statusTone ?? (p.etaLate ? "warning" : "neutral")}>{p.status}</AgentStatusChip>
        </div>
        <AgentStepper stages={p.stages} />
        <div className="flex min-w-0 items-center gap-1" style={{ fontSize: 14, color: T.textSecondary }}>
          <ByIcon size={14} weight="duotone" className="shrink-0" />
          <span className="truncate" style={{ fontWeight: 500 }}>{p.by}</span>
          {p.byRef && (
            <>
              <span aria-hidden="true" className="shrink-0 rounded-full" style={{ width: 4, height: 4, background: T.textSecondary }} />
              <span className="truncate" style={{ fontWeight: 500 }}>{p.byRef}</span>
            </>
          )}
        </div>
        {p.alert && (
          <div className="flex items-start gap-2 rounded-lg p-2" style={{ background: TONE.warning.bg }}>
            <Warning size={14} weight="duotone" className="mt-0.5 shrink-0" style={{ color: TONE.warning.fg }} />
            <p className="m-0" style={{ fontSize: 13, fontWeight: 500, color: TONE.warning.fg }}>{p.alert}</p>
          </div>
        )}
        <div className="flex items-start justify-between gap-3" style={{ fontSize: 14 }}>
          {invoice ? (
            <span style={{ color: T.text }}>{p.amountLabel ?? "Amount"}</span>
          ) : (
            <span className="flex min-w-0 gap-1" style={{ color: T.text }}>
              <span>{`${p.etaLabel ?? "ETA"}:`}</span>
              <span style={{ color: p.etaLate ? T.warning : T.text }}>
                {p.eta}
                {p.etaLate ? " (moved)" : ""}
              </span>
            </span>
          )}
          {p.value && <span className="shrink-0 text-right" style={{ fontWeight: 600, color: T.text, fontVariantNumeric: "tabular-nums" }}>{p.value}</span>}
        </div>
        {p.contents && <p className="m-0" style={{ ...TYPE.body, fontWeight: 500, color: T.textSecondary }}>{p.contents}</p>}
      </div>
    </CardFrame>
  );
}
