"use client";

/* DS port of the W&B services AgentSidePanel (wbservices-portal src/app/(portal)/planning/_components/AgentSidePanel.tsx,
   Figma 740-35765): the agent's overnight summary — the AI star and "Iris Summary", a line on what it reviewed, then
   count rows ("17 Exceptions need you · 10 Critical · 40 High"), each opening its list. Also usable as an answer card in
   the chat. The portal's lilac-to-white gradient becomes the AI wash fading to the card colour, so it holds in dark. */

import type { ReactNode } from "react";
import { ArrowSquareOut } from "@phosphor-icons/react";
import { AiStar } from "../../AiStar";
import { T, TYPE, type AgentTone, TONE } from "./shared";

export interface AgentSummaryItem {
  count: number | string;
  /** Tints the number (danger for critical). */
  tone?: AgentTone;
  label: ReactNode;
  sublabel?: ReactNode;
  /** Shows the link-out icon (the row leaves the page). */
  external?: boolean;
  onClick?: () => void;
}

export interface AgentSummaryCardProps {
  heading?: string;
  subheading?: ReactNode;
  items: AgentSummaryItem[];
}

export function AgentSummaryCard({ heading = "Iris Summary", subheading, items }: AgentSummaryCardProps) {
  return (
    <aside
      aria-label={heading}
      className="flex w-full flex-col overflow-hidden rounded-[12px]"
      style={{ gap: 8, background: `linear-gradient(150deg, ${T.aiWash} 5%, var(--card) 40%)`, boxShadow: "0 0 1px rgba(0,0,0,0.25), 0 1px 4px rgba(0,0,0,0.06)", border: `1px solid ${T.borderSubtle}` }}
    >
      <div className="flex w-full shrink-0 items-center" style={{ padding: "12px 16px 0", gap: 8 }}>
        <AiStar size={18} variant="small" className="shrink-0" />
        <div className="flex flex-col">
          <h3 className="m-0 whitespace-nowrap" style={{ ...TYPE.bodyMedium, color: T.text }}>{heading}</h3>
          {subheading && <span style={{ ...TYPE.label, color: T.textSecondary }}>{subheading}</span>}
        </div>
      </div>
      <ul className="m-0 flex w-full list-none flex-col p-0">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          const content = (
            <>
              <span className="shrink-0" style={{ fontSize: 14, lineHeight: "22px", fontWeight: 600, color: item.tone ? TONE[item.tone].fg : T.text, fontVariantNumeric: "tabular-nums" }}>{item.count}</span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="flex items-center" style={{ gap: 4 }}>
                  <span style={{ ...TYPE.body, color: T.text }}>{item.label}</span>
                  {item.external && <ArrowSquareOut size={14} className="shrink-0" aria-hidden="true" style={{ color: T.link }} />}
                </span>
                {item.sublabel && <span style={{ ...TYPE.label, color: T.textSecondary }}>{item.sublabel}</span>}
              </span>
            </>
          );
          const rowStyle = { display: "flex", alignItems: "flex-start", gap: 8, padding: "12px 16px", width: "100%", borderBottom: last ? undefined : `1px solid ${T.borderSubtle}`, textAlign: "left" as const };
          return (
            <li key={i}>
              {item.onClick ? (
                <button type="button" onClick={item.onClick} className="transition-colors hover:bg-[var(--muted)]" style={rowStyle}>
                  {content}
                </button>
              ) : (
                <div style={rowStyle}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
