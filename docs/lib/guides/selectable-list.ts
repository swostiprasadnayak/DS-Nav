import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); the supply chain demo hand-builds ListItem. Each row is a button;
// selected = aria-current true. All rows stay in the Tab order; ↑ ↓ Home End move focus; Enter selects.
// divided: faint blue fill when selected; inset: grey fill + 1px border. Focus 2px outline.
export const selectableList: ComponentDocs = {
  guide: {
    useFor: ['The list side of a list-and-detail page: SKUs, suppliers, stores.'],
    avoid: [
      { when: 'Many columns per row', use: 'Data Table', slug: 'data-table', source: 'proposed' },
      { when: 'Choosing in a form', use: 'Radio', slug: 'radio', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'divided', when: 'Lines between rows. The default.', source: 'code' },
      { value: 'inset', when: 'Rounded rows in a card, like Two Pane Layout.', source: 'code' },
    ] }],
    rules: [
      { text: 'Primary line is the name; secondary is one short fact.', source: 'proposed' },
      { text: 'Trailing pills: one or two at most.', source: 'proposed' },
      { text: 'Name the list (`aria-label`) or wrap it in a named nav.', source: 'code' },
    ],
    doDont: [{ do: 'Name over one fact.', dont: 'Long text that gets cut off.' }],
    debt: ['Every row is a Tab stop, so long lists are slow to Tab past.'],
    replaces: [{ portal: 'Supply chain demo · /planning/demand, /planning/dome-policy', built: 'ListItem in ListPane', fix: '`SelectableList` with `SelectableListItem`.', source: 'code' }],
    related: ['two-pane-layout', 'data-table', 'detail-panel'],
  },
  a11y: {
    builtIn: ['Rows are buttons.', 'The selected row says “current”.', '↑ ↓ Home End move between rows.', '2px focus outline.'],
    yourJob: ['Name the list: `aria-label="SKUs"`.', 'Name the details button (`detailsLabel`) when you use it.'],
    specs: [
      { item: 'Row', spec: '14 × 10px (divided), 8px (inset)' },
      { item: 'Primary', spec: '14px' },
      { item: 'Secondary', spec: '12px grey. 7.6 : 1' },
      { item: 'Focus', spec: '2px outline' },
      { item: 'Selected', spec: 'Fill (+ border when inset)' },
    ],
    keyboard: [
      { key: '↑ ↓', does: 'Moves between rows.' },
      { key: 'Home / End', does: 'First or last row.' },
      { key: 'Enter / Space', does: 'Selects the row.' },
    ],
    screenReader: [{ when: 'Selected row', reads: '“FS5300, Over plan at 1 store, current, button”', ok: true }],
    doDont: [{ do: 'Selected row filled.', dont: 'Selected shown by text colour only.' }],
    gaps: ['Every row is a Tab stop.'],
    check: ['Arrow down the list: focus moves; Enter selects.', 'Screen reader on: the selected row says current.'],
    forClaude: ['`<SelectableList aria-label="SKUs" selectedId={id} onSelect={setId} appearance="inset"><SelectableListItem itemId="a" primary="FS5300" secondary="Over plan" /></SelectableList>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Selectable List', parts: [
      { name: 'Row', note: 'A button.' },
      { name: 'Primary', note: '14px.' },
      { name: 'Secondary', note: '12px grey.' },
      { name: 'Selected', note: 'Filled, marked current.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Max height', '640px, then scrolls'], ['Inset corners', '8px'], ['Selected (divided)', 'Blue 8% fill'], ['Selected (inset)', '`--muted` + 1px border']] }],
  },
}
