/**
 * DataTable visual defaults. Override per-table via the matching prop —
 * new tables should stick with these for visual consistency.
 */
export const DATA_TABLE_DEFAULTS = {
  rowHeight: 56,
  headerHeight: 50,
  /** Width of the auto-added selection checkbox slot (px). */
  selectionSlotWidth: 44,
  /**
   * Fallback skeleton row count when isLoading — used only when neither the
   * on-screen row count nor an enclosing TableShell's pageSize is known.
   */
  loadingRowCount: 8,
  /** Compact variant — used by small static modal tables. */
  compactRowHeight: 36,
  compactHeaderHeight: 36,
} as const;

/** The `id` of the slot column `selection` adds — name it in a column group's `columnKeys` to band it. */
export const DATA_TABLE_SELECTION_SLOT_ID = "__select";

/** The `id` of the slot column `pinnedActions` adds after the trailing slots. */
export const DATA_TABLE_PINNED_ACTIONS_SLOT_ID = "__pinned_actions";
