import type { ComponentDocs } from '../component-guides'

// 49 PanelInfoGrids in 4 portals (Dec 2026). Title span (14px medium) over a #f8fafc box of rows:
// label 13px grey left, value 14px medium right, 1px lines. Link values are plain <a>. No list or dl.
// layout="stacked" (Dec 2026, from the supply-chain DetailGrid / RecordCard Field): a <dl> grid of label-over-value
// items, gap 24 × 16, padding 16; copyValue adds CopyButton md; source is a 12px truncated line; tone danger.
export const panelInfoGrid: ComponentDocs = {
  guide: {
    useFor: [
      'Facts about one record in a Detail Panel: supplier, due date, PO number.',
      'A record’s facts, label over value, two or more to a row.',
    ],
    avoid: [
      { when: 'Many rows to compare', use: 'Data Table', slug: 'data-table', source: 'proposed' },
      { when: 'Events in order', use: 'Panel Timeline', slug: 'panel-timeline', source: 'proposed' },
    ],
    options: [{ title: 'Layout', rows: [
      { value: 'layout="inline"', when: 'Default. A narrow panel with short values.', source: 'code' },
      { value: 'layout="stacked"', when: 'A wide panel, or long values: addresses, emails.', source: 'team' },
      { value: 'columns', when: 'Stacked only. 2 by default; up to 4 on a wide page.', source: 'code' },
    ] }],
    rules: [
      { text: 'Labels are 1–2 words.', source: 'proposed' },
      { text: 'Four to eight rows; split more into two grids.', source: 'proposed' },
      { text: 'Set `link` and `href` when the value opens its own page.', source: 'code' },
      { text: 'Icons on every row or none.', source: 'proposed' },
      { text: 'Add `copyValue` only where people retype the value elsewhere.', source: 'team' },
      { text: 'Add `source` only when someone would check where a fact came from.', source: 'team' },
      { text: '`tone="danger"` only for a fact that needs action.', source: 'proposed' },
      { text: 'Set `onSelect` when the fact has its own place to open.', source: 'team' },
    ],
    doDont: [
      { do: 'Short labels, plain values.', dont: 'Sentences as labels.' },
      { do: 'Long values stacked, each in its own column.', dont: 'Long values squeezed beside their labels.' },
    ],
    debt: [
      'Side-by-side rows aren’t a list, so screen readers don’t pair label and value. Stacked rows are.',
      'The title isn’t a heading.',
      'Side-by-side links use the brand purple; stacked links use link blue.',
    ],
    replaces: [
      { portal: 'Shaw dealer health · /buying/action-center, /buying/opportunities', built: 'Info rows in DetailGrid', fix: '`PanelInfoGrid layout="stacked"`.', source: 'code' },
      { portal: 'Supply chain demo', built: 'RecordCard Field, DetailGrid', fix: '`layout="stacked"` with `copyValue`, `source`, `onSelect`.', source: 'code' },
      { portal: 'Shaw manufacturing', built: 'DetailGrid', fix: '`layout="stacked"`.', source: 'code' },
      { portal: 'Baladna AP', built: 'RecordCard Field', fix: '`layout="stacked"` with `copyValue`.', source: 'code' },
      { portal: 'Allison · /vendors', built: 'ProfileField', fix: '`PanelInfoGrid`.', source: 'code' },
    ],
    related: ['detail-panel', 'panel-timeline', 'spec-card'],
  },
  a11y: {
    builtIn: [
      'Labels come before values in reading order.',
      'Link values are real links.',
      'Stacked rows are a list: each label is read with its value.',
      'Copy buttons are named after the label: “Copy order number”.',
    ],
    yourJob: ['Keep each label clear alone: “Due”, not “Date”.', 'Put a heading above when the panel has several grids.'],
    specs: [
      { item: 'Label', spec: '13px grey. 7.6 : 1' },
      { item: 'Value', spec: '14px medium' },
      { item: 'Row', spec: '16 × 12px padding' },
      { item: 'Source line', spec: '12px grey, one line' },
      { item: 'Danger value', spec: 'Danger red on the grey box' },
      { item: 'Box', spec: '#f8fafc, 16px corners' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Reaches link values and copy buttons only.' },
      { key: 'Enter', does: 'Opens a link value, or copies.' },
    ],
    screenReader: [
      { when: 'A side-by-side row', reads: '“Supplier” then “Globex”, as two lines', ok: true },
      { when: 'A stacked row', reads: '“Supplier, Globex”, as one item in a list', ok: true },
      { when: 'Its copy button', reads: '“Copy order number, button”', ok: true },
    ],
    doDont: [{ do: 'Clear labels.', dont: 'Values with no label.' }],
    gaps: ['Side-by-side rows have no list structure.', 'Title isn’t a heading.'],
    check: ['Read the rows aloud: is each value clear from its label?', 'Tab to a copy button: it says what it copies.'],
    forClaude: [
      '`<PanelInfoGrid title="Order" rows={[{ label: "Supplier", value: "Globex" }, { label: "PO", value: "4502", link: true, href: "/po/4502" }]} />`.',
      'Stacked (a `<dl>`): `<PanelInfoGrid layout="stacked" columns={2} title="Order" rows={[{ label: "Order number", value: "ORD-1847", copyValue: "ORD-1847" }, { label: "Due", value: "12 Mar", tone: "danger", source: "From the supplier" }, { label: "Supplier", value: "Globex", onSelect: openSupplier }]} />`.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Panel Info Grid', parts: [
      { name: 'Title', note: '14px medium.' },
      { name: 'Label', note: '13px grey, optional icon.' },
      { name: 'Value', note: '14px medium, right.' },
      { name: 'Link value', note: 'Accent colour.' },
    ] }, { title: 'Stacked', parts: [
      { name: 'Label', note: '13px grey, optional icon.' },
      { name: 'Value', note: '14px medium. Wraps in its column.' },
      { name: 'Copy button', note: 'Optional, right after the value.' },
      { name: 'Source', note: 'Optional. 12px grey, one line.' },
    ] }],
    specs: [
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Box', 'Light grey, #f8fafc'], ['Corners', '16px'], ['Row padding', '16 × 12px'], ['Divider', '1px, default border colour']] },
      { title: 'Stacked', columns: ['Part', 'Value'], rows: [['Columns', '2 (`columns`, 1–4)'], ['Gap', '24px across, 16px down'], ['Padding', '16px'], ['Label to value', '4px'], ['Copy button', '14px icon, 8px after the value'], ['Danger value', 'Danger pill red']] },
    ],
  },
}
