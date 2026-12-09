import type { ComponentDocs } from '../component-guides'

// Usage counts (Dec 2026): 46 direct DataTables in 3 portals (scdemo, lps, te) plus 294 TableShells.
// None of the 46 sets `ariaLabel`; half use `rowHeight="auto"`. The compound `Table` is still used 4 times.
// From the code: sortable headers are a <th onClick> (no button, no Tab, no aria-sort); clickable rows
// are a <tr onClick> (no keyboard); row checkboxes are named “Select row <rowKey>”.
export const dataTable: ComponentDocs = {
  guide: {
    useFor: ['Rows of records people scan, sort or act on: orders, suppliers, invoices.', 'A small table inside a panel or dialog.'],
    avoid: [
      { when: 'A page table with search, filters and paging', use: 'Table Shell', slug: 'table-shell', source: 'code' },
      { when: 'Actions on selected rows', use: 'Bulk Action Bar', slug: 'bulk-action-bar', source: 'code' },
      { when: 'A row’s name that opens it', use: 'Text Link Button', slug: 'text-link-button', source: 'code' },
    ],
    options: [
      {
        title: 'Row height',
        rows: [
          { value: 'default', size: '56px', when: 'Page tables. Header 50px.', source: 'code' },
          { value: 'compact', size: '36px', when: 'Small tables in dialogs. Header 36px.', source: 'code' },
          { value: '"auto"', size: 'Fits', when: 'Rows with two-line cells. Half of portal tables.', source: 'proposed' },
        ],
      },
      {
        title: 'Column align',
        rows: [
          { value: 'left', when: 'Every column, numbers too.', source: 'code' },
          { value: 'right', when: 'The last column only.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Data Table is the only table. Never the compound `Table`.', source: 'code' },
      { text: 'Columns align left, numbers too. Only the last column aligns right.', source: 'code' },
      { text: 'On a page, wrap it in Table Shell. Pass the same `columns`, share one `visibleKeys`.', source: 'code' },
      { text: 'Name every table with `ariaLabel`: what it lists.', source: 'proposed' },
      { text: 'Clickable rows: also make the row’s name a Text Link Button.', source: 'proposed' },
      { text: 'Loading and empty: use `isLoading` and `emptyState`. Don’t build your own.', source: 'code' },
      { text: 'Column labels: 1–3 words, sentence case, unit in brackets: “Lead time (days)”.', source: 'proposed' },
      { text: 'Keep the default heights unless it’s a small dialog table.', source: 'code' },
    ],
    doDont: [
      { do: 'Numbers align left. Last column right.', dont: 'Numbers right-aligned mid-table.' },
      { do: 'Empty: say what’s missing.', dont: 'An empty table body.' },
      { do: 'The row’s name is a link.', dont: 'Only the row is clickable.' },
    ],
    debt: [
      'Sort headers aren’t buttons: no Tab, no Enter, and the order isn’t announced.',
      'Clickable rows can’t be reached with the keyboard.',
      'Row checkboxes read “Select row” plus the raw row key, not the row’s name.',
      'The compound `Table` was due to go in v0.5.0 and still ships.',
    ],
    replaces: [
      { portal: 'Baladna AP · /invoices, /v2/invoices', built: 'MiniTable', fix: 'Data Table with compact rows (`rowHeight={36}`).', source: 'proposed' },
      { portal: 'Baladna AP · /v2/payments', built: 'DisclosureRow', fix: '`isRowExpanded` + `renderNestedRow`.', source: 'proposed' },
      { portal: 'W&B services · /buying', built: 'BulkGroupHeader', fix: '`groups` with `selection` and `renderBulkBar`.', source: 'proposed' },
      { portal: 'Supply chain demo · /planning/dome-demand, /planning/budget', built: 'ChanBand', fix: '`groups` with a band header.', source: 'proposed', decide: true },
      { portal: 'Supply chain demo · /planning/demand, /planning/dome-policy', built: 'SplitList', fix: 'Not sure it’s a table. Needs a look.', source: 'proposed', decide: true },
    ],
    related: ['table-shell', 'bulk-action-bar', 'text-link-button'],
  },

  a11y: {
    builtIn: [
      'A real table: screen readers read the header with each cell.',
      'Loading is announced, and the table is marked busy.',
      'Row checkboxes and “Select all” have names.',
      'Row actions also show when a row has keyboard focus.',
    ],
    yourJob: [
      'Name the table: what it lists.',
      'Clickable rows? Make each row’s name a link too, so the keyboard can open it.',
      'Status in a cell: words, not just colour.',
      'Icon-only row actions: name each one.',
    ],
    specs: [
      { item: 'Text contrast', spec: '20 : 1, header and cells' },
      { item: 'Header text', spec: '13px semibold' },
      { item: 'Cell text', spec: '14px' },
      { item: 'Row height', spec: '56px. Compact 36px' },
      { item: 'Hover', spec: 'Grey fill. Never the only sign a row opens' },
      { item: 'Sort', spec: 'Caret shows the order. Must also be announced' },
      { item: 'Row borders', spec: '1px light grey. Decoration only' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves through links, checkboxes and buttons in cells.' },
      { key: 'Space', does: 'Ticks a row’s checkbox.' },
      { key: 'Enter', does: 'Opens a link in a cell. Rows themselves can’t be opened.' },
      { key: 'Tab', does: 'Skips sort headers. Sorting needs a mouse today.' },
    ],
    screenReader: [
      { when: 'Named table', reads: '“Open orders, table, 12 rows”', ok: true },
      { when: 'No name', reads: '“table, 12 rows”', ok: false },
      { when: 'Moving across a row', reads: '“Supplier, Acme Co”', ok: true },
      { when: 'Sorted column', reads: 'No sort order', ok: false },
      { when: 'Row checkbox', reads: '“Select row po-10482”', ok: false },
      { when: 'Loading', reads: '“Loading”', ok: true },
    ],
    doDont: [
      { do: 'The row’s name is a link.', dont: 'Only the row is clickable.' },
      { do: 'Status in words.', dont: 'Status as a coloured dot.' },
    ],
    gaps: [
      'Sort headers can’t be reached or used with the keyboard.',
      'Sort order isn’t announced.',
      'Clickable rows can’t be opened with the keyboard.',
      'Row checkboxes are named by the row’s raw key.',
    ],
    check: [
      'Tab through the table: you reach every link and action, and can open each row.',
      'Screen reader on: the table has a name, and each cell is read with its column.',
      'Try to sort with the keyboard. If you can’t, it’s the known gap.',
    ],
    forClaude: [
      '`ariaLabel="Open orders"` on every DataTable (and on TableShell’s table).',
      'Row click: keep `onRowClick`, render the name cell as `<TextLinkButton onClick={() => open(row)}>`, and set `stopRowClick` on that column.',
      'Statuses: `<Pill>` with words, mapped once per status.',
      'Loading and empty: `isLoading` + `loadingLabel`; `emptyState`.',
      'Never the compound `Table`; it is deprecated.',
    ],
  },

  anatomy: {
    diagrams: [
      {
        title: 'Data Table',
        parts: [
          { name: 'Header row', note: '50px. 36px when compact.' },
          { name: 'Column label', note: '13px semibold.' },
          { name: 'Sort caret', note: '12px. Only on sortable columns.' },
          { name: 'Row', note: '56px, 1px light border below.' },
          { name: 'Cell', note: '14px. Left-aligned, last column right.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Heights',
        columns: ['Kind', 'Header', 'Row'],
        rows: [
          ['Default', '50px', '56px'],
          ['Compact', '36px', '36px'],
          ['Auto', '50px', 'Fits the content'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Row border', '1px, light grey'],
          ['Row hover', 'Muted grey fill'],
          ['Checkbox column', '44px'],
          ['Loading', 'Skeleton rows: the page size, else 8'],
          ['Empty state', '320px tall, centred'],
          ['Group band', '28px tinted band over grouped columns'],
        ],
      },
    ],
  },
}
