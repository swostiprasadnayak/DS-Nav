import type { ReactNode } from "react";
import type { Icon } from "@phosphor-icons/react";
import type { CellLayout } from "./DataTable";

export type SortDirection = "asc" | "desc";

export interface SortState {
  field: string | null;
  dir: SortDirection;
}

export interface CellContext<T> {
  row: T;
  index: number;
  isSelected: boolean;
}

export interface HeaderContext {
  sort: SortState;
}

/**
 * Declarative column — single source of truth for a column's header + body
 * cell. (Declarative `DataTable`; distinct from the compound `Table`.)
 */
export interface Column<T> {
  key: string;
  label: string;
  description?: string;
  /** Pinned visible; cannot be hidden. */
  alwaysVisible?: boolean;
  /** Click header to fire onSortChange. */
  sortable?: boolean;
  /** Server sort token. Defaults to `key`. */
  sortKey?: string;
  /**
   * Fixed width. A number is px; a `"NN%"` string is emitted verbatim into the
   * `<colgroup>` so proportional layouts reproduce exactly. Omit to flex.
   */
  width?: number | `${number}%`;
  /** Minimum px width for a flex-fit column. Ignored when `width` is set. */
  minWidth?: number;
  /** Maximum px width for a flex-fit column. Ignored when `width` is set. */
  maxWidth?: number;
  align?: "left" | "right" | "center";
  /** Render the body cell. REQUIRED — no column ships without data. */
  cell: (row: T, ctx: CellContext<T>) => ReactNode;
  /** Optional custom header content. Defaults to label + sort caret. */
  headerCell?: (ctx: HeaderContext) => ReactNode;
  cellClassName?: string | ((row: T) => string);
  headerClassName?: string;
  cellLayout?: CellLayout;
  wrapLines?: 1 | 2;
  /**
   * When true, clicks inside this cell don't bubble to `onRowClick` — for
   * interactive cells (a Select/dropdown, inline input, action button) that
   * shouldn't trigger a row navigation. Default false. (`SlotColumn` stops by
   * default; regular data columns opt in.)
   */
  stopRowClick?: boolean;
  /**
   * Which side of the label the sort caret sits on. Right-aligned numeric
   * headers often want the caret BEFORE the label. Defaults to "trailing".
   */
  caretSide?: "trailing" | "leading";
  /**
   * A smaller line under the heading's label — the period, or how the figure is
   * reached (11.5px secondary, the two lines at a 16px line height). A column
   * that sorts then draws a 12px arrow pair (`#a1a1aa` idle) instead of the 14px
   * caret. Ignored when `headerCell` is set. Default: none.
   */
  subLabel?: string;
  /**
   * Hover tooltip on the heading's label: its full name, then how the figure is
   * reached. Ignored when `headerCell` is set. Default: none.
   */
  headerTooltip?: ColumnHeaderTooltip;
  /**
   * Drawn before the label with a 4px gap — e.g. an `AiStar` marking a column
   * that belongs to the agent. Ignored when `headerCell` is set. Default: none.
   */
  headerIcon?: ReactNode;
}

/** What a column heading says on hover (`Column.headerTooltip`). */
export interface ColumnHeaderTooltip {
  /** The column's full name, at medium weight. */
  title: string;
  /** How the figure is reached, under the name at 80% opacity. */
  explanation: string;
}

export interface SlotHeaderContext<T> {
  rows: T[];
  allSelected: boolean;
  someSelected: boolean;
}

/**
 * A non-data column rendered before/after data columns — checkboxes,
 * star/watchlist buttons, expand chevrons, action menus, etc.
 */
export interface SlotColumn<T> {
  id: string;
  width: number;
  header?: (ctx: SlotHeaderContext<T>) => ReactNode;
  cell: (row: T, ctx: CellContext<T>) => ReactNode;
  headerClassName?: string;
  cellClassName?: string;
  /** When true (default), clicks inside the slot cell don't bubble to onRowClick. */
  stopRowClick?: boolean;
}

export interface SelectionConfig<T> {
  selected: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  isRowDisabled?: (row: T) => boolean;
}

/**
 * Grouped rendering. When `DataTable` receives `groups`, it renders one table
 * with a shared `<colgroup>` (so every group's columns align), and per group a
 * full-width header band row followed by that group's rows. Mutually exclusive
 * with `data`. Enables vendor-grouped / sectioned tables without a second
 * component.
 */
export interface GroupConfig<T> {
  key: string;
  /** Full-width band rendered above the group's rows (spans all columns). */
  header: ReactNode | ((ctx: { rows: readonly T[] }) => ReactNode);
  rows: readonly T[];
  /** Extra className on the band's `<td>`. */
  headerClassName?: string;
  /**
   * Rendered as a full-width row under the band when this group's `rows` is
   * empty (e.g. after a shared search/filter narrows it to zero) — for per-group
   * "No products need review." messaging. Omit to render nothing for empty groups.
   */
  emptyState?: ReactNode;
  /**
   * How the band is drawn. `"custom"` renders `header` as given inside the band's
   * `<td>`. `"section"` draws a 32px `--surface-grey` band with a `--border` line
   * under it and `header` as its label (12px / 500, secondary, tabular figures),
   * held at the table's left edge while the columns scroll sideways.
   * Default `"custom"`.
   */
  bandAppearance?: GroupBandAppearance;
  /**
   * Make a `"section"` band the group's accordion: the label becomes a button
   * with a caret (pointing down when open, right when closed) and
   * `aria-expanded`, and the group's rows are not rendered while closed.
   * Default false.
   */
  isCollapsible?: boolean;
  /** Whether a collapsible group shows its rows (controlled). Default true. */
  isOpen?: boolean;
  /** Called when a collapsible group's band is pressed — flip `isOpen`. */
  onToggle?: () => void;
  /**
   * Render no band for this group — its rows start straight under the previous
   * group (e.g. a total row that leads the table). Default false.
   */
  isHeaderHidden?: boolean;
}

/** `GroupConfig.bandAppearance`: the caller's own band content, or the DS section band. */
export type GroupBandAppearance = "custom" | "section";

/**
 * A column group's band colour. `blue`, `green` and `iris` tint the band and
 * its line and draw the icon in a matching gradient; `neutral` is a grey band
 * with a plain secondary-ink icon.
 */
export type ColumnGroupTone = "neutral" | "blue" | "green" | "iris";

/**
 * A header band over a run of adjacent columns — "Store health" over stock,
 * forecast and cover. Drawn as a `<th colSpan>` in a header row above the
 * column headings, with the label (and icon) at its start and a divider down
 * the band, heading and body cells where a band starts after the first data
 * column.
 */
export interface ColumnGroup {
  key: string;
  /** The band's name. Omit for an unlabelled band — e.g. to carry a tone over a slot column. */
  label?: string;
  /** Drawn before the label, 14px, in the tone's gradient. */
  icon?: Icon;
  /** Default: blue and green in turn by the group's place in `columnGroups`. */
  tone?: ColumnGroupTone;
  /**
   * The cells under the band: data column `key`s and/or slot column `id`s
   * (`DATA_TABLE_SELECTION_SLOT_ID` for the selection checkboxes). Adjacent
   * cells of one group share a band; a heading in no group spans both header rows.
   */
  columnKeys: readonly string[];
}

/**
 * Purely-visual knobs that let one DataTable reproduce different house styles
 * without forking. Every field is optional and defaults to the DS house style;
 * a consuming app (e.g. wb-fe) overrides these to hit pixel parity with an
 * existing bespoke design.
 */
export interface DataTableAppearance {
  /** Horizontal padding (px) for body cells. Default 12. */
  cellPaddingX?: number;
  /** Horizontal padding (px) for header cells. Default 12. */
  headerPaddingX?: number;
  /** Row bottom-border color token. Default `var(--border-light)`. */
  rowBorderColor?: string;
  /** Row hover background token. Default `var(--muted)`. */
  rowHoverBg?: string;
  /**
   *   • "default" — transparent header.
   *   • "filled"  — flat band (`headerBg`).
   *   • "capsule" — rounded `headerBg` band with `headerRadius` on the first
   *     and last header cells (sticky).
   */
  headerVariant?: "default" | "filled" | "capsule";
  /** Background for "filled"/"capsule" header. Default `var(--muted)`. */
  headerBg?: string;
  /** Corner radius (px) for the "capsule" header's outer cells. Default 8. */
  headerRadius?: number;
  /**
   * Horizontal padding (px) on the table's outer edges — the first cell's left
   * and the last cell's right in every row (headings, slots, bands, nested rows
   * and footer included), so slot columns no longer sit flush against the card.
   * Default: none (each cell keeps its own padding).
   */
  edgePaddingX?: number;
  /**
   * `"none"` drops the row's 150ms hover fade (and the row actions' 120ms fade),
   * so the fill lands at once — wanted when pinned cells paint their own fill and
   * would otherwise switch ahead of the row. Default `"default"`.
   */
  rowHoverTransition?: DataTableRowHoverTransition;
}

/** `DataTableAppearance.rowHoverTransition`: the row's hover fade, or none. */
export type DataTableRowHoverTransition = "default" | "none";

/**
 * `DataTable.pinnedActions`: the `rowActions` cluster gets its own trailing
 * column, pinned to the visible right edge while the table scrolls sideways.
 */
export interface DataTablePinnedActions {
  /** The actions column's width (px), as wide as the cluster. */
  width: number;
  /**
   * The column's heading, shown only once the table is scrolled to its end (or
   * does not scroll) — mid-scroll it would sit over another column's heading.
   * Default `"Action"`.
   */
  headerLabel?: string;
  /**
   * Widest a button in the cluster may grow (px); a longer label ends in an
   * ellipsis inside it. Default: no limit.
   */
  buttonMaxWidth?: number;
}
