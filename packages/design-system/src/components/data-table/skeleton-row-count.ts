/**
 * How many skeleton rows a loading table renders.
 *
 * A fixed count makes the table COLLAPSE (or grow) when it flips to the
 * skeleton and spring back when the rows land — a layout jump on every page
 * turn, sort, filter or scope change. Holding the row count steady avoids it:
 *
 *  - Mid-interaction the table was just showing `visibleRowCount` rows, so the
 *    skeleton renders exactly that many and the height does not move at all.
 *  - On a first load nothing is on screen yet, so reserve a full page
 *    (`pageSize`, when the table sits in a paginated `TableShell`).
 *  - Otherwise fall back to the DS default.
 */
export function resolveSkeletonRowCount({
  visibleRowCount,
  pageSize,
  fallbackRowCount,
}: {
  visibleRowCount: number;
  pageSize: number | undefined;
  fallbackRowCount: number;
}): number {
  if (visibleRowCount > 0) return visibleRowCount;
  // Guards a 0 / fractional / negative / NaN page size: a zero-row skeleton
  // would collapse the body to nothing — the very jump this exists to prevent.
  if (pageSize != null && Number.isFinite(pageSize) && pageSize >= 1) return Math.floor(pageSize);
  return fallbackRowCount;
}
