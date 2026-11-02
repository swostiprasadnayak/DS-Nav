"use client";

/* ─────────────────────────────────────────────
 *  Table loading context
 *  `TableShell` owns the page (it knows `pageSize` and whether the query behind
 *  it is in flight); the `DataTable` it wraps owns the rows. This context lets
 *  the shell hand both facts down so the consumer passes `isLoading` ONCE, on
 *  the shell, and the table inside picks it up — while a `DataTable` used on its
 *  own (no shell) behaves exactly as before.
 * ───────────────────────────────────────────── */

import { createContext, useContext } from "react";

export interface TableLoadingContextValue {
  /** The shell's `isLoading`. A DataTable's own `isLoading` prop overrides it. */
  isLoading: boolean;
  /** Rows per page — what a first-load skeleton reserves when nothing is on screen yet. */
  pageSize: number;
}

export const TableLoadingContext = createContext<TableLoadingContextValue | null>(null);

/** The enclosing `TableShell`'s loading state, or `null` outside a shell. */
export function useTableLoadingContext(): TableLoadingContextValue | null {
  return useContext(TableLoadingContext);
}
