"use client";

/* DS port of the supply-chain CallCard (src/components/chat/CallCard.tsx): the call the agent placed, as a recording.
   Header (who, number, when, duration), the waveform drawn as geometry, and the transcript turn by turn behind a
   "Read transcript · n turns" toggle. The portal animates a live call over Twilio and plays real audio where a file is
   attached; here `status` sets the state (live / ended / failed) and nothing runs on a timer, so it renders the same
   every time. `canHangUp` + `onHangUp` draw the outlined End call control the portal shows on a live leg. */

import { useState } from "react";
import { CaretDown, Phone, PhoneDisconnect } from "@phosphor-icons/react";
import { T, TYPE } from "./shared";

export interface AgentCallTurn {
  speaker: string;
  text: string;
}

export interface AgentCallCardProps {
  with: string;
  number?: string;
  when?: string;
  duration?: string;
  /** e.g. "Answered", "No answer · voicemail left". */
  outcome?: string;
  turns: AgentCallTurn[];
  status?: "live" | "ended" | "failed";
  /** Transcript open on first render (a live call shows it; a past one starts closed). */
  defaultOpen?: boolean;
  /** The turn being spoken (highlighted). */
  speaking?: number;
  canHangUp?: boolean;
  onHangUp?: () => void;
}

/* A fixed waveform, so the card is deterministic. */
const BARS = [0.35, 0.6, 0.45, 0.8, 0.55, 0.3, 0.7, 0.9, 0.5, 0.4, 0.65, 0.85, 0.45, 0.3, 0.6, 0.75, 0.5, 0.35, 0.55, 0.8, 0.6, 0.4, 0.7, 0.5, 0.3, 0.45, 0.65, 0.55, 0.35, 0.5];

export function AgentCallCard({ with: who, number, when, duration, outcome, turns, status = "ended", defaultOpen, speaking, canHangUp, onHangUp }: AgentCallCardProps) {
  const [open, setOpen] = useState(defaultOpen ?? status === "live");
  const failed = status === "failed";
  return (
    <div className="flex w-full shrink-0 flex-col gap-2.5 rounded-[12px] px-3 py-2.5" style={{ background: T.surface, border: `1px solid ${T.border}`, boxShadow: T.shadow }}>
      <div className="flex items-start justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5">
          <Phone size={13} weight="fill" className="shrink-0" style={{ color: failed ? T.dangerMark : T.aiMark }} />
          <span className="flex min-w-0 flex-col">
            <span className="truncate" style={{ ...TYPE.bodyMedium, color: T.text }}>{who}</span>
            {number && <span className="truncate" style={{ ...TYPE.label, color: T.textSecondary }}>{number}</span>}
          </span>
        </span>
        <span className="shrink-0 text-right" style={{ ...TYPE.label, color: T.textSecondary }}>
          {status === "live" ? "On the call" : failed ? "Call failed" : [when, duration].filter(Boolean).join(" · ")}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span
          aria-label={failed ? `Call with ${who} ended` : status === "live" ? `On a call with ${who}` : `Recording of the call with ${who}`}
          className="flex shrink-0 items-center justify-center rounded-full"
          style={{ width: 26, height: 26, background: failed ? T.dangerWash : T.aiWash }}
        >
          <span className="block rounded-full" style={{ width: 9, height: 9, background: failed ? T.dangerMark : T.aiMark, animation: status === "live" ? "chat-typing 1.2s infinite ease-in-out" : undefined }} />
        </span>
        <span className="flex min-w-0 flex-1 items-center" style={{ gap: 2, height: 24 }} aria-hidden="true">
          {BARS.map((h, i) => (
            <span key={i} className="flex-1 rounded-full" style={{ height: failed ? 2 : Math.round(h * 24), minWidth: 2, background: failed ? T.border : T.aiMark }} />
          ))}
        </span>
      </div>

      {outcome && <span style={{ ...TYPE.label, color: failed ? T.danger : T.textSecondary }}>{outcome}</span>}

      {status === "live" && canHangUp && (
        <button
          type="button"
          onClick={onHangUp}
          aria-label={`End the call with ${who}`}
          className="flex items-center gap-1.5 self-start rounded-[8px] px-2.5 py-1"
          style={{ border: `1px solid ${T.dangerMark}`, color: T.danger, background: "transparent" }}
        >
          <PhoneDisconnect size={13} weight="fill" className="shrink-0" />
          <span style={{ ...TYPE.label, fontWeight: 500 }}>End call</span>
        </button>
      )}

      {turns.length > 0 && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-1 self-start" style={{ color: T.textSecondary }}>
          <span style={TYPE.label}>{open ? "Hide transcript" : `Read transcript · ${turns.length} turns`}</span>
          <CaretDown size={11} weight="bold" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.15s ease-out" }} />
        </button>
      )}

      <div className="flex flex-col gap-1.5" hidden={!open}>
        {turns.map((t, i) => {
          const now = i === speaking;
          return (
            <p
              key={`${i}-${t.text}`}
              className="m-0"
              aria-current={now ? "true" : undefined}
              style={{ ...TYPE.body, color: now ? T.text : T.textSecondary, margin: "0 -6px", padding: "1px 6px", borderRadius: 6, background: now ? T.aiWash : undefined }}
            >
              <span style={{ color: T.text, fontWeight: 500 }}>{t.speaker}</span>
              {"  "}
              {t.text}
            </p>
          );
        })}
      </div>
    </div>
  );
}
