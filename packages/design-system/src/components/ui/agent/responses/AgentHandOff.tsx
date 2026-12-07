"use client";

/**
 * The agent passing a case to a person: who now owns it, why the agent stopped, what it already did, and the way in.
 * Built from the supply-chain portal's hand-off moments (demo @ ff3f33c): TaskRun's HandOffRow (the next move, a way in,
 * a way back) and the run outcome that leaves a case "open" with a person, and the escalation draft ("Escalate a level").
 */
import type { ReactNode } from "react";
import { ArrowRight, UserSwitch } from "@phosphor-icons/react";
import { Button } from "../../../Button";
import { T, TYPE } from "./shared";

export interface AgentHandOffProps {
  agentName: string;
  /** The person (or team) it goes to, and their role. */
  to: string;
  role?: string;
  /** Why the agent stopped: the one line the person needs. */
  reason: ReactNode;
  /** What the agent already did, as short lines. */
  done?: string[];
  /** The way in, e.g. "Open PO-4471". */
  actionLabel?: string;
  onAction?: () => void;
  /** A way back, e.g. "Take it back". */
  undoLabel?: string;
  onUndo?: () => void;
}

export function AgentHandOff({ agentName, to, role, reason, done = [], actionLabel, onAction, undoLabel, onUndo }: AgentHandOffProps) {
  const initials = to.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="flex flex-col gap-3 rounded-[12px] p-4" style={{ background: T.surface, border: `1px solid ${T.border}` }}>
      <div className="flex items-center gap-2" style={{ ...TYPE.label, color: T.textSecondary }}>
        <UserSwitch size={14} aria-hidden="true" />
        {agentName} handed this to a person
      </div>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full" style={{ ...TYPE.label, fontWeight: 600, color: T.text, background: T.sunken, border: `1px solid ${T.border}` }}>{initials}</span>
        <div className="flex min-w-0 flex-col">
          <span style={{ ...TYPE.bodyMedium, color: T.text }}>{to}</span>
          {role && <span style={{ ...TYPE.label, color: T.textSecondary }}>{role}</span>}
        </div>
      </div>
      <p style={{ ...TYPE.body, color: T.text }}>{reason}</p>
      {done.length > 0 && (
        <ul className="flex flex-col gap-1 pl-4" style={{ ...TYPE.small, color: T.textSecondary, listStyle: "disc" }}>
          {done.map((d) => <li key={d}>{d}</li>)}
        </ul>
      )}
      {(actionLabel || undoLabel) && (
        <div className="flex items-center gap-2">
          {actionLabel && <Button variant="outline" size="sm" onClick={onAction}>{actionLabel}<ArrowRight size={14} aria-hidden="true" /></Button>}
          {undoLabel && <Button variant="ghost" size="sm" onClick={onUndo}>{undoLabel}</Button>}
        </div>
      )}
    </div>
  );
}
