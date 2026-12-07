"use client";

/* DS port of the supply-chain ClaimFlow (src/components/chat/ClaimFlow.tsx): the claim filed inside the chat, one card
   per step. Every card sits in the same shell (a grey title bar, ticked and dimmed once the flow has moved past it, so
   the transcript reads as history). Ported here: the shell, the "What went wrong" type picker, the "Review & submit"
   card (the agent's adjudication in the AI tint, the claim rows, the over-cap warning, the submit button) and the filed
   card. The order lookup, the count stepper and the photo dropzone stay in the portal (they need its order store and
   file upload). */

import type { ReactNode } from "react";
import { ArrowRight, Check, Warning } from "@phosphor-icons/react";
import { AiStar } from "../../AiStar";
import { Button } from "../../../Button";
import { KeyValueRows, T, TONE, TYPE } from "./shared";

export function AgentClaimStepCard({ title, spent, children }: { title: string; spent?: boolean; children: ReactNode }) {
  return (
    <div
      className="w-full shrink-0 overflow-hidden rounded-[12px]"
      style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow, opacity: spent ? 0.6 : 1 }}
    >
      <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: `1px solid ${T.borderSubtle}`, background: T.sunken }}>
        <span style={{ ...TYPE.label, color: T.textSecondary }}>{title}</span>
        {spent && <Check size={12} weight="bold" style={{ color: T.textSecondary }} aria-label="Done" />}
      </div>
      <div className="flex flex-col gap-2.5 px-3 py-3">{children}</div>
    </div>
  );
}

export interface AgentClaimType {
  value: string;
  label: string;
  description?: string;
}

export interface AgentClaimFlowProps {
  step: "type" | "review" | "filed";
  agentName?: string;
  /** Step "type": the kinds to pick from, and the one picked. */
  types?: AgentClaimType[];
  picked?: string;
  onPick?: (value: string) => void;
  /** Step "review": the agent's adjudication sentence and the claim rows. */
  assessment?: string;
  rows?: { label: string; value: string }[];
  overCap?: { title: string; description: string };
  submitLabel?: string;
  onSubmit?: () => void;
  /** Step "filed". */
  claimId?: string;
  filedTitle?: string;
  filedMessage?: string;
  onDone?: () => void;
  /** Greys the card once the flow has moved on. */
  spent?: boolean;
}

export function AgentClaimFlow(p: AgentClaimFlowProps) {
  if (p.step === "type") {
    return (
      <AgentClaimStepCard title="What went wrong" spent={p.spent}>
        <div className="flex flex-col gap-1.5" role="radiogroup" aria-label="What went wrong">
          {(p.types ?? []).map((t) => {
            const on = t.value === p.picked;
            return (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={p.spent}
                onClick={() => p.onPick?.(t.value)}
                className="flex flex-col gap-0.5 rounded-[8px] px-2.5 py-2 text-left transition-colors"
                style={{ border: `1px solid ${on ? T.aiMark : T.border}`, background: on ? T.aiWash : T.surface }}
              >
                <span style={{ ...TYPE.bodyMedium, color: T.text }}>{t.label}</span>
                {t.description && <span style={{ ...TYPE.label, color: T.textSecondary }}>{t.description}</span>}
              </button>
            );
          })}
        </div>
      </AgentClaimStepCard>
    );
  }
  if (p.step === "filed") {
    return (
      <AgentClaimStepCard title={p.claimId ?? "Filed"}>
        <span className="flex items-center gap-1.5">
          <Check size={14} weight="bold" style={{ color: T.success }} />
          <span style={{ ...TYPE.bodyMedium, color: T.text }}>{p.filedTitle}</span>
        </span>
        {p.filedMessage && <p className="m-0" style={{ ...TYPE.body, color: T.textSecondary }}>{p.filedMessage}</p>}
        <Button variant="outline" size="sm" fullWidth onClick={p.onDone}>
          Done
        </Button>
      </AgentClaimStepCard>
    );
  }
  return (
    <AgentClaimStepCard title="Review & submit" spent={p.spent}>
      {p.assessment && (
        <div className="flex flex-col gap-2 rounded-lg p-2.5" style={{ background: T.aiWash }}>
          <span className="flex items-center gap-1.5">
            <AiStar size={14} variant="small" />
            <span style={{ ...TYPE.label, color: T.text }}>{`${p.agentName ?? "The agent"} adjudicated this from the order and the receipt`}</span>
          </span>
          <p className="m-0" style={{ ...TYPE.body, color: T.text }}>{p.assessment}</p>
        </div>
      )}
      {p.rows && <KeyValueRows rows={p.rows} />}
      {p.overCap && (
        <div className="flex items-start gap-2 rounded-lg p-2.5" style={{ background: TONE.warning.bg, color: TONE.warning.fg }}>
          <Warning size={15} weight="fill" className="mt-0.5 shrink-0" />
          <span className="flex flex-col gap-0.5" style={TYPE.label}>
            <strong className="font-semibold">{p.overCap.title}</strong>
            {p.overCap.description}
          </span>
        </div>
      )}
      {!p.spent && (
        <Button variant="christy" size="sm" className="text-white" fullWidth iconLeft={<Check size={14} weight="bold" />} iconRight={undefined} onClick={p.onSubmit}>
          {p.submitLabel ?? "Submit"}
        </Button>
      )}
    </AgentClaimStepCard>
  );
}

/** The flow's Continue button, for callers who build their own middle steps in the shell. */
export function AgentClaimContinue({ onClick, label = "Continue", disabled }: { onClick?: () => void; label?: string; disabled?: boolean }) {
  return (
    <Button variant="christy" size="sm" className="text-white" fullWidth disabled={disabled} iconRight={<ArrowRight size={14} />} onClick={onClick}>
      {label}
    </Button>
  );
}
