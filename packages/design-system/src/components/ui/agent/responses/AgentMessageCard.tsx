"use client";

/* DS port of the supply-chain MessageCard (src/components/chat/MessageCard.tsx): the message the agent sent, written
   out so the reader can check it — recipient, subject, the lines, the options side by side, and the Sent stamp. The
   portal composes it line by line over 4.2s; here `status` says composing or sent and `shown` (optional) caps how many
   beats (lines then options) are on screen, so a caller can pace it and stories stay still.

   `variant="draft"` is the Baladna MailDraft / Allison draft shape: To / Cc / Subject / body with Send and Discard, and
   the "AI draft — review before sending" badge. */

import { Check, PaperPlaneTilt } from "@phosphor-icons/react";
import { Button } from "../../../Button";
import { T, TYPE } from "./shared";

export interface AgentMessageCardProps {
  to: string;
  address?: string;
  cc?: string;
  subject: string;
  lines: string[];
  options?: { label: string; detail: string }[];
  when?: string;
  status?: "composing" | "sent";
  /** How many beats (lines, then options) are shown. Defaults to all. */
  shown?: number;
  variant?: "sent" | "draft";
  onSend?: () => void;
  onDiscard?: () => void;
}

export function AgentMessageCard({ to, address, cc, subject, lines, options, when, status = "sent", shown, variant = "sent", onSend, onDiscard }: AgentMessageCardProps) {
  const beats = lines.length + (options?.length ?? 0);
  const n = shown ?? beats;
  const bodyShown = Math.min(lines.length, n);
  const optsShown = Math.max(0, n - lines.length);
  const sent = status === "sent";

  if (variant === "draft") {
    return (
      <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-[12px]" style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
        <div className="flex flex-col gap-1 px-3 py-2.5" style={{ borderBottom: `1px solid ${T.borderSubtle}` }}>
          <span className="mb-1 inline-flex w-fit items-center gap-1 rounded-md px-2 py-0.5" style={{ ...TYPE.micro, fontWeight: 600, color: T.ai, background: T.aiWash, border: `1px solid ${T.aiBorder}` }}>
            ✎ AI draft — review before sending
          </span>
          {[
            ["To", to],
            ["Cc", cc],
            ["Subject", subject],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <span key={k} className="flex gap-2" style={TYPE.label}>
                <span className="w-12 shrink-0" style={{ color: T.textSecondary }}>{k}</span>
                <span className="min-w-0" style={{ color: T.text, fontWeight: k === "Subject" ? 500 : 400 }}>{v}</span>
              </span>
            ))}
        </div>
        <div className="flex flex-col gap-2 px-3 py-2.5">
          {lines.map((l, i) => (
            <p key={i} className="m-0 whitespace-pre-line" style={{ ...TYPE.small, color: T.text }}>{l}</p>
          ))}
        </div>
        {(onSend || onDiscard) && (
          <div className="flex justify-end gap-2 px-3 pb-3">
            {onDiscard && <Button variant="outline" size="sm" onClick={onDiscard}>Discard</Button>}
            {onSend && <Button variant="christy" size="sm" className="text-white" iconLeft={<PaperPlaneTilt size={13} weight="fill" />} onClick={onSend}>Send</Button>}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex w-full shrink-0 flex-col gap-2.5 rounded-[12px] px-3 py-2.5" style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          <PaperPlaneTilt size={13} weight="fill" className="shrink-0" style={{ color: T.aiMark }} />
          <span className="truncate" style={{ ...TYPE.bodyMedium, color: T.text }}>{to}</span>
        </span>
        <span className="shrink-0" style={{ ...TYPE.label, color: T.textSecondary }}>
          {sent ? (
            <span className="flex items-center gap-1">
              <Check size={11} weight="bold" />
              Sent
            </span>
          ) : (
            "Composing…"
          )}
        </span>
      </div>
      <span style={{ ...TYPE.bodyMedium, color: T.text }}>{subject}</span>
      <div className="flex flex-col gap-1.5">
        {lines.slice(0, bodyShown).map((l) => (
          <p key={l} className="m-0" style={{ ...TYPE.body, color: T.textSecondary }}>{l}</p>
        ))}
      </div>
      {options && optsShown > 0 && (
        <div className="flex flex-col overflow-hidden rounded-[8px]" style={{ border: `1px solid ${T.borderSubtle}` }}>
          {options.slice(0, optsShown).map((o, i) => (
            <div key={o.label} className="flex flex-col gap-0.5 px-2.5 py-2" style={{ borderTop: i === 0 ? undefined : `1px solid ${T.borderSubtle}` }}>
              <span style={{ ...TYPE.bodyMedium, color: T.text }}>{o.label}</span>
              <span style={{ ...TYPE.label, color: T.textSecondary }}>{o.detail}</span>
            </div>
          ))}
        </div>
      )}
      {(address || when) && (
        <span style={{ ...TYPE.label, color: T.textSecondary }}>{sent ? [when, address].filter(Boolean).join(" · ") : address}</span>
      )}
    </div>
  );
}
