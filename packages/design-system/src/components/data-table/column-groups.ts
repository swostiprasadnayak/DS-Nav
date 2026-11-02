import type { ColumnGroup, ColumnGroupTone } from "./types";

/** Height (px) of the column-group band row: a 28px band and its 1px line. */
export const COLUMN_GROUP_ROW_HEIGHT = 29;

/**
 * Tones a group takes when it names none, in turn by its place in
 * `columnGroups` — the bands read blue, green, blue, … across the table.
 */
export const ALTERNATING_COLUMN_GROUP_TONES: readonly ColumnGroupTone[] = ["blue", "green"];

/** A run of adjacent header cells under one group: one `<th colSpan>` in the band row. */
export interface ColumnGroupBand {
  kind: "band";
  group: ColumnGroup;
  tone: ColumnGroupTone;
  /** How many header cells the band spans. */
  cellCount: number;
  /** Id of the band's first cell (a column key or slot id) — its React key. */
  firstCellId: string;
  /** True when the band starts after the first data column: a divider runs down its left edge. */
  hasStartDivider: boolean;
}

/** A cell in no group: its own heading spans both header rows. */
export interface UngroupedHeaderCell {
  kind: "ungrouped";
  cellId: string;
}

export type ColumnGroupRowCell = ColumnGroupBand | UngroupedHeaderCell;

export interface ColumnGroupLayout {
  /** The band row, left to right. */
  bandRowCells: ColumnGroupRowCell[];
  /** Cells that sit under a band — their headings go in the second header row. */
  groupedCellIds: ReadonlySet<string>;
  /** Data columns that start a band with a divider (heading and body cells take it too). */
  dividerColumnKeys: ReadonlySet<string>;
}

export interface HeaderCellIds {
  leadingSlotIds: readonly string[];
  columnKeys: readonly string[];
  trailingSlotIds: readonly string[];
}

/** The tone a group draws in: its own, else the next in the alternation by its index. */
export function resolveColumnGroupTone(group: ColumnGroup, groupIndex: number): ColumnGroupTone {
  return group.tone ?? ALTERNATING_COLUMN_GROUP_TONES[groupIndex % ALTERNATING_COLUMN_GROUP_TONES.length];
}

/**
 * Lays the column groups over the header's cells (leading slots, the visible
 * data columns in order, trailing slots). Adjacent cells of one group form a
 * band; a group split by `visibleKeys` reordering draws a band per run, each
 * labelled. Returns null when no visible cell belongs to a group, so the
 * header stays one row.
 *
 * Throws when a cell is named by two groups — a configuration error that
 * would otherwise draw one of them silently short.
 */
export function resolveColumnGroupLayout(
  cellIds: HeaderCellIds,
  columnGroups: readonly ColumnGroup[] | undefined,
): ColumnGroupLayout | null {
  if (!columnGroups || columnGroups.length === 0) return null;

  const groupIndexByCellId = new Map<string, number>();
  columnGroups.forEach((group, groupIndex) => {
    for (const cellId of group.columnKeys) {
      const claimingGroupIndex = groupIndexByCellId.get(cellId);
      if (claimingGroupIndex !== undefined && claimingGroupIndex !== groupIndex) {
        throw new Error(
          `DataTable columnGroups: "${cellId}" is in both "${columnGroups[claimingGroupIndex].key}" and "${group.key}".`,
        );
      }
      groupIndexByCellId.set(cellId, groupIndex);
    }
  });

  const orderedCellIds = [...cellIds.leadingSlotIds, ...cellIds.columnKeys, ...cellIds.trailingSlotIds];
  const firstColumnKey = cellIds.columnKeys[0];
  const columnKeySet = new Set(cellIds.columnKeys);

  const bandRowCells: ColumnGroupRowCell[] = [];
  const groupedCellIds = new Set<string>();
  const dividerColumnKeys = new Set<string>();
  let openBand: ColumnGroupBand | null = null;
  let openBandGroupIndex = -1;

  for (const cellId of orderedCellIds) {
    const groupIndex = groupIndexByCellId.get(cellId);
    if (groupIndex === undefined) {
      openBand = null;
      openBandGroupIndex = -1;
      bandRowCells.push({ kind: "ungrouped", cellId });
      continue;
    }
    groupedCellIds.add(cellId);
    if (openBand && openBandGroupIndex === groupIndex) {
      openBand.cellCount += 1;
      continue;
    }
    const hasStartDivider = columnKeySet.has(cellId) && cellId !== firstColumnKey;
    if (hasStartDivider) dividerColumnKeys.add(cellId);
    openBand = {
      kind: "band",
      group: columnGroups[groupIndex],
      tone: resolveColumnGroupTone(columnGroups[groupIndex], groupIndex),
      cellCount: 1,
      firstCellId: cellId,
      hasStartDivider,
    };
    openBandGroupIndex = groupIndex;
    bandRowCells.push(openBand);
  }

  if (groupedCellIds.size === 0) return null;
  return { bandRowCells, groupedCellIds, dividerColumnKeys };
}
