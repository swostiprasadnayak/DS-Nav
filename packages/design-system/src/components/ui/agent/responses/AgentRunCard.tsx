"use client";

/* The run record: what the agent did and what came of it. Merges the supply-chain TaskRun (TaskIntro, StepList,
   OutcomeCard with TileRow / ChangeTable / links / prompts), the console's AtlasRun (StageTimeline: who did what, when,
   on which record) and Baladna's SterlingChat AgentBubble (steps, then one result card in the AI tint with tiles,
   ✓/✗ rows, link buttons and a source line).

   Static by design: `working` marks the step in progress (the portal's iris ring and present-tense label) so a caller
   can pace the reveal itself; nothing animates on its own. */

import { useState } from "react";
import { CaretRight, CheckCircle, Circle, MinusCircle, User, WarningCircle, XCircle } from "@phosphor-icons/react";
import { AiStar } from "../../AiStar";
import { AgentFollowUpChips, type AgentFollowUp } from "./AgentFollowUpChips";
import { AgentNameLine, T, TONE, TYPE } from "./shared";

export interface AgentRunStep {
  label: string;
  /** Present-tense label while it runs ("Reading the lane"). Defaults to `label`. */
  doing?: string;
  text?: string;
  source?: string;
}

export interface AgentRunStage {
  /** "02:14", or "11 Aug 02:14". */
  at: string;
  actor: string;
  actorKind: "agent" | "person";
  what: string;
  detail?: string;
  /** The record it touched, e.g. "PO-4471". */
  ref?: string;
}

export interface AgentRunTile {
  label: string;
  value: string;
  tone?: "good" | "behind" | "quiet";
}

export interface AgentRunOutcome {
  title: string;
  /** wrote = it changed something (green tick); settled = a read (AI star); open = waits on someone (amber). */
  state?: "wrote" | "settled" | "open";
  lines?: string[];
  tiles?: AgentRunTile[];
  /** Pass / fail rows (Baladna's ✓ ✗ — lines). */
  checks?: { state: "pass" | "fail" | "skip"; text: string }[];
  changes?: { label: string; was: string; now: string }[];
  links?: AgentFollowUp[];
  source?: string;
}

export interface AgentRunCardProps {
  agentName?: string;
  /** "On it. Galt RDC → Atlanta, GA." */
  intro?: string;
  steps?: AgentRunStep[];
  /** Index of the step still running; steps after it are not shown. */
  working?: number;
  stages?: AgentRunStage[];
  outcome?: AgentRunOutcome;
  /** Follow-up prompts under the outcome. */
  prompts?: string[];
  onPrompt?: (label: string) => void;
  /** `tint` = supply-chain verdict (shadow ring); `outlined` = Baladna result card (iris hairline). */
  variant?: "tint" | "outlined";
}

function StepList({ steps, working }: { steps: AgentRunStep[]; working?: number }) {
  const shown = working === undefined ? steps : steps.slice(0, working + 1);
  const more = working !== undefined;
  return (
    <div className="flex shrink-0 flex-col">
      {shown.map((step, i) => {
        const last = i === shown.length - 1;
        const isWorking = working === i;
        return (
          <div key={step.label} className="flex items-stretch" style={{ gap: 10 }}>
            <div className="flex shrink-0 flex-col items-center" style={{ width: 13 }}>
              <span className="flex shrink-0 items-center justify-center" style={{ width: 13, height: 13, marginTop: 4 }}>
                {isWorking ? (
                  <span className="block rounded-full" style={{ width: 11, height: 11, boxShadow: `0 0 0 3px ${T.aiMark} inset` }} />
                ) : (
                  <CheckCircle size={13} weight="fill" style={{ color: T.successMark }} />
                )}
              </span>
              {(!last || more) && (
                <span
                  className="flex-1"
                  style={{
                    width: 1,
                    marginTop: 2,
                    marginBottom: 2,
                    background: last ? undefined : T.border,
                    backgroundImage: last ? `repeating-linear-gradient(180deg, ${T.border} 0, ${T.border} 4px, transparent 4px, transparent 8px)` : undefined,
                  }}
                />
              )}
            </div>
            <div className="min-w-0 flex-1" style={{ paddingBottom: last ? (more ? 16 : 0) : 16 }}>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-start gap-1.5 [&::-webkit-details-marker]:hidden">
                  <CaretRight size={11} weight="bold" className="mt-[5px] shrink-0 transition-transform group-open:rotate-90" style={{ color: T.textMuted }} />
                  <span className="min-w-0 flex-1" style={{ ...TYPE.body, color: isWorking ? T.ai : T.textSecondary }}>
                    {isWorking ? step.doing ?? step.label : step.label}
                  </span>
                </summary>
                {(step.text || step.source) && (
                  <div className="flex flex-col gap-0.5 pl-[17px] pt-1">
                    {step.text && <span style={{ ...TYPE.body, color: T.text }}>{step.text}</span>}
                    {step.source && <span style={{ ...TYPE.label, color: T.textSecondary }}>{step.source}</span>}
                  </div>
                )}
              </details>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StageTimeline({ stages }: { stages: AgentRunStage[] }) {
  return (
    <ol className="m-0 flex list-none flex-col p-0" aria-label="What happened">
      {stages.map((s, i) => {
        const last = i === stages.length - 1;
        return (
          <li key={`${s.at}-${s.what}`} className="flex items-stretch" style={{ gap: 10 }}>
            <div className="flex shrink-0 flex-col items-center" style={{ width: 20 }}>
              <span
                className="flex shrink-0 items-center justify-center rounded-full"
                style={{ width: 20, height: 20, background: s.actorKind === "agent" ? T.aiWash : T.sunken, border: `1px solid ${s.actorKind === "agent" ? T.aiBorder : T.border}` }}
                aria-hidden="true"
              >
                {s.actorKind === "agent" ? <AiStar size={10} variant="small" /> : <User size={11} style={{ color: T.textSecondary }} />}
              </span>
              {!last && <span className="flex-1" style={{ width: 1, background: T.border, margin: "2px 0" }} />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5" style={{ paddingBottom: last ? 0 : 12 }}>
              <span className="flex flex-wrap items-baseline gap-x-1.5" style={TYPE.label}>
                <span style={{ fontWeight: 600, color: s.actorKind === "agent" ? T.ai : T.text }}>{s.actor}</span>
                <span style={{ color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{s.at}</span>
                {s.ref && <span style={{ color: T.textSecondary }}>· {s.ref}</span>}
              </span>
              <span style={{ ...TYPE.small, fontWeight: 500, color: T.text }}>{s.what}</span>
              {s.detail && <span style={{ ...TYPE.label, color: T.textSecondary }}>{s.detail}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function OutcomeIcon({ state }: { state: AgentRunOutcome["state"] }) {
  if (state === "wrote") return <CheckCircle size={15} weight="fill" className="shrink-0" style={{ color: T.successMark }} />;
  if (state === "open") return <Circle size={14} weight="duotone" className="shrink-0" style={{ color: T.warningMark }} />;
  return <AiStar size={15} variant="small" className="shrink-0" />;
}

export function AgentRunOutcomeCard({ outcome, variant = "tint" }: { outcome: AgentRunOutcome; variant?: "tint" | "outlined" }) {
  return (
    <div
      className="flex flex-col gap-2.5 rounded-[12px] p-3.5"
      style={{
        background: T.aiWash,
        border: variant === "outlined" ? `1px solid ${T.aiBorder}` : undefined,
        boxShadow: variant === "tint" ? "0 0 0 1px color-mix(in oklab, var(--foreground) 10%, transparent), 0 1px 4px rgba(0,0,0,0.08)" : undefined,
      }}
    >
      <span className="flex items-start gap-2">
        <span className="mt-[3px]"><OutcomeIcon state={outcome.state} /></span>
        <span style={{ ...TYPE.bodyMedium, lineHeight: "20px", color: T.ai }}>{outcome.title}</span>
      </span>
      {outcome.lines?.map((l) => (
        <p key={l} className="m-0" style={{ ...TYPE.body, color: T.text }}>{l}</p>
      ))}
      {outcome.tiles && outcome.tiles.length > 0 && (
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(outcome.tiles.length, 3)}, minmax(0, 1fr))` }}>
          {outcome.tiles.map((x) => (
            <div key={x.label} className="flex min-w-0 flex-col rounded-[8px] px-2.5 py-2" style={{ background: T.surface }}>
              <span className="truncate" style={{ fontSize: 16, lineHeight: "22px", fontWeight: 600, fontVariantNumeric: "tabular-nums", color: x.tone === "behind" ? T.warning : x.tone === "good" ? T.success : T.text }}>
                {x.value}
              </span>
              <span style={{ ...TYPE.label, color: T.textSecondary }}>{x.label}</span>
            </div>
          ))}
        </div>
      )}
      {outcome.checks && outcome.checks.length > 0 && (
        <ul className="m-0 flex list-none flex-col overflow-hidden rounded-[8px] p-0" style={{ background: T.surface }}>
          {outcome.checks.map((x, i) => (
            <li key={x.text} className="flex items-start gap-2 px-2.5 py-1.5" style={{ fontSize: 12.5, lineHeight: "18px", color: T.text, borderTop: i ? `1px solid ${T.borderSubtle}` : undefined }}>
              {x.state === "pass" ? (
                <CheckCircle size={14} weight="fill" className="mt-0.5 shrink-0" style={{ color: T.successMark }} aria-label="Passed" />
              ) : x.state === "fail" ? (
                <XCircle size={14} weight="fill" className="mt-0.5 shrink-0" style={{ color: T.dangerMark }} aria-label="Failed" />
              ) : (
                <MinusCircle size={14} className="mt-0.5 shrink-0" style={{ color: T.textMuted }} aria-label="Not checked" />
              )}
              <span>{x.text}</span>
            </li>
          ))}
        </ul>
      )}
      {outcome.changes && outcome.changes.length > 0 && (
        <div className="overflow-hidden rounded-[8px]" style={{ background: T.surface }}>
          <table className="w-full border-collapse" style={TYPE.label}>
            <thead>
              <tr style={{ color: T.textSecondary }}>
                <th className="px-2.5 py-1.5 text-left font-medium">Changed</th>
                <th className="px-2.5 py-1.5 text-right font-medium">Was</th>
                <th className="px-2.5 py-1.5 text-right font-medium">Now</th>
              </tr>
            </thead>
            <tbody>
              {outcome.changes.map((c) => (
                <tr key={c.label} style={{ borderTop: `1px solid ${T.borderSubtle}` }}>
                  <td className="px-2.5 py-1.5" style={{ color: T.text }}>{c.label}</td>
                  <td className="px-2.5 py-1.5 text-right line-through" style={{ color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{c.was}</td>
                  <td className="px-2.5 py-1.5 text-right" style={{ color: T.text, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{c.now}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {outcome.links && outcome.links.length > 0 && <AgentFollowUpChips variant="links" items={outcome.links} />}
      {outcome.source && <p className="m-0" style={{ ...TYPE.label, color: T.textSecondary }}>{outcome.source}</p>}
    </div>
  );
}

export function AgentRunCard({ agentName, intro, steps, working, stages, outcome, prompts, onPrompt, variant = "tint" }: AgentRunCardProps) {
  const [showStages, setShowStages] = useState(true);
  return (
    <div className="flex min-w-0 flex-col" style={{ gap: 12 }}>
      {(agentName || intro) && (
        <div className="flex flex-col gap-1">
          {agentName && <AgentNameLine agentName={agentName} />}
          {intro && <p className="m-0" style={{ ...TYPE.body, color: T.text }}>{intro}</p>}
        </div>
      )}
      {steps && steps.length > 0 && <StepList steps={steps} working={working} />}
      {stages && stages.length > 0 && (
        <div className="flex flex-col gap-2">
          <button type="button" onClick={() => setShowStages((v) => !v)} aria-expanded={showStages} className="flex items-center gap-1 self-start" style={{ ...TYPE.label, color: T.textSecondary }}>
            <CaretRight size={11} weight="bold" style={{ transform: showStages ? "rotate(90deg)" : undefined, transition: "transform 150ms" }} />
            {`The route it ran · ${stages.length} stages`}
          </button>
          {showStages && <StageTimeline stages={stages} />}
        </div>
      )}
      {working === undefined && outcome && <AgentRunOutcomeCard outcome={outcome} variant={variant} />}
      {working === undefined && prompts && prompts.length > 0 && <AgentFollowUpChips items={prompts} onSelect={onPrompt} />}
    </div>
  );
}

/** The open item an outcome hands back, in amber (the portal's AttentionList header). */
export function AgentAttentionNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="m-0 flex items-start gap-2 rounded-[10px] p-2.5" style={{ ...TYPE.small, color: TONE.warning.fg, background: TONE.warning.bg }}>
      <WarningCircle size={16} weight="duotone" className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
