"use client";

/* One row of "who did what, when": an actor ring on a hairline rail, then the actor, the time, the record it touched
   and an optional tag, over what happened and a note. Lifted from AgentRunCard's stage timeline so the agent's run
   record and a panel's activity log draw the same row (PanelTimeline `activity`, AgentRunCard `stages`).
   Behaviour follows the supply-chain ActivityTimeline: person, agent or system; "You" for the viewer's own rows; an
   optional tag on the row itself; oldest first unless asked; day groups when rows carry a `day`. */

import { useId } from "react";
import { Gear, User } from "@phosphor-icons/react";
import { AiStar } from "../AiStar";
import { AgentStatusChip, T, TYPE } from "../agent/responses/shared";

export type TimelineActorKind = "person" | "agent" | "system";

export interface TimelineActivity {
  /** Stable key. Defaults to `at` + `what`. */
  id?: string;
  /** When it happened: "09:40", "2h ago", "11 Aug 02:14". */
  at: string;
  /** Who acted: a person's name, an agent's name, or "System". */
  actor: string;
  /** Sets the ring: a person, the AI star for an agent, a gear for the system. */
  actorKind: TimelineActorKind;
  /** The viewer's own row: reads "You" instead of `actor`. */
  isYou?: boolean;
  /** What happened, in a few words. */
  what: string;
  /** A note line under it, e.g. the reason given. */
  note?: string;
  /** The record it touched, e.g. "PO-1001". */
  ref?: string;
  /** A short tag at the end of the actor line ("Simulated", "Auto"). */
  tag?: string;
  /** Day heading ("Today", "12 Mar"). Rows next to each other with the same day share one heading. */
  day?: string;
}

const MARK: Record<TimelineActorKind, { bg: string; border: string }> = {
  agent: { bg: T.aiWash, border: T.aiBorder },
  person: { bg: T.sunken, border: T.border },
  system: { bg: T.sunken, border: T.border },
};

function ActorMark({ kind }: { kind: TimelineActorKind }) {
  if (kind === "agent") return <AiStar size={10} variant="small" />;
  if (kind === "system") return <Gear size={11} style={{ color: T.textSecondary }} />;
  return <User size={11} style={{ color: T.textSecondary }} />;
}

export function TimelineActivityRow({ entry, isLast }: { entry: TimelineActivity; isLast: boolean }) {
  const mark = MARK[entry.actorKind] ?? MARK.person;
  return (
    <li className="flex items-stretch" style={{ gap: 10 }}>
      <div className="flex shrink-0 flex-col items-center" style={{ width: 20 }}>
        <span
          className="flex shrink-0 items-center justify-center rounded-full"
          style={{ width: 20, height: 20, background: mark.bg, border: `1px solid ${mark.border}` }}
          aria-hidden="true"
        >
          <ActorMark kind={entry.actorKind} />
        </span>
        {!isLast && <span className="flex-1" style={{ width: 1, background: T.border, margin: "2px 0" }} />}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5" style={{ paddingBottom: isLast ? 0 : 12 }}>
        <span className="flex flex-wrap items-baseline gap-x-1.5" style={TYPE.label}>
          <span style={{ fontWeight: 600, color: entry.actorKind === "agent" ? T.ai : T.text }}>{entry.isYou ? "You" : entry.actor}</span>
          <span style={{ color: T.textSecondary, fontVariantNumeric: "tabular-nums" }}>{entry.at}</span>
          {entry.ref && <span style={{ color: T.textSecondary }}>· {entry.ref}</span>}
          {entry.tag && (
            <span className="self-center">
              <AgentStatusChip tone="neutral">{entry.tag}</AgentStatusChip>
            </span>
          )}
        </span>
        <span style={{ ...TYPE.small, fontWeight: 500, color: T.text }}>{entry.what}</span>
        {entry.note && <span style={{ ...TYPE.label, color: T.textSecondary }}>{entry.note}</span>}
      </div>
    </li>
  );
}

export interface TimelineActivityListProps {
  entries: TimelineActivity[];
  /** Names the list for screen readers when there are no day groups. */
  label?: string;
  /** Entries are given oldest first; set to show the newest at the top. */
  newestFirst?: boolean;
  /** Show only this many, from the top after ordering. */
  limit?: number;
  /** Shown when there are no entries. */
  emptyText?: string;
}

const keyOf = (e: TimelineActivity) => e.id ?? `${e.at}-${e.what}`;

/** The rows as one list, or as day groups (a heading over each run of rows with the same `day`). */
export function TimelineActivityList({ entries, label, newestFirst = false, limit, emptyText = "No activity yet." }: TimelineActivityListProps) {
  const groupId = useId();
  const ordered = newestFirst ? [...entries].reverse() : entries;
  const shown = limit !== undefined ? ordered.slice(0, Math.max(0, limit)) : ordered;

  if (shown.length === 0) {
    return <p className="m-0" style={{ ...TYPE.small, color: T.textSecondary }}>{emptyText}</p>;
  }

  if (!shown.some((e) => e.day)) {
    return (
      <ol className="m-0 flex list-none flex-col p-0" aria-label={label}>
        {shown.map((e, i) => (
          <TimelineActivityRow key={keyOf(e)} entry={e} isLast={i === shown.length - 1} />
        ))}
      </ol>
    );
  }

  const groups: { day: string; rows: TimelineActivity[] }[] = [];
  for (const e of shown) {
    const day = e.day ?? "";
    const last = groups[groups.length - 1];
    if (last && last.day === day) last.rows.push(e);
    else groups.push({ day, rows: [e] });
  }

  return (
    <div className="flex flex-col" style={{ gap: 12 }} aria-label={label} role={label ? "group" : undefined}>
      {groups.map((g, gi) => {
        const headingId = `${groupId}-day-${gi}`;
        return (
          <div key={`${g.day}-${gi}`} role="group" aria-labelledby={g.day ? headingId : undefined} className="flex flex-col" style={{ gap: 8 }}>
            {g.day && (
              <span id={headingId} style={{ ...TYPE.label, fontWeight: 500, color: T.textSecondary }}>
                {g.day}
              </span>
            )}
            <ol className="m-0 flex list-none flex-col p-0">
              {g.rows.map((e, i) => (
                <TimelineActivityRow key={keyOf(e)} entry={e} isLast={i === g.rows.length - 1} />
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
