"use client";

import { RadioButton } from "@phosphor-icons/react";
import { TimelineActivityList, type TimelineActivity } from "./TimelineActivity";

export interface TimelineMilestone {
  id: string;
  label: string;
  status: "completed" | "active" | "pending";
  date?: string;
  events: { type: string; date: string; severity: "info" | "warning" | "critical"; note?: string; resolved?: boolean }[];
  /** A grey note line under the date, on any row (issue notes still come from `events`). */
  note?: string;
}

export interface PanelTimelineProps {
  title?: string;
  /** Status milestones (a delivery's steps). Not shown when `activity` is set. */
  milestones?: TimelineMilestone[];
  /** Unique prefix for SVG gradient IDs to avoid collisions */
  idPrefix?: string;
  /**
   * An activity log instead of milestones: who did what, when. Each row has an actor (person, agent or system;
   * "You" with `isYou`), an optional note, record and tag; rows with a `day` are grouped under day headings.
   */
  activity?: TimelineActivity[];
  /** Activity only: entries are given oldest first; set to show the newest at the top. */
  newestFirst?: boolean;
  /** Activity only: show only this many rows. */
  limit?: number;
  /** Activity only: shown when `activity` is empty. */
  emptyText?: string;
}

/* Colours are tokens (--timeline-*): the light values are the ones this component hard-coded before. */
const C = {
  done: "var(--timeline-done)",
  doneEnd: "var(--timeline-done-end)",
  active: "var(--timeline-active)",
  warning: "var(--timeline-warning)",
  critical: "var(--timeline-critical)",
  criticalText: "var(--timeline-critical-text)",
  line: "var(--timeline-line)",
  nodeFill: "var(--card)",
} as const;

export function PanelTimeline({
  title = "Delivery Status",
  milestones = [],
  idPrefix = "ptl",
  activity,
  newestFirst,
  limit,
  emptyText,
}: PanelTimelineProps) {
  if (activity) {
    return (
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-medium text-[var(--text-primary)]">{title}</span>
        <TimelineActivityList entries={activity} label={title || "Activity"} newestFirst={newestFirst} limit={limit} emptyText={emptyText} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-medium text-[var(--text-primary)]">{title}</span>
      <div className="flex flex-col">
        {milestones.map((ms, idx) => {
          const isCompleted = ms.status === "completed";
          const isActive = ms.status === "active";
          const isPending = ms.status === "pending";
          const hasWarning = ms.events.some((e) => e.severity === "warning" && !e.resolved);
          const hasCritical = ms.events.some((e) => e.severity === "critical" && !e.resolved);
          const isLast = idx === milestones.length - 1;
          const nextCompleted = !isLast && milestones[idx + 1]?.status === "completed";
          const solidLine = isCompleted && (nextCompleted || milestones[idx + 1]?.status === "active");

          return (
            <div key={ms.id} className="flex items-stretch gap-3">
              {/* Icon + connecting line */}
              <div className="flex flex-col items-center" style={{ width: 20 }}>
                <div className="shrink-0 flex items-center justify-center" style={{ width: 20, height: 20 }}>
                  {isCompleted && !hasWarning && !hasCritical && (
                    <svg width={20} height={20} viewBox="0 0 256 256">
                      <defs>
                        <linearGradient id={`${idPrefix}-${idx}`} x1="0" y1="0" x2="256" y2="256" gradientUnits="userSpaceOnUse">
                          <stop style={{ stopColor: C.done }} />
                          <stop offset="1" style={{ stopColor: C.doneEnd }} />
                        </linearGradient>
                      </defs>
                      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" fill={`url(#${idPrefix}-${idx})`} />
                    </svg>
                  )}
                  {(isCompleted && (hasWarning || hasCritical)) && (
                    <RadioButton size={20} weight="fill" style={{ color: hasCritical ? C.critical : C.warning }} />
                  )}
                  {isActive && (hasCritical || hasWarning) && (
                    <RadioButton size={20} weight="fill" style={{ color: hasCritical ? C.critical : C.warning }} />
                  )}
                  {isActive && !hasCritical && !hasWarning && (
                    <svg width={20} height={20} viewBox="0 0 20 20">
                      <circle cx={10} cy={10} r={8} style={{ fill: C.active }} />
                      <circle cx={10} cy={10} r={3.5} style={{ fill: C.nodeFill }} />
                    </svg>
                  )}
                  {isPending && (
                    <svg width={20} height={20} viewBox="0 0 20 20">
                      <circle cx={10} cy={10} r={8} fill="none" strokeWidth={1.5} style={{ stroke: C.line }} />
                    </svg>
                  )}
                </div>
                {!isLast && (
                  <div
                    className="flex-1"
                    style={{
                      width: 1.5,
                      /* -2px runs the line into each circle's edge: the circles sit 2px inside their 20px box. */
                      marginTop: -2,
                      marginBottom: -2,
                      background: solidLine ? C.line : undefined,
                      backgroundImage: !solidLine ? `repeating-linear-gradient(180deg, ${C.line} 0, ${C.line} 4px, transparent 4px, transparent 8px)` : undefined,
                    }}
                  />
                )}
              </div>
              {/* Label + date + events */}
              <div className="flex flex-col pb-4">
                <span className="text-[13px] font-medium text-[var(--text-primary)]">{ms.label}</span>
                <span
                  className="text-[12px]"
                  style={{ color: hasCritical ? C.criticalText : hasWarning ? C.warning : "var(--text-secondary)" }}
                >
                  {ms.date?.replace(/,?\s*\d{4}/, "") ?? ""}
                </span>
                {ms.note && <span className="text-[12px] text-[var(--text-secondary)] mt-0.5">{ms.note}</span>}
                {(hasWarning || hasCritical) && ms.events.filter((e) => !e.resolved && e.type !== "cancelled").map((e, i) => (
                  <span key={i} className="text-[12px] font-medium mt-0.5" style={{ color: hasCritical ? C.criticalText : C.warning }}>
                    {e.note}
                  </span>
                ))}
                {ms.events.some((e) => e.type === "cancelled") && (
                  <div className="flex flex-col mt-1">
                    <span className="text-[13px] font-medium" style={{ color: C.criticalText }}>Order Cancelled</span>
                    <span className="text-[12px]" style={{ color: C.criticalText }}>{ms.date?.replace(/,?\s*\d{4}/, "") ?? ""}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
