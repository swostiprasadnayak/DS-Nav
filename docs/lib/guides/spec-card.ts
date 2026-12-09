import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026). Content for a popover or hover card: lead visual, 14/600 title with
// a tag, 12px subtitle, then the body. SpecList is a real <dl>: 12px grey labels, values beside them.
export const specCard: ComponentDocs = {
  guide: {
    useFor: ['The inside of a popover or hover card about one thing: a SKU, a supplier.'],
    avoid: [
      { when: 'Facts in a side panel', use: 'Panel Info Grid', slug: 'panel-info-grid', source: 'proposed' },
      { when: 'A card on the page', use: 'Card', slug: 'card', source: 'proposed' },
    ],
    rules: [
      { text: 'Title is the item’s name; subtitle is one line.', source: 'proposed' },
      { text: 'Three to six rows in `SpecList`.', source: 'proposed' },
      { text: 'Pass `null` as a value to hide that row.', source: 'code' },
      { text: 'Lead with a picture or a Tone Icon Tile.', source: 'proposed' },
    ],
    doDont: [{ do: 'Name, one line, a few facts.', dont: 'Long paragraphs.' }],
    related: ['popover', 'panel-info-grid', 'tone-icon'],
  },
  a11y: {
    builtIn: ['Facts are a real label–value list.'],
    yourJob: ['Give the lead image alt text, or hide it if it repeats the title.', 'Make the popover holding it reachable by keyboard.'],
    specs: [
      { item: 'Title', spec: '14px semibold' },
      { item: 'Subtitle', spec: '12px grey. 7.6 : 1' },
      { item: 'List', spec: '12px, 12px between columns' },
      { item: 'Gap', spec: '10px' },
    ],
    keyboard: [{ key: '—', does: 'Whatever the popover gives.' }],
    screenReader: [{ when: 'A row', reads: '“Supplier, Globex”, paired', ok: true }],
    doDont: [{ do: 'Short labels.', dont: 'Values with no labels.' }],
    check: ['Screen reader on: each value is read with its label.'],
    forClaude: ['`<SpecCard title="FS5300" subtitle="Grant chronograph" tag={<Pill size="sm">New</Pill>}><SpecList rows={[["Supplier", "Globex"], ["Lead time", "21 days"]]} /></SpecCard>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Spec Card', parts: [
      { name: 'Lead', note: 'Picture or icon.' },
      { name: 'Title', note: '14px semibold, tag beside.' },
      { name: 'Subtitle', note: '12px grey.' },
      { name: 'Spec list', note: 'Labels and values.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Gap', '10px'], ['List gap', '4 × 12px'], ['List text', '12px'], ['Rule above', '`isRuledAbove`']] }],
  },
}
