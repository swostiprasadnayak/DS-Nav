"use client";

import type { ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import { CopyButton } from "../../CopyButton";
import { TextLinkButton } from "../../TextLinkButton";

/** `danger`: a fact that needs action (overdue, short). */
export type InfoRowTone = "default" | "danger";

export interface InfoRow {
  label: string;
  value: string | ReactNode;
  /** Optional Phosphor icon on the left */
  icon?: Icon;
  /** Make value a clickable link */
  link?: boolean;
  href?: string;
  /** The exact text a copy button after the value puts on the clipboard. Omit for no copy button. */
  copyValue?: string;
  /** Where the value came from, in a few words ("From the supplier's email"). One grey line under the value. */
  source?: string;
  /** `danger` draws a plain value in the danger colour. Default `default`. */
  tone?: InfoRowTone;
  /** Opens where the fact is detailed; the value becomes a link-styled button. */
  onSelect?: () => void;
}

/**
 * How each row is laid out.
 *   inline  — label left, value right, one ruled row per fact (default).
 *   stacked — label over value, in a grid of `columns`. Long values wrap in their own column.
 */
export type InfoGridLayout = "inline" | "stacked";

/** Columns in the stacked layout. */
export type InfoGridColumns = 1 | 2 | 3 | 4;

export interface PanelInfoGridProps {
  title: string;
  rows: InfoRow[];
  /** `stacked` puts each label over its value, in a grid. Default `inline`. */
  layout?: InfoGridLayout;
  /** Stacked layout only: how many facts sit side by side. Default 2. */
  columns?: InfoGridColumns;
}

/** "Order number" → "order number", "PO" stays "PO": the copy button's name reads as a phrase. */
function copyName(label: string): string {
  const isAcronym = label.length > 1 && label[1] === label[1].toUpperCase() && label[1] !== label[1].toLowerCase();
  return isAcronym ? label : label.charAt(0).toLowerCase() + label.slice(1);
}

function hasRecordExtras(row: InfoRow): boolean {
  return row.copyValue != null || row.source != null || row.tone === "danger" || row.onSelect != null;
}

/** The value with its link, danger tone and copy button. */
function InfoValue({ row, layout }: { row: InfoRow; layout: InfoGridLayout }) {
  const isDanger = row.tone === "danger";
  /* The inline layout keeps the link colour its other rows already use. */
  const linkColor = layout === "stacked" ? "var(--text-link)" : "var(--text-accent-dark)";
  let value: ReactNode;
  if (row.onSelect) {
    value = (
      <TextLinkButton
        isTruncated={false}
        className="ds-info-grid__value text-left [overflow-wrap:anywhere]"
        style={{ color: linkColor }}
        onClick={(event) => {
          event.stopPropagation();
          row.onSelect?.();
        }}
      >
        {row.value}
      </TextLinkButton>
    );
  } else if (row.link && row.href) {
    value = (
      <a
        href={row.href}
        className="ds-info-grid__value min-w-0 text-[14px] font-medium no-underline hover:underline [overflow-wrap:anywhere]"
        style={{ color: linkColor }}
      >
        {row.value}
      </a>
    );
  } else {
    value = (
      <span
        className="ds-info-grid__value min-w-0 text-[14px] font-medium [overflow-wrap:anywhere]"
        style={{ color: isDanger ? "var(--pill-danger-fg)" : "var(--text-primary)" }}
      >
        {row.value}
      </span>
    );
  }
  return (
    <span className={layout === "inline" ? "flex min-w-0 items-start justify-end gap-2 text-right" : "flex min-w-0 items-start gap-2"}>
      {value}
      {row.copyValue != null && <CopyButton value={row.copyValue} label={copyName(row.label)} size="md" />}
    </span>
  );
}

function InfoSource({ source }: { source: string }) {
  return (
    <span
      className="ds-info-grid__source block truncate text-[12px] leading-[18px] text-[var(--text-secondary)]"
      title={source}
    >
      {source}
    </span>
  );
}

export function PanelInfoGrid({ title, rows, layout = "inline", columns = 2 }: PanelInfoGridProps) {
  if (layout === "stacked") {
    return (
      <div className="flex flex-col gap-2">
        <span className="text-[14px] font-medium text-[var(--text-primary)]">{title}</span>
        <dl
          className="ds-info-grid ds-info-grid--stacked m-0 grid gap-x-6 gap-y-4 rounded-xl p-4"
          style={{ background: "var(--surface-raised)", gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {rows.map((row, idx) => {
            const IconComp = row.icon;
            return (
              <div key={idx} className="ds-info-grid__item flex min-w-0 flex-col gap-1">
                <dt className="ds-info-grid__label flex min-w-0 items-center gap-1.5 text-[13px] text-[var(--text-secondary)]">
                  {IconComp && <IconComp size={14} weight="bold" className="shrink-0" aria-hidden="true" />}
                  <span className="truncate">{row.label}</span>
                </dt>
                <dd className="m-0 flex min-w-0 flex-col">
                  <InfoValue row={row} layout="stacked" />
                  {row.source && <InfoSource source={row.source} />}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-medium text-[var(--text-primary)]">{title}</span>
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--surface-raised)" }}>
        {rows.map((row, idx) => {
          const IconComp = row.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: idx < rows.length - 1 ? "1px solid var(--border-default)" : "none" }}
            >
              <div className="flex items-center gap-2">
                {IconComp && <IconComp size={14} weight="bold" className="text-[var(--text-secondary)] shrink-0" />}
                <span className="text-[13px] text-[var(--text-secondary)]">{row.label}</span>
              </div>
              {hasRecordExtras(row) ? (
                <div className="flex min-w-0 flex-col items-end">
                  <InfoValue row={row} layout="inline" />
                  {row.source && <InfoSource source={row.source} />}
                </div>
              ) : typeof row.value === "string" ? (
                row.link && row.href ? (
                  <a
                    href={row.href}
                    className="text-[14px] font-medium text-[var(--text-accent-dark)] hover:underline no-underline"
                  >
                    {row.value}
                  </a>
                ) : (
                  <span
                    className="text-[14px] font-medium text-right"
                    style={{ color: row.link ? "var(--text-accent-dark)" : "var(--text-primary)" }}
                  >
                    {row.value}
                  </span>
                )
              ) : (
                <div className="text-[14px] font-medium text-[var(--text-primary)] text-right">
                  {row.value}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
