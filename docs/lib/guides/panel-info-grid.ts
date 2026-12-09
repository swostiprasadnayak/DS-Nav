import type { ComponentDocs } from '../component-guides'

// 49 PanelInfoGrids in 4 portals (Dec 2026). Title span (14px medium) over a #f8fafc box of rows:
// label 13px grey left, value 14px medium right, 1px lines. Link values are plain <a>. No list or dl.
export const panelInfoGrid: ComponentDocs = {
  guide: {
    useFor: ['Facts about one record in a Detail Panel: supplier, due date, PO number.'],
    avoid: [
      { when: 'Many rows to compare', use: 'Data Table', slug: 'data-table', source: 'proposed' },
      { when: 'Events in order', use: 'Panel Timeline', slug: 'panel-timeline', source: 'proposed' },
    ],
    rules: [
      { text: 'Labels are 1–2 words.', source: 'proposed' },
      { text: 'Four to eight rows; split more into two grids.', source: 'proposed' },
      { text: 'Set `link` and `href` when the value opens its own page.', source: 'code' },
      { text: 'Icons on every row or none.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short labels, plain values.', dont: 'Sentences as labels.' }],
    debt: ['Rows aren’t a list, so screen readers don’t pair label and value.', 'The title isn’t a heading.'],
    replaces: [
      { portal: 'Shaw dealer health · /buying/action-center, /buying/opportunities', built: 'Info rows in DetailGrid', fix: '`PanelInfoGrid`.', source: 'code' },
      { portal: 'Allison · /vendors', built: 'ProfileField', fix: '`PanelInfoGrid`.', source: 'code' },
    ],
    related: ['detail-panel', 'panel-timeline', 'spec-card'],
  },
  a11y: {
    builtIn: ['Labels come before values in reading order.', 'Link values are real links.'],
    yourJob: ['Keep each label clear alone: “Due”, not “Date”.', 'Put a heading above when the panel has several grids.'],
    specs: [
      { item: 'Label', spec: '13px grey. 7.6 : 1' },
      { item: 'Value', spec: '14px medium' },
      { item: 'Row', spec: '16 × 12px padding' },
      { item: 'Box', spec: '#f8fafc, 16px corners' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches link values only.' }],
    screenReader: [{ when: 'A row', reads: '“Supplier” then “Globex”, as two lines', ok: true }],
    doDont: [{ do: 'Clear labels.', dont: 'Values with no label.' }],
    gaps: ['No list structure.', 'Title isn’t a heading.'],
    check: ['Read the rows aloud: is each value clear from its label?'],
    forClaude: ['`<PanelInfoGrid title="Order" rows={[{ label: "Supplier", value: "Globex" }, { label: "PO", value: "4502", link: true, href: "/po/4502" }]} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Panel Info Grid', parts: [
      { name: 'Title', note: '14px medium.' },
      { name: 'Label', note: '13px grey, optional icon.' },
      { name: 'Value', note: '14px medium, right.' },
      { name: 'Link value', note: 'Accent colour.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Box', '`--surface-raised`'], ['Corners', '16px'], ['Row padding', '16 × 12px'], ['Divider', '1px `--border-default`']] }],
  },
}
