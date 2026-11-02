/** A leading cell of the table (slot or data column) and its declared width. */
export interface LeadingCellWidth {
  cellId: string;
  width: number | string | undefined;
}

/** Where a pinned leading cell sticks, and whether it is the last one (the one casting the scroll edge shadow). */
export interface StickyCellPlacement {
  /** Offset (px) from the table's left edge: the widths of the pinned cells before it. */
  left: number;
  /**
   * The cell's px width, held exactly (an auto-layout table may otherwise draw it
   * narrower, opening a gap before the next pinned cell). Undefined when the cell
   * declares no px width — only possible for the last pinned cell.
   */
  fixedWidth: number | undefined;
  isLastStickyCell: boolean;
}

/**
 * Places the first `stickyCellCount` cells (leading slots, then data columns, in
 * render order) at cumulative left offsets. Each pinned cell but the last needs a
 * numeric `width`, since the next one sticks at the sum of those widths.
 *
 * Throws when the table has fewer cells than asked to pin, or when a cell that
 * another sticks beside has no px width — configuration errors that would
 * otherwise draw pinned columns overlapping each other.
 */
export function resolveStickyCellPlacements(
  orderedCells: readonly LeadingCellWidth[],
  stickyCellCount: number,
): ReadonlyMap<string, StickyCellPlacement> {
  const placements = new Map<string, StickyCellPlacement>();
  if (stickyCellCount <= 0) return placements;
  if (!Number.isInteger(stickyCellCount)) {
    throw new Error(`DataTable stickyLeadingColumnCount must be a whole number; got ${stickyCellCount}.`);
  }
  if (orderedCells.length < stickyCellCount) {
    throw new Error(
      `DataTable stickyLeadingColumnCount is ${stickyCellCount} but the table has ${orderedCells.length} columns.`,
    );
  }

  let left = 0;
  for (let cellIndex = 0; cellIndex < stickyCellCount; cellIndex += 1) {
    const cell = orderedCells[cellIndex];
    const isLastStickyCell = cellIndex === stickyCellCount - 1;
    placements.set(cell.cellId, {
      left,
      fixedWidth: typeof cell.width === "number" ? cell.width : undefined,
      isLastStickyCell,
    });
    if (isLastStickyCell) break;
    if (typeof cell.width !== "number") {
      throw new Error(
        `DataTable stickyLeadingColumnCount: "${cell.cellId}" needs a px width so the next pinned column can stick beside it.`,
      );
    }
    left += cell.width;
  }
  return placements;
}
