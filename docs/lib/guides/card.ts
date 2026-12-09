import type { ComponentDocs } from '../component-guides'

// 90 Cards across the 7 portals (Dec 2026); size sm 5, nothing else set. 16px corners, 1px border,
// soft shadow, 24px padding. Parts: Header, Title (h3), Description, Action, Content, Footer.
export const card: ComponentDocs = {
  guide: {
    useFor: ['Grouping one topic on a page: a chart, a summary, a list.'],
    avoid: [
      { when: 'One number with a label', use: 'KPI', slug: 'kpi', source: 'proposed' },
      { when: 'Settings rows', use: 'Settings Card', slug: 'settings-card', source: 'proposed' },
      { when: 'A table', use: 'Table Shell', slug: 'table-shell', source: 'proposed' },
    ],
    rules: [
      { text: 'Title names the topic, 1–4 words.', source: 'proposed' },
      { text: 'One action at most in the header (`CardAction`).', source: 'proposed' },
      { text: 'Don’t put cards inside cards.', source: 'proposed' },
      { text: 'Use `size="sm"` in dense dashboards.', source: 'code' },
    ],
    doDont: [{ do: 'One topic, one action.', dont: 'A card inside a card.' }],
    replaces: [{ portal: 'Allison · /opportunities, /tracking', built: 'EvidenceBlock card', fix: '`Card` with `CardHeader` and `CardContent`.', source: 'code' }],
    related: ['kpi', 'settings-card', 'spec-card'],
  },
  a11y: {
    builtIn: ['The title is an h3.', 'Plain container: no extra roles.'],
    yourJob: ['Check the h3 fits the page’s heading order.', 'A clickable card: make one real link or button inside, not the whole card.'],
    specs: [
      { item: 'Corners', spec: '16px (12px with `radius="lg"`)' },
      { item: 'Border', spec: '`--border`. 1.3 : 1' },
      { item: 'Title', spec: '14px semibold (15px at sm)' },
      { item: 'Padding', spec: '24px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches the controls inside.' }],
    screenReader: [{ when: 'Heading list', reads: '“Demand this week, heading level 3”', ok: true }],
    doDont: [{ do: 'One link inside is the target.', dont: 'The whole card is a click target.' }],
    check: ['Screen reader heading list: card titles are in order.'],
    forClaude: ['`<Card><CardHeader><CardTitle>Demand this week</CardTitle><CardAction>…</CardAction></CardHeader><CardContent>…</CardContent></Card>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Card', parts: [
      { name: 'Title', note: '14px semibold, an h3.' },
      { name: 'Description', note: '14px grey.' },
      { name: 'Action', note: 'Top right.' },
      { name: 'Content', note: 'Anything.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '16px'], ['Padding', '24px'], ['Gap', '24px between parts'], ['Shadow', '`shadow-sm` (`shadow="none"` to drop)']] }],
  },
}
