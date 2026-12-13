import type { ComponentDocs } from '../component-guides'

// KpiBreakdownCard is the most used (500+ tags), KpiStatCard 103, KpiProgressCard 22; KpiGrid lays them out.
// Comparison card unused.
// Title 14px semibold, value 24px semibold, trend badge 30px with arrow. Info icon 14px; with a string it's a
// button (24px target) named "About <title>", described by the tooltip text; focus shows the tooltip.
// onOpen / href put a full-card button / link under the content, named "title: value", described by the detail
// line; inner controls stay on top. isAiAttributed: AiStar + --ai-surface wash + --ai-border edge. Loading sets aria-busy.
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
    ] }, { title: 'Stat and breakdown card options', rows: [
      { value: 'onOpen', when: 'The whole card opens a list or panel.', source: 'code' },
      { value: 'href', when: 'The whole card goes to another page.', source: 'code' },
      { value: 'infoPlacement="value"', when: 'The help is about the number, not the title.', source: 'code' },
      { value: 'isAiAttributed', when: 'An agent produced the figure.', source: 'code' },
    ] }],
    rules: [
      { text: 'Three to five cards in a `KpiGrid`.', source: 'proposed' },
      { text: 'Title is 1–3 words; the number carries the meaning.', source: 'proposed' },
      { text: 'Put units in `valueUnit`, not the title.', source: 'code' },
      { text: 'Always give `change` text with a `trend`.', source: 'proposed' },
      { text: 'Open the whole card (`onOpen` or `href`) or only the value (`onValueClick`), not both.', source: 'proposed' },
      { text: 'Use `href` when the card goes to a page, so it reads as a link.', source: 'proposed' },
      { text: 'AI look (`isAiAttributed`) only on figures an agent produced.', source: 'team' },
    ],
    doDont: [
      { do: 'Short title, number, change.', dont: 'Long title, no change.' },
      { do: 'AI look on the agent’s figure only.', dont: 'AI look on every card.' },
    ],
    replaces: [
      { portal: 'Shaw mfg · /p-card', built: '`linkProps` on KpiBreakdownCard', fix: '`onOpen` or `href`.', source: 'code' },
      { portal: 'W&B · /buying', built: 'KpiCard `irisAttributed`', fix: '`KpiBreakdownCard` with `isAiAttributed`.', source: 'code' },
    ],
    related: ['kpi-figure-tile', 'card', 'line-chart', 'donut-chart'],
  },
  a11y: {
    builtIn: [
      'The trend has an arrow and text, not colour alone.',
      'Loading is announced as busy. A loading card doesn’t open.',
      'A card that opens is one button, or one link. It reads its title and value, then its detail line.',
      'Buttons inside a card that opens keep their own clicks.',
      'The info icon is a button. Tab shows its tooltip, and the text is read out.',
      'The AI star is read as “AI”, so it isn’t colour alone.',
    ],
    yourJob: [
      'Write `change` as words: “+8% vs last week”.',
      'Keep must-know help on the page too, not only in the info tooltip.',
      'Make the card a link when it goes to another page.',
    ],
    specs: [
      { item: 'Title', spec: '14px semibold' },
      { item: 'Value', spec: '24px semibold' },
      { item: 'Trend badge', spec: '30px, 14px text, arrow' },
      { item: 'Corners', spec: '8px' },
      { item: 'Padding', spec: '16px' },
      { item: 'Focus ring', spec: '2px, 2px outside the card' },
      { item: 'Info icon target', spec: '24px' },
      { item: 'Hover', spec: 'Shadow lifts. No motion when reduced' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Reaches a card that opens, then the info icon and a clickable value.' },
      { key: 'Enter', does: 'Opens the card.' },
      { key: 'Space', does: 'Opens the card, unless it’s a link.' },
    ],
    screenReader: [
      { when: 'Card', reads: '“Open orders, 1,240, +8% vs last week”', ok: true },
      { when: 'Card that opens', reads: '“Need review: 24, button, 9 major · 15 minor”', ok: true },
      { when: 'Info icon', reads: '“About Days of supply, button, Days the stock covers”', ok: true },
    ],
    doDont: [{ do: 'Change in words with the arrow.', dont: 'A coloured number alone.' }],
    gaps: ['Escape doesn’t hide the info tooltip.'],
    check: [
      'Read the card aloud: does it make sense without colour?',
      'Tab through: can you reach the info help?',
      'Tab to a card that opens: the ring goes round the whole card and Enter opens it.',
    ],
    forClaude: [
      '`<KpiGrid><KpiStatCard title="Open orders" value="1,240" change="+8% vs last week" trend="up" /></KpiGrid>`.',
      'Whole card: `onOpen={(event) => …}` makes a full-card `<button>`; add `href` for an `<a href>` (onOpen runs first; call `event.preventDefault()` to route in the app). Named "title: value", aria-describedby the change/subtitle. Ignored while `isLoading`.',
      'Info: `info="…"` renders a `<button aria-label="About <title>" aria-describedby=…>` in the Tooltip; `infoPlacement="value"` puts it after the value.',
      'Agent figure: `isAiAttributed` adds `<AiStar title="AI" />` before the title, a `--ai-surface` → `--card` wash and an `--ai-border` edge (compact: the border).',
    ],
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
