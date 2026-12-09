import type { ComponentDocs } from '../component-guides'

// 1 BulkActionBar in W&B (Dec 2026). Made for DataTable's renderBulkBar: count on the left (14px medium,
// tabular), a ghost "Clear" button, then your actions. 8 × 12px padding, --surface-grey, 1px line under.
// No live region: count changes aren't announced.
export const bulkActionBar: ComponentDocs = {
  guide: {
    useFor: ['Acting on many selected table rows at once: approve, export, move.'],
    avoid: [
      { when: 'An action on one row', use: 'a button in the row', source: 'proposed' },
      { when: 'Page-level actions', use: 'Button in the page header', slug: 'button', source: 'proposed' },
    ],
    rules: [
      { text: 'Data Table shows it only while rows are selected.', source: 'code' },
      { text: 'Count first: “3 selected · 120 units”.', source: 'code' },
      { text: 'One primary action, small. Others outline.', source: 'proposed' },
      { text: 'Always pass `onClear`.', source: 'proposed' },
    ],
    doDont: [{ do: 'Count, Clear, one main action.', dont: 'Many primary buttons.' }],
    debt: ['A change in the count isn’t announced.'],
    replaces: [
      { portal: 'W&B · /buying', built: 'BulkActionBar in BulkPoDetailModal', fix: '`BulkActionBar` from the DS.', source: 'code' },
    ],
    related: ['data-table', 'table-shell', 'button'],
  },
  a11y: {
    builtIn: ['Clear is a real button.', 'The count is text.'],
    yourJob: ['Announce the count when it changes (a polite live region).', 'Name actions by what they do: “Approve 3”.'],
    specs: [
      { item: 'Count', spec: '14px medium' },
      { item: 'Padding', spec: '8 × 12px' },
      { item: 'Gap', spec: '12px; 8px between buttons' },
      { item: 'Fill', spec: '`--surface-grey`' },
    ],
    keyboard: [{ key: 'Tab', does: 'Clear, then your actions.' }],
    screenReader: [
      { when: 'Count', reads: '“3 selected”', ok: true },
      { when: 'Rows picked', reads: 'Nothing new', ok: false },
    ],
    doDont: [{ do: 'Action says how many.', dont: '“Go”.' }],
    gaps: ['Count changes not announced.'],
    check: ['Select rows with a screen reader on: do you hear the count?'],
    forClaude: ['`renderBulkBar={(rows) => <BulkActionBar selectedLabel={`${rows.length} selected`} onClear={clearSelection}><Button size="sm">Approve</Button></BulkActionBar>}`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Bulk Action Bar', parts: [
      { name: 'Count', note: '14px medium.' },
      { name: 'Clear', note: 'Ghost button.' },
      { name: 'Action', note: 'Yours, usually one.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Padding', '8 × 12px'], ['Fill', '`--surface-grey`'], ['Line', '1px `--border` under'], ['Clear text', '“Clear” (`clearLabel`)']] }],
  },
}
