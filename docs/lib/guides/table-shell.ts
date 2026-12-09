import type { ComponentDocs } from '../component-guides'

// 294 TableShells across all 7 portals (Dec 2026). The chrome around a DataTable: title, search, filters,
// tabs, then footer with "1–25 of 300", Pagination and a page-size Select. Loading is announced
// (role=status). Gaps: search has only a placeholder; the page-size Select isn't tied to its
// "Show per Page" text; the title is a span, not a heading.
export const tableShell: ComponentDocs = {
  guide: {
    useFor: ['Every full table on a page: search, filters, paging around a Data Table.'],
    avoid: [
      { when: 'A small table inside a panel', use: 'Data Table alone', slug: 'data-table', source: 'proposed' },
      { when: 'A short list to pick from', use: 'Selectable List', slug: 'selectable-list', source: 'proposed' },
    ],
    rules: [
      { text: 'Title names what’s in the rows: “Open orders”.', source: 'proposed' },
      { text: 'Pass `emptyState` and `noResultsState`. The shell shows them.', source: 'code' },
      { text: 'Pass `isLoading`; the Data Table inside picks it up.', source: 'code' },
      { text: 'Filters go in `facets`, not your own row of selects.', source: 'code' },
      { text: 'Search placeholder says what it searches: “Search PO or supplier”.', source: 'proposed' },
    ],
    doDont: [{ do: 'Placeholder says what it searches.', dont: '“Search…”.' }],
    debt: ['The search box has no label, only a placeholder.', 'The page-size picker has no name.', 'The title isn’t a heading.'],
    replaces: [
      { portal: 'LPS pricing · /pricing-intelligence/accounts, /pricing-intelligence/customers', built: 'Table kit', fix: '`TableShell` + `DataTable`.', source: 'code' },
      { portal: 'W&B · /buying, /floorplan/cashflow', built: 'TableShell copy', fix: '`TableShell` from the DS.', source: 'code' },
    ],
    related: ['data-table', 'applied-filter-bar', 'pagination'],
  },
  a11y: {
    builtIn: ['Loading is announced.', 'The body says it’s busy while loading.', 'Each filter chip’s remove button is named.', 'Paging is a named nav.'],
    yourJob: ['Put a heading above the shell, or know the title is plain text.', 'Until fixed, the search box is read by its placeholder only.'],
    specs: [
      { item: 'Title', spec: '14px medium' },
      { item: 'Search', spec: '32px, 8px corners' },
      { item: 'Corners', spec: '16px' },
      { item: 'Footer', spec: '“1–25 of 300”, pager, page size' },
      { item: 'Body', spec: '320px min height' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Search, filters, tabs, table, pager, page size.' },
      { key: 'Esc', does: 'Closes an open filter list.' },
    ],
    screenReader: [
      { when: 'Loading', reads: '“Loading”', ok: true },
      { when: 'Search', reads: 'The placeholder text only', ok: false },
      { when: 'Page size', reads: '“25, combobox”. No name', ok: false },
    ],
    doDont: [{ do: 'Empty and no-results screens.', dont: 'A blank body.' }],
    gaps: ['Search has no label.', 'Page-size picker has no name.', 'Title isn’t a heading.'],
    check: ['Tab to search: does a screen reader say what it’s for?', 'Filter to nothing: the no-results screen shows.'],
    forClaude: ['`<TableShell title="Open orders" totalItems={n} currentPage={p} onPageChange={setP} pageSize={s} onPageSizeChange={setS} isLoading={q.isLoading} emptyState={…}><DataTable …/></TableShell>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Table Shell', parts: [
      { name: 'Title', note: '14px medium, optional icon.' },
      { name: 'Search', note: 'Left of the toolbar.' },
      { name: 'Table', note: 'Your Data Table.' },
      { name: 'Footer', note: 'Range, pager, page size.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '16px'], ['Heading padding', '16px, 12px below'], ['Page sizes', '`pageSizeOptions`'], ['Body min height', '320px (`bodyMinHeight`)']] }],
  },
}
