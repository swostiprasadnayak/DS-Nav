import type { ComponentDocs } from '../component-guides'

// TwoPaneLayout: 0 portal uses (Dec 2026). 300px list card (a <nav>) sticky 24px from the top, detail
// column (a <section>), both named. A folded list is aria-hidden.
export const twoPaneLayout: ComponentDocs = {
  guide: {
    useFor: ['A list people work through, with the picked item’s details beside it.'],
    avoid: [
      { when: 'Details now and then', use: 'Detail Panel', slug: 'detail-panel', source: 'proposed' },
      { when: 'Many columns to compare', use: 'Data Table', slug: 'data-table', source: 'proposed' },
    ],
    rules: [
      { text: 'Name both panes: `listLabel` and `detailLabel`.', source: 'code' },
      { text: 'The list scrolls inside its card; the page scrolls the detail.', source: 'code' },
      { text: 'Fold the list (`isListOpen`) for more room.', source: 'code' },
    ],
    doDont: [{ do: 'List left, details right.', dont: 'Details left.' }],
    replaces: [{ portal: 'Baladna AP · /v2/agent, /v2/rules', built: 'ReviewPage', fix: '`TwoPaneLayout`.', source: 'code' }],
    related: ['detail-panel', 'swap-button', 'selectable-list'],
  },
  a11y: {
    builtIn: ['The list is a named nav; the detail a named section.', 'A folded list is hidden from screen readers.'],
    yourJob: ['When an item is picked, tell people the detail changed.'],
    specs: [
      { item: 'List', spec: '300px, full height' },
      { item: 'Sticky', spec: '24px from the top' },
      { item: 'Gap', spec: '16px' },
    ],
    keyboard: [{ key: 'Tab', does: 'List first, then detail.' }],
    screenReader: [{ when: 'Landmarks', reads: '“Orders, navigation” then “PO 4502, region”', ok: true }],
    doDont: [{ do: 'Both panes named.', dont: 'Unnamed panes.' }],
    check: ['Screen reader landmarks: both panes listed by name.'],
    forClaude: ['`<TwoPaneLayout list={…} listLabel="Orders" detail={…} detailLabel="PO 4502" />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Two Pane Layout', parts: [
      { name: 'List', note: '300px card, sticky.' },
      { name: 'Detail', note: 'Fills the rest.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['List width', '300px (`listWidth`)'], ['Sticky top', '24px (`stickyTop`)']] }],
  },
}
