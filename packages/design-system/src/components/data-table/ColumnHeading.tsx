"use client";

import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, CaretDown, CaretUp, CaretUpDown } from "@phosphor-icons/react";
import { Tooltip } from "../Tooltip";
import type { ColumnHeaderTooltip, SortState } from "./types";

/** Gap (px) between a rich heading's icon, label and sort icon. */
const HEADING_GAP = 4;
/** A two-line heading's sort arrows are the small pair; a one-line heading keeps the 14px caret. */
const SUB_LABEL_SORT_ICON_SIZE = 12;
const SORT_CARET_SIZE = 14;
/** An idle sort arrow beside a two-line heading — lighter than the secondary ink. */
const IDLE_SUB_LABEL_SORT_ICON_COLOR = "var(--data-table-sort-idle-color, #a1a1aa)";

export interface ColumnHeadingProps {
  label: string;
  subLabel?: string;
  tooltip?: ColumnHeaderTooltip;
  icon?: ReactNode;
  /** The column's sort token, or undefined when the column does not sort. */
  sortField?: string;
  sort: SortState;
  caretSide: "trailing" | "leading";
}

function HeadingSortIcon({
  sortField,
  sort,
  hasSubLabel,
  isLeading,
}: {
  sortField: string;
  sort: SortState;
  hasSubLabel: boolean;
  isLeading: boolean;
}) {
  const isSortedHere = sort.field === sortField;
  const isAscending = sort.dir === "asc";
  // A leading icon keeps 4px of its own beside the gap — the spacing the
  // right-aligned headings it reproduces have always had.
  const leadingSpacing = isLeading ? { marginRight: HEADING_GAP } : null;
  if (hasSubLabel) {
    const SortArrow = isSortedHere ? (isAscending ? ArrowUp : ArrowDown) : CaretUpDown;
    return (
      <SortArrow
        size={SUB_LABEL_SORT_ICON_SIZE}
        weight="bold"
        aria-hidden="true"
        style={{
          color: isSortedHere ? "var(--text-primary)" : IDLE_SUB_LABEL_SORT_ICON_COLOR,
          flexShrink: 0,
          ...leadingSpacing,
        }}
      />
    );
  }
  const SortCaret = isSortedHere ? (isAscending ? CaretUp : CaretDown) : CaretUpDown;
  return (
    <SortCaret
      size={SORT_CARET_SIZE}
      weight="bold"
      aria-hidden="true"
      className={isSortedHere ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}
      style={leadingSpacing ?? undefined}
    />
  );
}

/**
 * A column heading with more than a label: a smaller line under it, a hover
 * tooltip naming the figure, and/or a leading icon — the sort icon drawn to
 * match. Rendered by `DataTable` from `Column.subLabel` / `headerTooltip` /
 * `headerIcon`; the `<th>` still owns the sort click.
 */
export function ColumnHeading({ label, subLabel, tooltip, icon, sortField, sort, caretSide }: ColumnHeadingProps) {
  const isSortable = sortField != null;
  const hasSubLabel = subLabel != null;

  // An icon-only heading is one 18px line, laid out as a block row.
  if (icon != null && !hasSubLabel && tooltip == null) {
    return (
      <span className="flex items-center" style={{ gap: HEADING_GAP }}>
        {isSortable && caretSide === "leading" && (
          <HeadingSortIcon sortField={sortField} sort={sort} hasSubLabel={false} isLeading />
        )}
        {icon}
        <span className="text-[13px] font-semibold leading-[18px] text-[var(--text-primary)]">{label}</span>
        {isSortable && caretSide === "trailing" && (
          <HeadingSortIcon sortField={sortField} sort={sort} hasSubLabel={false} isLeading={false} />
        )}
      </span>
    );
  }

  const labelText = <span className="text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>;
  const heading = hasSubLabel ? (
    <span className="flex flex-col" style={{ lineHeight: "16px" }}>
      {labelText}
      <span className="text-[11.5px] font-normal text-[var(--text-secondary)]">{subLabel}</span>
    </span>
  ) : (
    labelText
  );
  const headingWithTooltip =
    tooltip != null ? (
      <Tooltip
        content={
          <span className="flex flex-col" style={{ gap: 2 }}>
            <span className="font-medium">{tooltip.title}</span>
            <span className="opacity-80">{tooltip.explanation}</span>
          </span>
        }
      >
        {heading}
      </Tooltip>
    ) : (
      heading
    );

  return (
    <span className={`inline-flex items-center ${isSortable ? "cursor-pointer" : ""}`} style={{ gap: HEADING_GAP }}>
      {isSortable && caretSide === "leading" && (
        <HeadingSortIcon sortField={sortField} sort={sort} hasSubLabel={hasSubLabel} isLeading />
      )}
      {icon}
      {headingWithTooltip}
      {isSortable && caretSide === "trailing" && (
        <HeadingSortIcon sortField={sortField} sort={sort} hasSubLabel={hasSubLabel} isLeading={false} />
      )}
    </span>
  );
}
