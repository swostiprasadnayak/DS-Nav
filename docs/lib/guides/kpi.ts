import type { ComponentDocs } from '../component-guides'

// KpiBreakdownCard is the most used (500+ tags), KpiStatCard 103, KpiProgressCard 22; KpiGrid lays them out.
// Comparison card unused.
// Title 14px semibold, value 24px semibold, trend badge 30px with arrow. Info icon 14px; with a string it
// gets a tooltip, but the icon can't take focus, so keyboards can't open it. Loading sets aria-busy.
export const kpi: ComponentDocs = {
  guide: {
    useFor: ['A row of headline numbers at the top of a page.'],
    avoid: [
      { when: 'A number inside a panel', use: 'KPI Figure Tile', slug: 'kpi-figure-tile', source: 'proposed' },
      { when: 'A trend over time', use: 'Line Chart', slug: 'line-chart', source: 'proposed' },
    ],
    options: [{ title: 'Card', rows: [
      { value: 'KpiBreakdownCard', when: 'Number with one detail line. Most used.', source: 'code' },
      { value: 'KpiStatCard', when: 'Number with a trend badge.', source: 'code' },
      { value: 'KpiProgressCard', when: 'Progress to a target.', source: 'code' },
      { value: 'KpiComparisonCard', when: 'Two numbers side by side. Not used.', source: 'code' },
    ] }],
    rules: [
      { text: 'Three to five cards in a `KpiGrid`.', source: 'proposed' },
      { text: 'Title is 1–3 words; the number carries the meaning.', source: 'proposed' },
      { text: 'Put units in `valueUnit`, not the title.', source: 'code' },
      { text: 'Always give `change` text with a `trend`.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short title, number, change.', dont: 'Long title, no change.' }],
    debt: ['The info icon’s tooltip can’t be opened by keyboard.'],
    related: ['kpi-figure-tile', 'card', 'line-chart'],
  },
  a11y: {
    builtIn: ['The trend has an arrow and text, not colour alone.', 'Loading is announced as busy.'],
    yourJob: ['Write `change` as words: “+8% vs last week”.', 'Don’t put must-know help in `info`: keyboards can’t open it.'],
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
    gaps: ['Info tooltip is mouse-only.'],
    check: ['Read the card aloud: does it make sense without colour?', 'Tab through: can you reach the info help?'],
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
