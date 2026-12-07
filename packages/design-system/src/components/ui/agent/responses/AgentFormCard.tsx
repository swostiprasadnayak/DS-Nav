"use client";

/* The forms the agent puts in the transcript, one component with three variants:
   - `override-value`: supply-chain OverridePanel (src/components/chat/OverridePanel.tsx) — "Override <subject>", the
     [−] value [+] stepper against the recommendation, a required reason, Cancel / Confirm override.
   - `override-option`: Sawyer's override in the Baladna planning app (supply-chain src/app/baladna/(portal)/home/
     _sawyer.ts askOverride) — "I recommend A · …", the other options and a reason on the record, Apply override.
   - `build`: the supply-chain build form (ChatPanel build-form + irisBuild.ts) — describe a column or filter in words,
     or pick the figures; Add the column / Add the filter.
   Controlled where it matters (value, reason, option) with internal state as the fallback, so a story can show it
   still. Native selects styled with tokens stand in for the portal's DS Select. */

import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";
import { Button } from "../../../Button";
import { AiStar } from "../../AiStar";
import { T, TYPE, TokenSelect } from "./shared";

interface Common {
  agentName?: string;
  onCancel?: () => void;
}

export interface AgentOverrideValueProps extends Common {
  variant: "override-value";
  subject: string;
  unit: string;
  recommended: number;
  value?: number;
  step?: number;
  reasons: readonly string[];
  reason?: string;
  onConfirm?: (v: { value: number; reason: string }) => void;
}

export interface AgentOverrideOptionProps extends Common {
  variant: "override-option";
  /** Options in order; the first is the agent's pick. */
  options: { key: string; title: string; blocked?: boolean }[];
  confidence?: number;
  why?: string;
  reasons: readonly string[];
  source?: string;
  onConfirm?: (v: { option: string; reason: string }) => void;
}

export interface AgentBuildFormProps extends Common {
  variant: "build";
  kind: "column" | "filter";
  /** The figures on the page the agent can read. */
  figures: { value: string; label: string }[];
  /** What the agent read from the description, e.g. "I read: Forecast − On hand". */
  readBack?: string;
  description?: string;
  onSubmit?: (v: { description: string; a: string; op: string; b: string; name: string; cmp: string; val: string }) => void;
}

export type AgentFormCardProps = AgentOverrideValueProps | AgentOverrideOptionProps | AgentBuildFormProps;

const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
  <label className="flex flex-col gap-1">
    <span className="flex gap-0.5" style={{ ...TYPE.label, color: T.textSecondary }}>
      {label}
      {required && <span style={{ color: T.danger }}>*</span>}
    </span>
    {children}
  </label>
);

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="flex w-full shrink-0 flex-col gap-3 rounded-[12px] p-3" style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
    {children}
  </div>
);

const LETTERS = "ABCDE";

function OverrideValue(p: AgentOverrideValueProps) {
  const step = p.step ?? 1;
  const [value, setValue] = useState(String(p.value ?? p.recommended));
  const [reason, setReason] = useState(p.reason ?? "");
  const n = Number(value);
  const valid = Number.isFinite(n) && n > 0 && n % step === 0;
  const agent = p.agentName ?? "the agent";
  return (
    <Shell>
      <div className="flex flex-col gap-1">
        <span style={{ ...TYPE.bodyMedium, color: T.text }}>{`Override ${p.subject}`}</span>
        <p className="m-0" style={{ ...TYPE.body, color: T.text }}>
          {`Choose the ${p.subject} to commit instead of ${agent}'s recommendation. Your override will be logged for model calibration.`}
        </p>
      </div>
      <Field label={step > 1 ? `Update ${p.subject} (in packs of ${step}, recommended ${p.recommended})` : `Update ${p.subject} (recommended ${p.recommended})`}>
        <div className="flex h-8 items-center gap-1">
          <Button variant="outline" size="sm" className="h-8 w-8 px-0" aria-label={`Decrease ${p.subject}`} onClick={() => setValue(String(Math.max(step, n - step)))}>
            <Minus size={14} />
          </Button>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value.replace(/[^0-9]/g, ""))}
            inputMode="numeric"
            aria-label={`${p.subject} in ${p.unit}`}
            className="h-8 w-[66px] rounded-lg text-center outline-none"
            style={{ ...TYPE.bodyMedium, background: T.surface, color: T.text, border: `1px solid ${valid ? T.border : T.dangerMark}`, fontVariantNumeric: "tabular-nums" }}
          />
          <Button variant="outline" size="sm" className="h-8 w-8 px-0" aria-label={`Increase ${p.subject}`} onClick={() => setValue(String(n + step))}>
            <Plus size={14} />
          </Button>
          <span style={{ ...TYPE.label, color: T.textSecondary }}>{p.unit}</span>
        </div>
      </Field>
      <Field label="Reason" required>
        <TokenSelect label="Reason for the override" value={reason} onChange={setReason} placeholder="Pick a reason" options={p.reasons.map((r) => ({ value: r, label: r }))} />
      </Field>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={p.onCancel}>Cancel</Button>
        <Button variant="christy" size="sm" className="text-white" disabled={!valid || !reason} onClick={() => p.onConfirm?.({ value: n, reason })}>Confirm override</Button>
      </div>
    </Shell>
  );
}

function OverrideOption(p: AgentOverrideOptionProps) {
  const others = p.options.map((o, i) => ({ o, letter: LETTERS[i] })).slice(1);
  const [option, setOption] = useState(others.find((x) => !x.o.blocked)?.o.key ?? "");
  const [reason, setReason] = useState("");
  const pick = p.options[0];
  return (
    <Shell>
      <p className="m-0" style={{ ...TYPE.body, color: T.text }}>
        I recommend <b>A · {pick?.title}</b>
        {p.confidence != null ? ` (confidence ${p.confidence}%)` : ""}.{p.why ? ` ${p.why}` : ""}
      </p>
      <p className="m-0" style={{ ...TYPE.body, color: T.text }}>Choose what to do instead. Your reason goes on the record in the Decision log.</p>
      <Field label="Option">
        <TokenSelect
          label="Option"
          value={option}
          onChange={setOption}
          options={others.map(({ o, letter }) => ({ value: o.key, label: `${letter} · ${o.title}${o.blocked ? " (not allowed)" : ""}`, disabled: o.blocked }))}
        />
      </Field>
      <Field label="Reason on the record">
        <TokenSelect label="Reason on the record" value={reason} onChange={setReason} placeholder="Pick a reason" options={p.reasons.map((r) => ({ value: r, label: r }))} />
      </Field>
      <div className="flex items-center gap-2">
        {p.onCancel && <Button variant="outline" size="sm" onClick={p.onCancel}>Cancel</Button>}
        <Button variant="christy" size="sm" className="text-white" disabled={!reason || !option} onClick={() => p.onConfirm?.({ option, reason })}>Apply override</Button>
      </div>
      {p.source && <span style={{ ...TYPE.label, color: T.textSecondary }}>{`Source: ${p.source}`}</span>}
    </Shell>
  );
}

function BuildForm(p: AgentBuildFormProps) {
  const column = p.kind === "column";
  const [text, setText] = useState(p.description ?? "");
  const [a, setA] = useState(p.figures[0]?.value ?? "");
  const [op, setOp] = useState("−");
  const [b, setB] = useState(p.figures[1]?.value ?? "");
  const [cmp, setCmp] = useState(">");
  const [val, setVal] = useState("");
  const labelOf = (v: string) => p.figures.find((f) => f.value === v)?.label ?? v;
  const [name, setName] = useState(column && a && b ? `${labelOf(a)} ${op} ${labelOf(b)}` : "");
  const field = { height: 32, padding: "0 8px", border: `1px solid ${T.border}`, borderRadius: 8, background: T.surface, color: T.text, fontSize: 13 } as const;
  return (
    <Shell>
      <Field label={column ? "Describe the column" : "Describe the filter"}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Describe it" placeholder={column ? "e.g. forecast minus on hand" : "e.g. sales over 20 units"} style={field} />
      </Field>
      {p.readBack && (
        <span className="flex items-center gap-1.5" style={{ ...TYPE.label, color: T.ai }}>
          <AiStar size={12} variant="small" />
          {p.readBack}
        </span>
      )}
      <span style={{ ...TYPE.label, color: T.textSecondary }}>{column ? "Or pick the figures" : "Or pick it"}</span>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: "minmax(0,1fr) 64px minmax(0,1fr)" }}>
        <TokenSelect label="Figure" value={a} onChange={setA} options={p.figures} />
        {column ? (
          <TokenSelect label="Operation" value={op} onChange={setOp} options={["−", "+", "×", "÷"].map((x) => ({ value: x, label: x }))} />
        ) : (
          <TokenSelect label="Comparison" value={cmp} onChange={setCmp} options={[{ value: ">", label: "More than" }, { value: "<", label: "Less than" }]} />
        )}
        {column ? (
          <TokenSelect label="Figure" value={b} onChange={setB} options={p.figures} />
        ) : (
          <input value={val} onChange={(e) => setVal(e.target.value.replace(/[^0-9.-]/g, ""))} inputMode="decimal" aria-label="Value" placeholder="0" style={{ ...field, fontVariantNumeric: "tabular-nums" }} />
        )}
      </div>
      {column && <input value={name} onChange={(e) => setName(e.target.value)} aria-label="Column name" placeholder="Column name" style={field} />}
      <div className="flex items-center gap-2">
        {p.onCancel && <Button variant="outline" size="sm" onClick={p.onCancel}>Cancel</Button>}
        <Button variant="christy" size="sm" className="text-white" onClick={() => p.onSubmit?.({ description: text, a, op, b, name, cmp, val })}>
          {column ? "Add the column" : "Add the filter"}
        </Button>
      </div>
    </Shell>
  );
}

export function AgentFormCard(props: AgentFormCardProps) {
  if (props.variant === "override-value") return <OverrideValue {...props} />;
  if (props.variant === "override-option") return <OverrideOption {...props} />;
  return <BuildForm {...props} />;
}
