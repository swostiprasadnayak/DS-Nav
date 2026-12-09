import type { ComponentDocs } from '../component-guides'

// 18 Accordions across 3 portals (Dec 2026); variant: default 8, separated 7, bordered 3. Header buttons
// with aria-expanded; panels are named regions. Focus ring 1px. Opening animates 200ms.
export const accordion: ComponentDocs = {
  guide: {
    useFor: ['Long detail people need only sometimes: terms, history, the reasoning.'],
    avoid: [
      { when: 'Switching between views', use: 'Tabs', slug: 'tabs', source: 'proposed' },
      { when: 'Content everyone needs', use: 'show it open', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'default', when: 'Lines between rows.', source: 'code' },
      { value: 'separated', when: 'Each row its own box.', source: 'code' },
      { value: 'bordered', when: 'One box around all rows.', source: 'code' },
    ] }],
    rules: [
      { text: 'Header says what’s inside: “Price history”, not “More”.', source: 'proposed' },
      { text: 'Open the first row if most people need it (`defaultOpen`).', source: 'proposed' },
      { text: 'Let several open (`multiple`) when people compare.', source: 'proposed' },
    ],
    doDont: [{ do: 'Headers name what’s inside.', dont: '“More”, “Details”.' }],
    debt: ['The focus ring is 1px.', 'The open animation ignores reduced motion.'],
    replaces: [{ portal: 'Supply chain demo · /baladna/board, /baladna/release', built: 'Collapsible card in DetailGrid', fix: '`Accordion variant="separated"`.', source: 'code' }],
    related: ['tabs', 'card', 'panel-info-grid'],
  },
  a11y: {
    builtIn: ['Headers are buttons that say expanded or collapsed.', 'Each panel is a region named by its header.'],
    yourJob: ['Put the accordion under a heading that names the group.'],
    specs: [
      { item: 'Header', spec: '14px medium, 16px padding' },
      { item: 'Chevron', spec: 'Turns when open' },
      { item: 'Focus ring', spec: '1px. Needs 2px' },
      { item: 'Motion', spec: '200ms. Ignores reduced motion' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves header to header.' }, { key: 'Enter / Space', does: 'Opens or closes.' }],
    screenReader: [{ when: 'Header', reads: '“Price history, button, collapsed”', ok: true }],
    doDont: [{ do: 'Clear header text.', dont: '“Click to expand”.' }],
    gaps: ['The focus ring is 1px.', 'Animation ignores reduced motion.'],
    check: ['Tab to a header, press Enter: it opens and says expanded.'],
    forClaude: ['`<Accordion variant="separated" items={[{ title: "Price history", content: … }]} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Accordion', parts: [
      { name: 'Header', note: '14px medium. A button.' },
      { name: 'Chevron', note: 'Turns when open.' },
      { name: 'Panel', note: 'Shown when open.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Header padding', '16px'], ['Corners', '8px (bordered, separated)'], ['Gap', '16px (separated)'], ['Motion', '200ms']] }],
  },
}
