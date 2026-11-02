"use client";

import { useState, type ReactNode } from "react";
import { DotsSixVertical, Plus } from "@phosphor-icons/react";
import { Button } from "../Button";
import { Switch } from "../Switch";

/**
 * A customizable table column. Pass `columns` to TableShell to get the built-in
 * Customize popover (show/hide + drag-reorder); reflect the resulting order and
 * `hidden` flags when you render the table's header + cells.
 */
export interface TableColumn {
  /** Stable key (matches the cell/header you render for this column). */
  key: string;
  /** Display name shown in the Customize list. */
  label: string;
  /** Can the user hide this column? Default true. `false` = always shown. */
  hideable?: boolean;
  /** Currently hidden (controlled). Used in the legacy `onColumnsChange` mode. */
  hidden?: boolean;
  /** Pinned visible; cannot be hidden. Mirrors DataTable's `Column.alwaysVisible`
      so a DataTable's `columns` can be passed straight through to Customize. */
  alwaysVisible?: boolean;
}

/** A hidden column offered for adding, with the reason it is worth showing. */
export interface ColumnSuggestion {
  /** The suggested column's `key` (one of `columns`). */
  key: string;
  /** Why it is suggested — one short line under its name. */
  reason: string;
}

/** `ColumnCustomizeList.headingCase`: the DS's small capitals, or the label as written. */
export type ColumnCustomizeHeadingCase = "upper" | "sentence";

/** Everything `ColumnCustomizeList` takes besides the columns and their change handlers — what `TableShell.customizeListOptions` passes through. */
export interface ColumnCustomizeListOptions {
  /** The list's heading. Default `"Customize columns"`. */
  headingLabel?: string;
  /**
   * `"upper"` sets the heading 11px semibold in spaced capitals; `"sentence"`
   * sets it 12px medium as written. Default `"upper"`.
   */
  headingCase?: ColumnCustomizeHeadingCase;
  /** Marker on the first column, which is always shown and never moves. Default `"Fixed"`. */
  fixedLabel?: string;
  /**
   * Hidden columns offered apart, under a rule, each with its reason and an
   * add button; once added a column joins the list like the rest. Default: none.
   */
  suggestions?: readonly ColumnSuggestion[];
  /** The suggestions' heading (e.g. an icon and words). Default `"Suggested"`. */
  suggestionsHeading?: ReactNode;
  /** The suggestions heading's colour. Default `var(--text-accent)`. */
  suggestionsHeadingColor?: string;
  /** The add button's label. Default `"Add"`. */
  suggestionAddLabel?: string;
  /** Content after the lists — e.g. a builder for a column of the user's own. */
  children?: ReactNode;
}

export interface ColumnCustomizeListProps extends ColumnCustomizeListOptions {
  columns: readonly TableColumn[];
  /** Ordered visible keys. When provided, Customize runs in "visibleKeys mode":
      visibility = membership, order = this array (hidden columns listed after),
      and it emits the next ordered visible keys via `onVisibleKeysChange` — the
      shape DataTable consumes directly. */
  visibleKeys?: readonly string[];
  /** Legacy mode: emit the columns with mutated `hidden`/order. */
  onChange?: (columns: TableColumn[]) => void;
  /** visibleKeys mode: emit the next ordered visible keys. */
  onVisibleKeysChange?: (keys: string[]) => void;
}

interface ColumnListItem {
  column: TableColumn;
  isVisible: boolean;
}

const HEADING_CLASS_NAMES: Record<ColumnCustomizeHeadingCase, string> = {
  upper: "px-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-secondary)]",
  sentence: "px-1 pb-1.5 text-[12px] font-medium text-[var(--text-secondary)]",
};

/** The suggestions heading sits 6px below the list, over a hairline. */
const SUGGESTIONS_HEADING_MARGIN_TOP = 6;

/**
 * Column show/hide (Switch) + drag-reorder list — the Customize popover's
 * content in `TableShell`, exported so a table whose Customize lives elsewhere
 * can show the same list. The FIRST column is FIXED: always shown, never moved.
 */
export function ColumnCustomizeList({
  columns,
  visibleKeys,
  onChange,
  onVisibleKeysChange,
  headingLabel = "Customize columns",
  headingCase = "upper",
  fixedLabel = "Fixed",
  suggestions = [],
  suggestionsHeading = "Suggested",
  suggestionsHeadingColor = "var(--text-accent)",
  suggestionAddLabel = "Add",
  children,
}: ColumnCustomizeListProps) {
  const [dragKey, setDragKey] = useState<string | null>(null);
  const isVisibleKeysMode = visibleKeys != null;
  const pinnedKey = columns[0]?.key;
  const columnByKey = new Map(columns.map((column) => [column.key, column]));

  // One ordered view for both modes: in visibleKeys mode the visible columns come
  // first (in their chosen order), then the hidden ones; the pinned first column
  // is forced to the front + visible.
  const allItems: ColumnListItem[] = (() => {
    let orderedItems: ColumnListItem[];
    if (isVisibleKeysMode) {
      const visibleKeySet = new Set(visibleKeys);
      const visibleItems = visibleKeys
        .map((key) => columnByKey.get(key))
        .filter((column): column is TableColumn => Boolean(column))
        .map((column) => ({ column, isVisible: true }));
      const hiddenItems = columns
        .filter((column) => !visibleKeySet.has(column.key))
        .map((column) => ({ column, isVisible: false }));
      orderedItems = [...visibleItems, ...hiddenItems];
    } else {
      orderedItems = columns.map((column) => ({ column, isVisible: !column.hidden }));
    }
    const pinnedIndex = orderedItems.findIndex((item) => item.column.key === pinnedKey);
    if (pinnedIndex > 0) orderedItems.unshift(orderedItems.splice(pinnedIndex, 1)[0]);
    if (orderedItems[0]) orderedItems[0] = { ...orderedItems[0], isVisible: true };
    return orderedItems;
  })();

  // Suggested columns that are hidden are offered apart, not in the list.
  const offeredKeys = new Set(
    suggestions
      .filter((suggestion) => {
        const item = allItems.find((listItem) => listItem.column.key === suggestion.key);
        return item != null && !item.isVisible;
      })
      .map((suggestion) => suggestion.key),
  );
  const offeredSuggestions = suggestions.filter((suggestion) => offeredKeys.has(suggestion.key));
  const listedItems = allItems.filter((item) => !offeredKeys.has(item.column.key));

  const emit = (nextItems: ColumnListItem[]) => {
    if (isVisibleKeysMode) {
      onVisibleKeysChange?.(nextItems.filter((item) => item.isVisible).map((item) => item.column.key));
    } else {
      onChange?.(nextItems.map((item) => ({ ...item.column, hidden: !item.isVisible })));
    }
  };

  const toggle = (key: string) => {
    if (key === pinnedKey) return;
    emit(allItems.map((item) => (item.column.key === key ? { ...item, isVisible: !item.isVisible } : item)));
  };
  const reorder = (fromKey: string, toKey: string) => {
    if (fromKey === toKey || fromKey === pinnedKey || toKey === pinnedKey) return;
    const nextItems = [...allItems];
    const fromIndex = nextItems.findIndex((item) => item.column.key === fromKey);
    const toIndex = nextItems.findIndex((item) => item.column.key === toKey);
    if (fromIndex < 0 || toIndex < 0) return;
    nextItems.splice(toIndex, 0, nextItems.splice(fromIndex, 1)[0]);
    emit(nextItems);
  };
  /** Shows a suggested column after the visible ones. */
  const addSuggestedColumn = (key: string) => {
    const addedItem = allItems.find((item) => item.column.key === key);
    if (!addedItem) return;
    const otherItems = allItems.filter((item) => item.column.key !== key);
    const lastVisibleIndex = otherItems.map((item) => item.isVisible).lastIndexOf(true);
    otherItems.splice(lastVisibleIndex + 1, 0, { ...addedItem, isVisible: true });
    emit(otherItems);
  };

  return (
    <div className="flex w-[244px] flex-col gap-0.5">
      <span className={HEADING_CLASS_NAMES[headingCase]}>{headingLabel}</span>
      {listedItems.map(({ column, isVisible }) => {
        const isPinned = column.key === pinnedKey;
        const isLocked = isPinned || column.alwaysVisible || column.hideable === false;
        return (
          <div
            key={column.key}
            draggable={!isPinned}
            onDragStart={isPinned ? undefined : () => setDragKey(column.key)}
            onDragOver={isPinned ? undefined : (event) => event.preventDefault()}
            onDrop={
              isPinned
                ? undefined
                : () => {
                    if (dragKey) reorder(dragKey, column.key);
                    setDragKey(null);
                  }
            }
            onDragEnd={isPinned ? undefined : () => setDragKey(null)}
            className={`flex items-center gap-2 rounded-md px-1 py-1.5 transition-colors ${isPinned ? "" : "hover:bg-[var(--surface-hover)]"} ${dragKey === column.key ? "opacity-50" : ""}`}
          >
            <span
              className={`text-[var(--text-neutral)] [&>svg]:size-4 ${isPinned ? "cursor-default opacity-30" : "cursor-grab"}`}
              aria-hidden="true"
            >
              <DotsSixVertical weight="bold" />
            </span>
            <span className="flex-1 truncate text-[13px] text-[var(--text-primary)]">{column.label}</span>
            {isPinned ? (
              <span className="text-[11px] font-medium text-[var(--text-neutral)]">{fixedLabel}</span>
            ) : (
              <Switch checked={isVisible} disabled={isLocked} onCheckedChange={() => toggle(column.key)} />
            )}
          </div>
        );
      })}
      {offeredSuggestions.length > 0 && (
        <>
          <span
            className="flex items-center gap-1.5 px-1 pt-3 pb-1.5 text-[12px] font-medium"
            style={{
              color: suggestionsHeadingColor,
              borderTop: "1px solid var(--border)",
              marginTop: SUGGESTIONS_HEADING_MARGIN_TOP,
            }}
          >
            {suggestionsHeading}
          </span>
          {offeredSuggestions.map((suggestion) => (
            <div key={suggestion.key} className="flex items-center gap-2 rounded-md px-1 py-1.5">
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[13px] text-[var(--text-primary)]">
                  {columnByKey.get(suggestion.key)?.label}
                </span>
                <span className="text-[12px] leading-[16px] text-[var(--text-secondary)]">{suggestion.reason}</span>
              </span>
              <Button
                size="sm"
                variant="outline"
                iconLeft={<Plus size={12} weight="bold" />}
                onClick={() => addSuggestedColumn(suggestion.key)}
              >
                {suggestionAddLabel}
              </Button>
            </div>
          ))}
        </>
      )}
      {children}
    </div>
  );
}
