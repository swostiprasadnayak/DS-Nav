"use client";

import { Fragment, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { SortIcon, TableCheckbox } from "./parts";
import { DATA_TABLE_DEFAULTS, DATA_TABLE_PINNED_ACTIONS_SLOT_ID, DATA_TABLE_SELECTION_SLOT_ID } from "./constants";
import { COLUMN_GROUP_ROW_HEIGHT, resolveColumnGroupLayout, type ColumnGroupBand } from "./column-groups";
import { ColumnGroupIcon } from "./ColumnGroupIcon";
import { ColumnHeading } from "./ColumnHeading";
import { resolveStickyCellPlacements, type StickyCellPlacement } from "./sticky-columns";
import { useHorizontalScrollPosition } from "./use-horizontal-scroll-position";
import { resolveSkeletonRowCount } from "./skeleton-row-count";
import { DEFAULT_LOADING_LABEL, Skeleton } from "../Skeleton";
import { useTableLoadingContext } from "../table-loading-context";

/**
 * Cell layout registry — the flex wrapper injected around every cell's content.
 *   row    — horizontal content (avatar + text, single value)
 *   col    — stacked content (primary body line + secondary label line)
 *   center — horizontally centred (icon-only / status-dot cells)
 *   end    — right-aligned (numeric / currency columns)
 *
 * NOTE: `col` is the two-line text stack (date+subtext, id+subtitle, title+subtitle).
 * Per the DS standard it carries **no gap** — the 22px/18px line-heights already
 * provide the separation; don't reintroduce `--text-stack-gap` / `gap-*` here.
 */
export const CELL_LAYOUTS = {
  row:    "flex items-center gap-[10px] h-full min-w-0 overflow-hidden whitespace-nowrap",
  col:    "flex flex-col justify-center items-start h-full min-w-0 overflow-hidden",
  center: "flex items-center justify-center gap-[10px] h-full min-w-0 overflow-hidden whitespace-nowrap",
  end:    "flex items-center justify-end gap-[10px] h-full min-w-0 overflow-hidden whitespace-nowrap",
} as const;

export type CellLayout = keyof typeof CELL_LAYOUTS;
export const DEFAULT_CELL_LAYOUT: CellLayout = "row";

/** Placeholder bar drawn in each data cell of a skeleton row (and a skeleton card's first line). */
const SKELETON_BAR_HEIGHT = 14;
const SKELETON_BAR_WIDTH = "70%";
/** A skeleton card's second, smaller line — the mobile card's secondary text. */
const SKELETON_SECONDARY_BAR_HEIGHT = 12;

import type {
  CellContext,
  Column,
  ColumnGroup,
  DataTableAppearance,
  DataTablePinnedActions,
  GroupConfig,
  SelectionConfig,
  SlotColumn,
  SortState,
} from "./types";

export interface DataTableProps<T> extends DataTableAppearance {
  /** Declarative columns — single source of truth for header + cell. */
  columns: readonly Column<T>[];
  /** Flat rows. Mutually exclusive with `groups`. */
  data?: readonly T[];
  /** Grouped rows (vendor buckets, sections…). Mutually exclusive with `data`. */
  groups?: readonly GroupConfig<T>[];
  rowKey: (row: T) => string;

  /** Ordered visible column keys. When omitted, all columns show in array order. */
  visibleKeys?: readonly string[];

  /**
   * Header bands over groups of adjacent columns, drawn as a header row above
   * the column headings (`<th colSpan scope="colgroup">`): a 28px tinted band
   * with a 1px line, the group's icon + label at its start, and a divider down
   * the band, heading and body cells where a band starts after the first data
   * column. Tones default to blue and green in turn. Headings in no group span
   * both header rows. With groups, `headerHeight` is the whole header's height,
   * band row included. Independent of `groups` (row groups).
   */
  columnGroups?: readonly ColumnGroup[];

  /** Controlled sort. Sortable columns call `onSortChange` with the next state. */
  sort?: SortState;
  onSortChange?: (next: SortState) => void;
  /** "client" sorts internally (flat data only); "controlled" (default) defers to the caller. */
  sortMode?: "controlled" | "client";

  /** Selection — adds a checkbox slot column on the left automatically. */
  selection?: SelectionConfig<T>;

  leadingSlots?: readonly SlotColumn<T>[];
  trailingSlots?: readonly SlotColumn<T>[];

  /**
   * Initial-load state: renders skeleton rows (and skeleton cards on the mobile
   * path) instead of the data, suppresses `emptyState` / `mobileEmpty`, marks the
   * table `aria-busy` and announces `loadingLabel` to screen readers. Inside a
   * `TableShell`, defaults to the shell's `isLoading` — pass it here only to
   * override the shell.
   */
  isLoading?: boolean;
  /**
   * Skeleton row count while loading. Defaults to the number of rows on screen
   * right before loading began (so the height doesn't jump), else the enclosing
   * `TableShell`'s `pageSize` (a first load reserves a full page), else
   * `DATA_TABLE_DEFAULTS.loadingRowCount`.
   */
  loadingRowCount?: number;
  /** Replaces the built-in skeleton row (rendered `loadingRowCount` times). */
  loadingRow?: ReactNode;
  /** Screen-reader announcement while loading. Default "Loading…". */
  loadingLabel?: string;
  isFetching?: boolean;
  emptyState?: ReactNode;

  /** Reserved vertical space as a row count (ignored when rowHeight is "auto"). */
  reserveRowCount?: number;

  /**
   * Hover-reveal action cluster pinned to the row's trailing edge. DS renders it
   * as a gradient-masked overlay in the last cell, revealed on row hover/focus
   * (set `alwaysShowRowActions` to keep it always visible). Clicks inside it don't
   * bubble to `onRowClick`.
   */
  rowActions?: (row: T, ctx: CellContext<T>) => ReactNode;
  /**
   * Keep the `rowActions` cluster visible instead of revealing it on hover — for
   * every row (`true`) or per row (a predicate, e.g. a total row whose one action
   * stays up). Default false.
   */
  alwaysShowRowActions?: boolean | ((row: T) => boolean);
  /**
   * Give `rowActions` their own trailing column, pinned to the visible right edge
   * while the table scrolls sideways: mid-scroll the cluster shows on row hover
   * over the last columns; scrolled to the end (or not scrolling), every row
   * shows it in its own column, left-aligned under the `headerLabel` heading.
   * Requires `rowActions`. Default: none (the cluster overlays the last cell).
   */
  pinnedActions?: DataTablePinnedActions;

  /**
   * Pin the first N cells of every row (leading slots, then data columns) at the
   * table's left edge while the rest scroll sideways, on the base surface (the
   * row's hover fill on hover). Each pinned cell but the last needs a px `width`.
   * Default 0.
   */
  stickyLeadingColumnCount?: number;
  /**
   * With `stickyLeadingColumnCount`, a soft 12px shadow off the last pinned
   * column once the table has scrolled from its start. Default false.
   */
  scrollEdgeShadow?: boolean;
  /**
   * Keep the column headings at the top of the table's own scroll box, on the
   * base surface with their bottom line (`--input`) drawn on the cells so it
   * travels with them. Pair with `maxBodyHeight` for the box to scroll. Default false.
   */
  stickyHeader?: boolean;
  /** Tallest the table's scroll box grows before it scrolls vertically (px or any CSS length). Default: no limit. */
  maxBodyHeight?: number | string;
  /** Shortest the table's scroll box is (px or any CSS length). Default: none. */
  minBodyHeight?: number | string;
  /**
   * Rows drawn as a summary (a total that leads or closes the table): the
   * `--surface-grey` fill on every cell and a firmer `--border` rule under them.
   * Default: none.
   */
  isSummaryRow?: (row: T) => boolean;

  /**
   * Renders a bulk-action bar (sticky, above the table) whenever the selection is
   * non-empty. Receives the currently-selected rows. Requires `selection`.
   */
  renderBulkBar?: (selectedRows: T[]) => ReactNode;

  onRowClick?: (row: T) => void;
  rowClassName?: (row: T) => string;
  /** Per-row inline styles — e.g. a resolved/selected row background. Merged onto the `<tr>`. */
  rowStyle?: (row: T) => CSSProperties | undefined;
  /**
   * Per-row clickability. When provided, only rows returning `true` get
   * `cursor-pointer` and fire `onRowClick` — lets "done"/disabled rows opt out
   * while the rest stay interactive.
   */
  isRowClickable?: (row: T) => boolean;
  /**
   * Per-row hover background — overrides `rowHoverBg` for that row via a
   * row-level CSS var. Lets a resolved row keep its own tint on hover instead
   * of the table-wide hover color.
   */
  rowHoverColor?: (row: T) => string | undefined;
  /** Fixed row height (px), or "auto" to let multi-line content size the row. */
  rowHeight?: number | "auto";
  headerHeight?: number;
  /**
   * Set false to render no column-header row — for a key/value or breakdown table
   * whose rows explain themselves. Give the table an `ariaLabel` then. Default true.
   */
  showHeader?: boolean;
  /** Accessible name for the `<table>` (its `aria-label`). Default: none. */
  ariaLabel?: string;

  // ─── Nested row (modular — future nested-row content types plug in here) ────
  /**
   * Render an actionable nested row as a full-width sub-row directly below a
   * row — an inline editor, an expanded panel, nested content, etc. Opt-in and
   * backward-compatible: omit it and nothing changes. The consumer owns the
   * content AND its design (this is a pure render-prop), so the table stays
   * generic — new nested-row variants are added by the caller without touching
   * table internals. Pair with `isRowExpanded` to control visibility.
   */
  renderNestedRow?: (row: T, ctx: CellContext<T>) => ReactNode;
  /** Which rows currently show their nested row (consumer-owned state). */
  isRowExpanded?: (row: T) => boolean;
  /** Optional className applied to the nested row's full-width `<td>`. */
  nestedRowClassName?: string;

  renderMobileCard?: (row: T, ctx: CellContext<T>) => ReactNode;
  mobileEmpty?: ReactNode;

  footer?:
    | ReactNode
    | ReadonlyArray<
        | ReactNode
        | { content: ReactNode; align?: "left" | "right" | "center"; className?: string }
      >;
}

const DEFAULT_SORT: SortState = { field: null, dir: "asc" };
/** Heading of the `pinnedActions` column. */
const DEFAULT_PINNED_ACTIONS_HEADER_LABEL = "Action";
/** The pinned actions heading's inset, matching the cluster's own left padding in its column. */
const PINNED_ACTIONS_HEADER_PADDING_LEFT = 12;
/** With column groups the header has two rows: the bands, then the headings. */
const HEADER_ROW_COUNT_WITH_COLUMN_GROUPS = 2;
const EMPTY: readonly never[] = [];

/** The flex layout a column's cells use: explicit `cellLayout`, else derived from `align`. */
function resolveCellLayout<T>(col: Column<T>): CellLayout {
  return col.cellLayout ?? (col.align === "right" ? "end" : col.align === "center" ? "center" : DEFAULT_CELL_LAYOUT);
}

export function DataTable<T>(props: DataTableProps<T>) {
  const {
    columns,
    data = EMPTY,
    groups,
    rowKey,
    visibleKeys,
    columnGroups,
    sort = DEFAULT_SORT,
    onSortChange,
    sortMode = "controlled",
    selection,
    leadingSlots = [],
    trailingSlots = [],
    isLoading: isLoadingProp,
    isFetching = false,
    loadingRowCount: loadingRowCountProp,
    loadingRow,
    loadingLabel = DEFAULT_LOADING_LABEL,
    emptyState,
    rowActions,
    alwaysShowRowActions = false,
    pinnedActions,
    stickyLeadingColumnCount = 0,
    scrollEdgeShadow = false,
    stickyHeader = false,
    maxBodyHeight,
    minBodyHeight,
    isSummaryRow,
    renderBulkBar,
    onRowClick,
    rowClassName,
    rowStyle,
    isRowClickable,
    rowHoverColor,
    rowHeight = DATA_TABLE_DEFAULTS.rowHeight,
    headerHeight = DATA_TABLE_DEFAULTS.headerHeight,
    showHeader = true,
    ariaLabel,
    renderNestedRow,
    isRowExpanded,
    nestedRowClassName,
    reserveRowCount,
    renderMobileCard,
    mobileEmpty,
    footer,
    // Appearance (defaults = DS house style; consumers override for parity)
    cellPaddingX = 12,
    headerPaddingX = 12,
    rowBorderColor = "var(--border-light)",
    rowHoverBg = "var(--muted)",
    headerVariant = "default",
    headerBg = "var(--muted)",
    headerRadius = 8,
    edgePaddingX,
    rowHoverTransition = "default",
  } = props;

  const tableLoadingContext = useTableLoadingContext();
  const isLoading = isLoadingProp ?? tableLoadingContext?.isLoading ?? false;
  // A loading TableShell announces for the whole table; announcing here too
  // would make screen readers say "Loading…" twice.
  const shouldAnnounceLoading = isLoading && !tableLoadingContext?.isLoading;

  const isGrouped = groups != null;
  const isAutoHeight = rowHeight === "auto";
  const numericRowHeight = isAutoHeight ? undefined : (rowHeight as number);

  const isCapsule = headerVariant === "capsule";
  const headerRowStyle: CSSProperties = { height: headerHeight };
  if (headerVariant === "filled") {
    headerRowStyle.background = headerBg;
  } else if (isCapsule) {
    headerRowStyle.position = "sticky";
    headerRowStyle.top = 0;
    headerRowStyle.zIndex = 1;
  }

  // CSS vars carry the row border/hover (the `:hover` can't be inline).
  const rootVars = {
    "--dt-row-border": rowBorderColor,
    "--dt-row-hover": rowHoverBg,
  } as CSSProperties;

  const rowTransitionClassName = rowHoverTransition === "none" ? "" : "transition-colors";

  const reservedHeight =
    reserveRowCount != null && !isAutoHeight
      ? (showHeader ? headerHeight : 0) + reserveRowCount * (numericRowHeight as number)
      : undefined;

  const orderedColumns = useMemo(() => {
    if (!visibleKeys) return columns.slice();
    const byKey = new Map(columns.map((c) => [c.key, c]));
    return visibleKeys.map((k) => byKey.get(k)).filter((c): c is Column<T> => Boolean(c));
  }, [columns, visibleKeys]);

  const selectionSlot: SlotColumn<T> | null = useMemo(() => {
    if (!selection) return null;
    const groupRows = groups ? groups.flatMap((g) => g.rows as T[]) : data;
    const ids = groupRows.map(rowKey);
    const allSelected = ids.length > 0 && ids.every((id) => selection.selected.has(id));
    const someSelected = !allSelected && ids.some((id) => selection.selected.has(id));
    return {
      id: DATA_TABLE_SELECTION_SLOT_ID,
      width: DATA_TABLE_DEFAULTS.selectionSlotWidth,
      headerClassName: "pl-[16px] pr-[8px]",
      cellClassName: "pl-[16px] pr-[8px] py-[10px]",
      header: () => (
        <TableCheckbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={selection.onToggleAll}
          ariaLabel="Select all rows"
        />
      ),
      cell: (row) => {
        const id = rowKey(row);
        return (
          <TableCheckbox
            checked={selection.selected.has(id)}
            disabled={selection.isRowDisabled?.(row)}
            onChange={() => selection.onToggleRow(id)}
            ariaLabel={`Select row ${id}`}
          />
        );
      },
      stopRowClick: true,
    };
  }, [selection, data, groups, rowKey]);

  const leftSlots = useMemo(
    () => (selectionSlot ? [selectionSlot, ...leadingSlots] : [...leadingSlots]),
    [selectionSlot, leadingSlots],
  );
  const hasPinnedActions = pinnedActions != null && rowActions != null;
  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const { isScrolledFromStart, isScrolledToEnd } = useHorizontalScrollPosition(
    scrollBoxRef,
    hasPinnedActions || (scrollEdgeShadow && stickyLeadingColumnCount > 0),
  );
  const areActionsInTheirColumn = hasPinnedActions && isScrolledToEnd;

  const pinnedActionsSlot: SlotColumn<T> | null = useMemo(() => {
    if (!pinnedActions || !rowActions) return null;
    const { width, headerLabel = DEFAULT_PINNED_ACTIONS_HEADER_LABEL } = pinnedActions;
    return {
      id: DATA_TABLE_PINNED_ACTIONS_SLOT_ID,
      width,
      // The table lays out on its cells' widths, not the colgroup's, so the
      // heading holds the column open at its full width.
      header: () => (
        <span
          className="block text-left text-[13px] font-semibold leading-[18px] text-[var(--text-primary)]"
          style={{
            width,
            paddingLeft: PINNED_ACTIONS_HEADER_PADDING_LEFT,
            visibility: areActionsInTheirColumn ? "visible" : "hidden",
          }}
        >
          {headerLabel}
        </span>
      ),
      cell: () => null,
      headerClassName: "dt-pinned-actions-cell",
      cellClassName: "dt-pinned-actions-cell",
    };
  }, [pinnedActions, rowActions, areActionsInTheirColumn]);

  const rightSlots = useMemo(
    () => (pinnedActionsSlot ? [...trailingSlots, pinnedActionsSlot] : trailingSlots),
    [trailingSlots, pinnedActionsSlot],
  );

  const stickyCellPlacements = useMemo(
    () =>
      resolveStickyCellPlacements(
        [
          ...leftSlots.map((slot) => ({ cellId: slot.id, width: slot.width })),
          ...orderedColumns.map((column) => ({ cellId: column.key, width: column.width })),
        ],
        stickyLeadingColumnCount,
      ),
    [leftSlots, orderedColumns, stickyLeadingColumnCount],
  );
  /** The class + offset a pinned leading cell takes, or nothing for a cell that scrolls. */
  const stickyCellProps = (cellId: string): { className: string; style: CSSProperties } | null => {
    const placement: StickyCellPlacement | undefined = stickyCellPlacements.get(cellId);
    if (!placement) return null;
    return {
      className: `dt-sticky-cell${placement.isLastStickyCell && scrollEdgeShadow ? " dt-sticky-cell--edge" : ""}`,
      style: {
        left: placement.left,
        ...(placement.fixedWidth != null ? { minWidth: placement.fixedWidth, maxWidth: placement.fixedWidth } : null),
      },
    };
  };

  const columnGroupLayout = useMemo(
    () =>
      resolveColumnGroupLayout(
        {
          leadingSlotIds: leftSlots.map((slot) => slot.id),
          columnKeys: orderedColumns.map((column) => column.key),
          trailingSlotIds: rightSlots.map((slot) => slot.id),
        },
        columnGroups,
      ),
    [leftSlots, orderedColumns, rightSlots, columnGroups],
  );
  const columnGroupStartClass = (columnKey: string) =>
    columnGroupLayout?.dividerColumnKeys.has(columnKey) ? "dt-column-group-start" : "";

  // Client-side sort (flat data only — grouped data is pre-ordered by caller).
  const sortedData = useMemo(() => {
    if (isGrouped) return data.slice();
    if (sortMode !== "client" || !sort.field) return data.slice();
    const col = columns.find((c) => (c.sortKey ?? c.key) === sort.field || c.key === sort.field);
    if (!col) return data.slice();
    const dir = sort.dir === "asc" ? 1 : -1;
    return data.slice().sort((a, b) => {
      const av = (a as Record<string, unknown>)[col.key];
      const bv = (b as Record<string, unknown>)[col.key];
      if (av == null && bv == null) return 0;
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [data, sort, sortMode, columns, isGrouped]);

  const colCount = leftSlots.length + orderedColumns.length + rightSlots.length;
  const rowCountTotal = isGrouped
    ? groups!.reduce((n, g) => n + g.rows.length, 0)
    : sortedData.length;
  const showEmpty = !isLoading && !isFetching && rowCountTotal === 0;

  // Remember how many rows were on screen before loading began (React's
  // "adjust state while rendering" pattern), so the skeleton can hold that
  // height even when the caller clears `data` for the refetch.
  const [lastShownRowCount, setLastShownRowCount] = useState(rowCountTotal);
  if (!isLoading && lastShownRowCount !== rowCountTotal) {
    setLastShownRowCount(rowCountTotal);
  }
  const skeletonRowCount =
    loadingRowCountProp ??
    resolveSkeletonRowCount({
      visibleRowCount: rowCountTotal > 0 ? rowCountTotal : lastShownRowCount,
      pageSize: tableLoadingContext?.pageSize,
      fallbackRowCount: DATA_TABLE_DEFAULTS.loadingRowCount,
    });
  // Auto-height rows have no intrinsic height while empty; give skeleton rows
  // the house row height so the placeholder still reads as a table.
  const skeletonRowHeight = numericRowHeight ?? DATA_TABLE_DEFAULTS.rowHeight;

  const handleHeaderSort = (col: Column<T>) => {
    if (!col.sortable || !onSortChange) return;
    const token = col.sortKey ?? col.key;
    if (sort.field === token) {
      onSortChange({ field: token, dir: sort.dir === "asc" ? "desc" : "asc" });
    } else {
      onSortChange({ field: token, dir: "asc" });
    }
  };

  const renderHeaderCell = (col: Column<T>, index: number, rowSpan?: number) => {
    const alignCls =
      col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left";
    const base = `py-3 align-middle font-semibold text-[13px] text-[var(--text-primary)] whitespace-nowrap ${alignCls}`;
    const stickyProps = stickyCellProps(col.key);
    const cls = `${base} ${columnGroupStartClass(col.key)} ${col.headerClassName ?? ""} ${col.sortable ? "cursor-pointer select-none" : ""}${
      stickyProps ? ` ${stickyProps.className}` : ""
    }`;
    const thStyle: CSSProperties = {
      ...stickyProps?.style,
      paddingLeft: headerPaddingX,
      paddingRight: headerPaddingX,
      ...(col.width == null
        ? {
            ...(col.minWidth != null ? { minWidth: col.minWidth } : null),
            ...(col.maxWidth != null ? { maxWidth: col.maxWidth } : null),
          }
        : null),
    };
    if (isCapsule) {
      thStyle.background = headerBg;
      if (index === 0) {
        thStyle.borderTopLeftRadius = headerRadius;
        thStyle.borderBottomLeftRadius = headerRadius;
      }
      if (index === orderedColumns.length - 1 && rightSlots.length === 0) {
        thStyle.borderTopRightRadius = headerRadius;
        thStyle.borderBottomRightRadius = headerRadius;
      }
    }
    const caretSide = col.caretSide ?? "trailing";
    const hasRichHeading = col.subLabel != null || col.headerTooltip != null || col.headerIcon != null;
    return (
      <th
        key={col.key}
        rowSpan={rowSpan}
        className={cls}
        style={thStyle}
        onClick={col.sortable ? () => handleHeaderSort(col) : undefined}
      >
        {col.headerCell ? (
          col.headerCell({ sort })
        ) : hasRichHeading ? (
          <ColumnHeading
            label={col.label}
            subLabel={col.subLabel}
            tooltip={col.headerTooltip}
            icon={col.headerIcon}
            sortField={col.sortable ? (col.sortKey ?? col.key) : undefined}
            sort={sort}
            caretSide={caretSide}
          />
        ) : (
          <span className="inline-flex items-center">
            {col.sortable && caretSide === "leading" && (
              <SortIcon field={col.sortKey ?? col.key} sort={sort} side="leading" />
            )}
            {col.label}
            {col.sortable && caretSide === "trailing" && (
              <SortIcon field={col.sortKey ?? col.key} sort={sort} />
            )}
          </span>
        )}
      </th>
    );
  };

  const renderSlotHeader = (slot: SlotColumn<T>, rowSpan?: number) => {
    const flatRows = isGrouped ? groups!.flatMap((g) => g.rows as T[]) : sortedData;
    const allSelected =
      selection != null && flatRows.length > 0 && flatRows.every((r) => selection.selected.has(rowKey(r)));
    const someSelected =
      selection != null && !allSelected && flatRows.some((r) => selection.selected.has(rowKey(r)));
    const stickyProps = stickyCellProps(slot.id);
    const slotStyle: CSSProperties | undefined =
      isCapsule || stickyProps
        ? { ...stickyProps?.style, ...(isCapsule ? { background: headerBg } : null) }
        : undefined;
    return (
      <th
        key={slot.id}
        rowSpan={rowSpan}
        className={`align-middle ${slot.headerClassName ?? ""}${stickyProps ? ` ${stickyProps.className}` : ""}`}
        style={slotStyle}
      >
        {slot.header ? slot.header({ rows: flatRows as T[], allSelected, someSelected }) : null}
      </th>
    );
  };

  // Every header cell by id (slot id or column key), in render order — the
  // column-group layout places each in the band row or the headings row.
  const headerCellRenderers = new Map<string, (rowSpan?: number) => ReactNode>([
    ...leftSlots.map((slot) => [slot.id, (rowSpan?: number) => renderSlotHeader(slot, rowSpan)] as const),
    ...orderedColumns.map(
      (column, index) => [column.key, (rowSpan?: number) => renderHeaderCell(column, index, rowSpan)] as const,
    ),
    ...rightSlots.map((slot) => [slot.id, (rowSpan?: number) => renderSlotHeader(slot, rowSpan)] as const),
  ]);
  const headerCellIds = Array.from(headerCellRenderers.keys());
  const renderHeaderCellById = (cellId: string, rowSpan?: number) => headerCellRenderers.get(cellId)?.(rowSpan);

  const renderColumnGroupBand = (band: ColumnGroupBand) => {
    const bandClassName = `dt-column-group dt-column-group--${band.tone}${
      band.hasStartDivider ? " dt-column-group-start" : ""
    }`;
    // An unlabelled band names nothing, so it is a plain cell, not a header.
    if (band.group.label == null) {
      return <td key={`__column_group_${band.firstCellId}`} colSpan={band.cellCount} className={bandClassName} />;
    }
    return (
      <th key={`__column_group_${band.firstCellId}`} colSpan={band.cellCount} scope="colgroup" className={bandClassName}>
        <span className="dt-column-group-label">
          {band.group.icon && <ColumnGroupIcon icon={band.group.icon} tone={band.tone} />}
          {band.group.label}
        </span>
      </th>
    );
  };

  // The rowActions overlay is hosted in the row's last cell (trailing rightSlot,
  // else last column) so it pins to the row's right edge.
  const overlayInSlots = !!rowActions && rightSlots.length > 0;
  const overlayInColumns = !!rowActions && rightSlots.length === 0 && orderedColumns.length > 0;
  const lastColKey = overlayInColumns ? orderedColumns[orderedColumns.length - 1].key : null;
  const lastRightSlotId = overlayInSlots ? rightSlots[rightSlots.length - 1].id : null;

  const renderBodyRow = (row: T, index: number) => {
    const id = rowKey(row);
    const isSelected = selection?.selected.has(id) ?? false;
    const ctx: CellContext<T> = { row, index, isSelected };
    const clickable = !!onRowClick && (isRowClickable ? isRowClickable(row) : true);
    const rowCls = `border-b border-[color:var(--dt-row-border)] hover:bg-[var(--dt-row-hover)] ${rowTransitionClassName} align-middle ${
      clickable ? "cursor-pointer" : ""
    } ${rowClassName?.(row) ?? ""}${isSummaryRow?.(row) ? " dt-row--summary" : ""}`;
    const isActionsAlwaysShown =
      areActionsInTheirColumn ||
      (typeof alwaysShowRowActions === "function" ? alwaysShowRowActions(row) : alwaysShowRowActions);
    const rowHoverVar =
      rowHoverColor != null ? ({ "--dt-row-hover": rowHoverColor(row) ?? rowHoverBg } as CSSProperties) : null;

    // Gradient-masked action cluster, revealed on row hover/focus (or always).
    const actionsOverlay = rowActions ? (
      <div
        className={`dt-row-actions absolute inset-y-0 right-0 flex items-center gap-1 pl-8 ${
          isActionsAlwaysShown ? "dt-row-actions--always" : ""
        }${areActionsInTheirColumn ? " dt-row-actions--in-column" : ""}`}
        style={{
          paddingRight: cellPaddingX,
          background: "linear-gradient(to right, transparent, var(--dt-row-hover) 32px)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {rowActions(row, ctx)}
      </div>
    ) : null;

    const slotCell = (slot: SlotColumn<T>) => {
      const stop = slot.stopRowClick !== false;
      const isHost = overlayInSlots && slot.id === lastRightSlotId;
      const stickyProps = stickyCellProps(slot.id);
      return (
        <td
          key={slot.id}
          className={`align-middle ${slot.cellClassName ?? ""}${stickyProps ? ` ${stickyProps.className}` : ""}`}
          style={{
            height: numericRowHeight,
            ...(isHost ? { position: "relative", overflow: "visible" } : null),
            ...stickyProps?.style,
          }}
          onClick={stop ? (e) => e.stopPropagation() : undefined}
        >
          <div className="flex h-full items-center">{slot.cell(row, ctx)}</div>
          {isHost ? actionsOverlay : null}
        </td>
      );
    };

    const expanded = Boolean(renderNestedRow && isRowExpanded?.(row));
    return (
      <Fragment key={id}>
      <tr
        className={rowCls}
        style={{ height: numericRowHeight, ...rowHoverVar, ...rowStyle?.(row) }}
        onClick={clickable ? () => onRowClick!(row) : undefined}
      >
        {leftSlots.map(slotCell)}
        {orderedColumns.map((col) => {
          const alignCls =
            col.align === "right"
              ? "text-right"
              : col.align === "center"
                ? "text-center"
                : "text-left";
          const extra =
            typeof col.cellClassName === "function"
              ? col.cellClassName(row)
              : (col.cellClassName ?? "");
          const isHost = overlayInColumns && col.key === lastColKey;
          const stickyProps = stickyCellProps(col.key);
          const tdStyle: CSSProperties = {
            ...stickyProps?.style,
            ...(isAutoHeight
              ? null
              : {
                  height: numericRowHeight,
                  maxHeight: numericRowHeight,
                  overflow: isHost ? "visible" : "hidden",
                }),
            paddingLeft: cellPaddingX,
            paddingRight: cellPaddingX,
            ...(isHost ? { position: "relative" } : null),
            ...(col.width == null
              ? {
                  ...(col.minWidth != null ? { minWidth: col.minWidth } : null),
                  ...(col.maxWidth != null ? { maxWidth: col.maxWidth } : null),
                }
              : null),
          };
          let layoutCls: string = CELL_LAYOUTS[resolveCellLayout(col)];
          if (col.wrapLines === 2) {
            layoutCls = layoutCls.replace(" whitespace-nowrap", "");
          }
          if (isAutoHeight) {
            layoutCls = layoutCls.replace(" h-full", "").replace(" overflow-hidden", "");
          }
          return (
            <td
              key={col.key}
              className={`py-0 ${alignCls} ${columnGroupStartClass(col.key)} ${extra}${
                stickyProps ? ` ${stickyProps.className}` : ""
              }`}
              style={tdStyle}
              onClick={col.stopRowClick ? (e) => e.stopPropagation() : undefined}
            >
              <div className={layoutCls}>{col.cell(row, ctx)}</div>
              {isHost ? actionsOverlay : null}
            </td>
          );
        })}
        {rightSlots.map(slotCell)}
      </tr>
      {expanded && (
        <tr className="border-b border-[color:var(--dt-row-border)]">
          <td
            colSpan={colCount}
            className={nestedRowClassName}
            style={{ padding: 0 }}
          >
            {renderNestedRow!(row, ctx)}
          </td>
        </tr>
      )}
      </Fragment>
    );
  };

  const isGroupCollapsed = (group: GroupConfig<T>) => group.isCollapsible === true && group.isOpen === false;

  const renderGroupBand = (group: GroupConfig<T>) => {
    if (group.isHeaderHidden) return null;
    const headerContent = typeof group.header === "function" ? group.header({ rows: group.rows }) : group.header;
    if (group.bandAppearance !== "section") {
      return (
        <tr key={`__g_${group.key}`}>
          <td colSpan={colCount} className={group.headerClassName}>
            {headerContent}
          </td>
        </tr>
      );
    }
    const isOpen = !isGroupCollapsed(group);
    return (
      <tr key={`__g_${group.key}`}>
        <td colSpan={colCount} className={`dt-group-band${group.headerClassName ? ` ${group.headerClassName}` : ""}`}>
          {group.isCollapsible ? (
            <button
              type="button"
              className="dt-group-band-label dt-group-band-toggle"
              aria-expanded={isOpen}
              onClick={group.onToggle}
            >
              <CaretDown
                size={12}
                weight="bold"
                aria-hidden="true"
                className={`dt-group-band-caret${isOpen ? "" : " dt-group-band-caret--closed"}`}
              />
              {headerContent}
            </button>
          ) : (
            <span className="dt-group-band-label">{headerContent}</span>
          )}
        </td>
      </tr>
    );
  };

  // Slot cells (checkboxes, chevrons, menus) stay blank — they are controls, not
  // content; each data cell gets a bar aligned like the column's real content.
  const renderSkeletonRow = (skeletonRowIndex: number) =>
    loadingRow != null ? (
      <Fragment key={`sk-${skeletonRowIndex}`}>{loadingRow}</Fragment>
    ) : (
      <tr
        key={`sk-${skeletonRowIndex}`}
        style={{ height: skeletonRowHeight }}
        className="border-b border-[color:var(--dt-row-border)]"
      >
        {leftSlots.map((slot) => (
          <td key={slot.id} style={{ height: skeletonRowHeight }} />
        ))}
        {orderedColumns.map((col) => (
          <td
            key={col.key}
            className="py-0"
            style={{ height: skeletonRowHeight, paddingLeft: cellPaddingX, paddingRight: cellPaddingX }}
          >
            <div className={CELL_LAYOUTS[resolveCellLayout(col)]}>
              <Skeleton width={SKELETON_BAR_WIDTH} height={SKELETON_BAR_HEIGHT} />
            </div>
          </td>
        ))}
        {rightSlots.map((slot) => (
          <td key={slot.id} style={{ height: skeletonRowHeight }} />
        ))}
      </tr>
    );

  // Feature classes and variables are added only when a feature is on, so a
  // table using none of them renders exactly the markup it always has.
  const tableClassName = [
    "dt-table min-w-full text-sm",
    edgePaddingX != null && "dt-table--edge-padding",
    stickyHeader && "dt-table--sticky-header",
    rowHoverTransition === "none" && "dt-table--instant-hover",
    hasPinnedActions && "dt-table--pinned-actions",
    areActionsInTheirColumn && "dt-table--actions-in-column",
    hasPinnedActions && pinnedActions?.buttonMaxWidth != null && "dt-table--clamped-actions",
    scrollEdgeShadow && isScrolledFromStart && "dt-table--scrolled-x",
  ]
    .filter(Boolean)
    .join(" ");
  const tableFeatureVars = {
    ...(edgePaddingX != null ? { "--dt-edge-padding-x": `${edgePaddingX}px` } : null),
    ...(hasPinnedActions
      ? {
          // The pinned column's full width: its slot plus the edge padding on its right.
          "--dt-pinned-actions-column-width": `${pinnedActions!.width + (edgePaddingX ?? 0)}px`,
          ...(pinnedActions!.buttonMaxWidth != null
            ? { "--dt-pinned-actions-button-max-width": `${pinnedActions!.buttonMaxWidth}px` }
            : null),
        }
      : null),
  } as CSSProperties;
  const hasBoundedBody = maxBodyHeight != null || minBodyHeight != null;
  const scrollBoxStyle: CSSProperties | undefined = hasBoundedBody
    ? {
        overflow: "auto",
        ...(maxBodyHeight != null ? { maxHeight: maxBodyHeight } : null),
        ...(minBodyHeight != null ? { minHeight: minBodyHeight } : null),
      }
    : undefined;

  const allVisibleRows = isGrouped ? groups!.flatMap((g) => g.rows as T[]) : sortedData;
  const selectedRows =
    selection && renderBulkBar ? allVisibleRows.filter((r) => selection.selected.has(rowKey(r))) : [];
  const showBulkBar = !!renderBulkBar && selectedRows.length > 0;

  return (
    <>
      {/* Always mounted (only its text changes) — live regions inserted together
          with their content are not reliably announced. Sits outside both the
          desktop and mobile containers because one of them is display:none. */}
      <span role="status" aria-live="polite" className="sr-only">
        {shouldAnnounceLoading ? loadingLabel : ""}
      </span>
      <div
        className={`${renderMobileCard ? "hidden md:flex" : "flex"} w-full flex-col`}
        style={{ ...rootVars, ...(reservedHeight != null ? { minHeight: reservedHeight } : null) }}
        aria-busy={isLoading || undefined}
      >
        {showBulkBar && (
          <div className="ds-datepicker-in sticky top-0 z-[2] w-full">
            {renderBulkBar!(selectedRows)}
          </div>
        )}
        <div
          ref={scrollBoxRef}
          className={`w-full overflow-x-auto hide-scrollbar ${showEmpty ? "" : "flex-1"}`}
          style={scrollBoxStyle}
        >
          <table
            className={tableClassName}
            aria-label={ariaLabel}
            style={{ tableLayout: orderedColumns.some((c) => c.width == null) ? "auto" : "fixed", ...tableFeatureVars }}
          >
            <colgroup>
              {leftSlots.map((s) => (
                <col key={s.id} style={{ width: s.width }} />
              ))}
              {orderedColumns.map((c) => {
                const style = c.width
                  ? { width: c.width }
                  : {
                      ...(c.minWidth != null ? { minWidth: c.minWidth } : null),
                      ...(c.maxWidth != null ? { maxWidth: c.maxWidth } : null),
                    };
                return <col key={c.key} style={style} />;
              })}
              {rightSlots.map((s) => (
                <col key={s.id} style={{ width: s.width }} />
              ))}
            </colgroup>
            {showHeader && (
              <thead>
                {columnGroupLayout && (
                  <tr className="text-left" style={{ background: headerRowStyle.background }}>
                    {columnGroupLayout.bandRowCells.map((bandRowCell) =>
                      bandRowCell.kind === "band"
                        ? renderColumnGroupBand(bandRowCell)
                        : renderHeaderCellById(bandRowCell.cellId, HEADER_ROW_COUNT_WITH_COLUMN_GROUPS),
                    )}
                  </tr>
                )}
                <tr
                  className="border-b border-[color:var(--dt-row-border)] text-left"
                  style={
                    columnGroupLayout
                      ? { ...headerRowStyle, height: Math.max(0, headerHeight - COLUMN_GROUP_ROW_HEIGHT) }
                      : headerRowStyle
                  }
                >
                  {headerCellIds
                    .filter((cellId) => !columnGroupLayout || columnGroupLayout.groupedCellIds.has(cellId))
                    .map((cellId) => renderHeaderCellById(cellId))}
                </tr>
              </thead>
            )}
            <tbody>
              {isLoading && Array.from({ length: skeletonRowCount }, (_, i) => renderSkeletonRow(i))}
              {!isLoading && isGrouped &&
                groups!.flatMap((group) => [
                  renderGroupBand(group),
                  ...(isGroupCollapsed(group)
                    ? []
                    : group.rows.length === 0 && group.emptyState != null
                    ? [
                        <tr key={`__ge_${group.key}`} className="border-b border-[color:var(--dt-row-border)]">
                          <td colSpan={colCount} style={{ paddingLeft: cellPaddingX, paddingRight: cellPaddingX }}>
                            {group.emptyState}
                          </td>
                        </tr>,
                      ]
                    : group.rows.map((row, i) => renderBodyRow(row, i))),
                ])}
              {!isLoading && !isGrouped && sortedData.map(renderBodyRow)}
            </tbody>
            {footer != null && (() => {
              const isArrayFooter = Array.isArray(footer);
              if (isArrayFooter) {
                const cells = footer as unknown as ReadonlyArray<
                  | ReactNode
                  | { content: ReactNode; align?: "left" | "right" | "center"; className?: string }
                >;
                return (
                  <tfoot>
                    <tr
                      className="border-t border-[color:var(--dt-row-border)]"
                      style={{ height: headerHeight, background: "var(--surface-sunken)" }}
                    >
                      {cells.map((cell, i) => {
                        const isObj =
                          cell != null &&
                          typeof cell === "object" &&
                          !Array.isArray(cell) &&
                          "content" in (cell as object);
                        const content = isObj ? (cell as { content: ReactNode }).content : (cell as ReactNode);
                        const align = isObj
                          ? (cell as { align?: "left" | "right" | "center" }).align
                          : undefined;
                        const className = isObj ? (cell as { className?: string }).className : undefined;
                        const alignCls =
                          align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";
                        return (
                          <td
                            key={i}
                            className={`py-3 text-[14px] font-medium text-[var(--text-primary)] whitespace-nowrap ${alignCls} ${className ?? ""}`}
                            style={{ paddingLeft: cellPaddingX, paddingRight: cellPaddingX }}
                          >
                            {content}
                          </td>
                        );
                      })}
                    </tr>
                  </tfoot>
                );
              }
              return <tfoot>{footer as ReactNode}</tfoot>;
            })()}
          </table>
        </div>

        {showEmpty && emptyState && (
          <div
            className="flex flex-1 w-full items-center justify-center"
            style={{ minHeight: reservedHeight != null ? 0 : 320 }}
          >
            {emptyState}
          </div>
        )}
      </div>

      {renderMobileCard && (
        <div className="md:hidden flex flex-col" style={rootVars} aria-busy={isLoading || undefined}>
          {(() => {
            if (isLoading) {
              return Array.from({ length: skeletonRowCount }, (_, skeletonCardIndex) => (
                <div
                  key={`sk-${skeletonCardIndex}`}
                  className="flex flex-col border-b border-[color:var(--dt-row-border)] px-4 py-3"
                >
                  <Skeleton width="60%" height={SKELETON_BAR_HEIGHT} />
                  <Skeleton width="40%" height={SKELETON_SECONDARY_BAR_HEIGHT} />
                </div>
              ));
            }
            const flat = isGrouped ? groups!.flatMap((g) => g.rows as T[]) : sortedData;
            return flat.length === 0
              ? mobileEmpty
              : flat.map((row, index) =>
                  renderMobileCard(row, {
                    row,
                    index,
                    isSelected: selection?.selected.has(rowKey(row)) ?? false,
                  }),
                );
          })()}
        </div>
      )}
    </>
  );
}

export type {
  Column,
  SlotColumn,
  SortState,
  SortDirection,
  CellContext,
  HeaderContext,
  SlotHeaderContext,
  SelectionConfig,
  GroupConfig,
  DataTableAppearance,
} from "./types";
