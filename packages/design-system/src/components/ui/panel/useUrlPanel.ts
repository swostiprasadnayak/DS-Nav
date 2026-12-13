"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

/*
 * Open panels and active tabs kept in the address bar, so a link or a reload brings back the same
 * view. Plain browser APIs only (URLSearchParams, history, popstate): no router import, so any
 * React app can use them. In a Next.js app, the writes here reach `useSearchParams` (Next patches
 * `history.pushState` / `replaceState`).
 *
 * `pushState` and `replaceState` fire no event, so every write here also sends URL_CHANGE_EVENT:
 * each hook on the page re-reads the address, and a panel and its tab see each other's changes.
 * The other way round, a router push on the same page (a Next `<Link href="?panel=…">`) fires no
 * popstate; where the browser has the Navigation API its `currententrychange` covers that,
 * elsewhere open panels with the hook's `open`.
 */

const URL_CHANGE_EVENT = "navanta:url-search-change";

/** The Navigation API, where the browser has it: it reports every change of entry, router pushes included. */
type EntryChangeSource = Pick<EventTarget, "addEventListener" | "removeEventListener">;
const navigationApi = () => (window as Window & { navigation?: EntryChangeSource }).navigation;

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(URL_CHANGE_EVENT, onChange);
  navigationApi()?.addEventListener("currententrychange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(URL_CHANGE_EVENT, onChange);
    navigationApi()?.removeEventListener("currententrychange", onChange);
  };
}

const readSearch = () => window.location.search;
/** No address on the server: everything reads as closed / default until the page hydrates. */
const readServerSearch = () => "";

/** The current query string; re-renders when any hook (or the browser's Back / Forward) changes it. */
function useSearch(): string {
  return useSyncExternalStore(subscribe, readSearch, readServerSearch);
}

/**
 * Changes the query string in place. Built from the live address each time, so two writes in a row
 * (open a panel, then pick its tab) keep each other's parameters.
 */
function writeSearch(mode: "push" | "replace", change: (params: URLSearchParams) => void) {
  const params = new URLSearchParams(window.location.search);
  change(params);
  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
  // `null` state, as Next.js documents: its patched history then copies in its own router state.
  if (mode === "push") window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(URL_CHANGE_EVENT));
}

/**
 * Open pushes a history entry, so the browser's Back closes the panel instead of leaving the page;
 * switching records while open replaces it, so one Back always closes. Closing with the panel's own
 * control pops the entry it pushed, leaving history as it was. A panel opened from a shared link has
 * no entry of its own to pop, so closing it just removes its parameters.
 */
function usePanelHistory(isOpen: boolean) {
  const hasPushed = useRef(false);

  // Back may close the panel by itself (popping our entry): forget it, so a close that follows
  // doesn't pop a second, unrelated entry.
  useEffect(() => {
    if (!isOpen) hasPushed.current = false;
  }, [isOpen]);

  const open = useCallback(
    (change: (params: URLSearchParams) => void) => {
      if (isOpen) {
        writeSearch("replace", change);
        return;
      }
      hasPushed.current = true;
      writeSearch("push", change);
    },
    [isOpen],
  );

  const close = useCallback((keys: readonly string[]) => {
    if (hasPushed.current) {
      hasPushed.current = false;
      window.history.back();
      return;
    }
    writeSearch("replace", (params) => {
      for (const key of keys) params.delete(key);
    });
  }, []);

  return { open, close };
}

export interface UrlPanelOptions {
  /** The query parameter that holds the open record's id. Default `'panel'`. */
  param?: string;
  /**
   * Other parameters that belong to the panel (its own tab): removed when it closes, and cleared when
   * it opens from closed. Kept while paging between records. Default none.
   */
  clearOnClose?: readonly string[];
}

export interface UrlPanel {
  /** The open record's id (`?panel=PO-4502`), or null when the panel is closed. */
  id: string | null;
  /** True while a record is open. */
  isOpen: boolean;
  /** Opens the panel on this record. Back closes it. */
  open: (id: string) => void;
  /** Closes the panel. */
  close: () => void;
}

const NO_KEYS: readonly string[] = [];

/**
 * The record open in a detail panel, kept in `?panel=<id>`. Pass `isOpen` and `close` to
 * `DetailPanelShell`; call `open(id)` from the list. `id` is null as soon as the panel closes, so
 * keep the last one for the title while the panel slides out.
 *
 *   const panel = useUrlPanel()
 *   <DetailPanelShell open={panel.isOpen} onClose={panel.close} title={lastOpenId}>…</DetailPanelShell>
 */
export function useUrlPanel({ param = "panel", clearOnClose = NO_KEYS }: UrlPanelOptions = {}): UrlPanel {
  const search = useSearch();
  const id = new URLSearchParams(search).get(param);
  const isOpen = id != null;
  const { open: openEntry, close: closeEntry } = usePanelHistory(isOpen);

  const open = useCallback(
    (nextId: string) => {
      if (nextId === id) return;
      openEntry((params) => {
        if (!isOpen) for (const key of clearOnClose) params.delete(key);
        params.set(param, nextId);
      });
    },
    [openEntry, param, clearOnClose, id, isOpen],
  );
  const close = useCallback(() => closeEntry([param, ...clearOnClose]), [closeEntry, param, clearOnClose]);

  return { id, isOpen, open, close };
}

export interface UrlPanelByKind {
  /** Which kind of record is open (`?panel=order`), or null when the panel is closed. */
  kind: string | null;
  /** That record's id (`?order=PO-4502`), or null. */
  id: string | null;
  /** True while a record is open. */
  isOpen: boolean;
  /** Opens the panel on a record of this kind. Back closes it. */
  open: (kind: string, id: string) => void;
  /** Closes the panel. */
  close: () => void;
}

/**
 * One panel for several kinds of record, kept as `?panel=<kind>&<kind>=<id>`. `kinds` lists every
 * kind the page can open, so closing clears whichever was open.
 *
 *   const panel = useUrlPanelByKind(['order', 'supplier'])
 *   panel.open('supplier', 'S-12')   // ?panel=supplier&supplier=S-12
 */
export function useUrlPanelByKind(
  kinds: readonly string[],
  { param = "panel", clearOnClose = NO_KEYS }: UrlPanelOptions = {},
): UrlPanelByKind {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const kind = params.get(param);
  const id = kind ? params.get(kind) : null;
  const isOpen = kind != null;
  const { open: openEntry, close: closeEntry } = usePanelHistory(isOpen);

  const open = useCallback(
    (nextKind: string, nextId: string) => {
      if (nextKind === kind && nextId === id) return;
      openEntry((params) => {
        // One record at a time: drop the id of whichever kind was open.
        for (const key of kinds) params.delete(key);
        if (!isOpen) for (const key of clearOnClose) params.delete(key);
        params.set(param, nextKind);
        params.set(nextKind, nextId);
      });
    },
    [openEntry, param, kinds, clearOnClose, kind, id, isOpen],
  );
  const close = useCallback(
    () => closeEntry([param, ...kinds, ...clearOnClose]),
    [closeEntry, param, kinds, clearOnClose],
  );

  return { kind, id, isOpen, open, close };
}

/**
 * The active tab, kept in `?tab=<id>`. The default tab leaves the parameter out, so plain links
 * stay short. Changing tabs replaces the history entry: Back leaves the page or panel, not the tab.
 * Works with `Tabs` (`activeTab={tab} onChange={setTab}`) inside a page or a URL-opened panel.
 */
export function useTabParam(defaultTab: string, param = "tab"): [string, (id: string) => void] {
  const search = useSearch();
  const tab = new URLSearchParams(search).get(param) ?? defaultTab;

  const setTab = useCallback(
    (id: string) => {
      if (id === tab) return;
      writeSearch("replace", (params) => {
        if (id === defaultTab) params.delete(param);
        else params.set(param, id);
      });
    },
    [tab, defaultTab, param],
  );

  return [tab, setTab];
}
