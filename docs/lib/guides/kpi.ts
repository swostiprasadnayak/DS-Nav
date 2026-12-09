import type { ComponentDocs } from '../component-guides'

// KpiStatCard: 103 uses across 6 portals; KpiGrid lays them out; KpiProgressCard 22. Comparison card unused.
// Title 14px semibold, value 24px semibold, trend badge 30px with arrow. Info icon 14px; with a string it
// gets a tooltip. Loading sets aria-busy.
export const kpi: ComponentDocs = {
  guide: {
    useFor: ['A row of headline numbers at the top of a page.'],
    avoid: [
      { when: 'A number inside a panel', use: 'KPI Figure Tile', slug: 'kpi-figure-tile', source: 'proposed' },
      { when: 'A trend over time', use: 'Line Chart', slug: 'line-chart', source: 'proposed' },
    ],
    options: [{ title: 'Card', rows: [
      { value: 'KpiStatCard', when: 'Number, change, trend. The default.', source: 'code' },
      { value: 'KpiProgressCard', when: 'Progress to a target.', source: 'code' },
      { value: 'KpiBreakdownCard', when: 'A number split into parts.', source: 'code' },
      { value: 'KpiComparisonCard', when: 'Two numbers side by side. Not used.', source: 'code' },
    ] }],
    rules: [
      { text: 'Three to five cards in a `KpiGrid`.', source: 'proposed' },
      { text: 'Title is 1–3 words; the number carries the meaning.', source: 'proposed' },
      { text: 'Put units in `valueUnit`, not the title.', source: 'code' },
      { text: 'Always give `change` text with a `trend`.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short title, number, change.', dont: 'Long title, no change.' }],
    related: ['kpi-figure-tile', 'card', 'line-chart'],
  },
  a11y: {
    builtIn: ['The trend has an arrow and text, not colour alone.', 'Loading is announced as busy.'],
    yourJob: ['Write `change` as words: “+8% vs last week”.', 'Put long help in `info` text, not the title.'],
    specs: [
      { item: 'Title', spec: '14px semibold' },
      { item: 'Value', spec: '24px semibold' },
      { item: 'Trend badge', spec: '30px, 14px text, arrow' },
      { item: 'Corners', spec: '8px' },
      { item: 'Padding', spec: '16px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches the value when it’s clickable.' }],
    screenReader: [{ when: 'Card', reads: '“Open orders, 1,240, +8% vs last week”', ok: true }],
    doDont: [{ do: 'Change in words with the arrow.', dont: 'A coloured number alone.' }],
    check: ['Read the card aloud: does it make sense without colour?'],
    forClaude: ['`<KpiGrid><KpiStatCard title="Open orders" value="1,240" change="+8% vs last week" trend="up" /></KpiGrid>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Stat card', parts: [
      { name: 'Title', note: '14px semibold.' },
      { name: 'Value', note: '24px semibold.' },
      { name: 'Trend', note: 'Arrow and change text.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Min height', '128px'], ['Padding', '16px'], ['Corners', '8px'], ['Trend badge', '30px tall']] }],
  },
}
