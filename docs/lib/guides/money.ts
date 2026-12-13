import type { ComponentDocs } from '../component-guides'

// Money is new (Dec 2026), from Baladna AP's kit Money (6 + 2 uses). Figure tabular at 12/14/16px, then the ISO code
// in an outlined 11px/600 tag (18px tall, 16 at sm), 6px apart. Number amounts format in en-US by default.
export const money: ComponentDocs = {
  guide: {
    useFor: ['An amount in a table or record, above all when a list mixes currencies.'],
    avoid: [
      { when: 'The headline figure on a KPI card', use: 'KPI', slug: 'kpi', source: 'code' },
      { when: 'A figure someone edits', use: 'Number Stepper', slug: 'number-stepper', source: 'proposed' },
    ],
    options: [
      { title: 'Size', rows: [
        { value: 'sm', size: '12px', when: 'Second lines, dense rows.', source: 'proposed' },
        { value: 'md', size: '14px', when: 'Default. Table cells, record values.', source: 'code' },
        { value: 'lg', size: '16px', when: 'Totals.', source: 'proposed' },
      ] },
      { title: 'Weight', rows: [
        { value: 'regular', when: 'Default. Every row.', source: 'code' },
        { value: 'semibold', when: 'A total row.', source: 'proposed' },
      ] },
    ],
    rules: [
      { text: 'The code goes after the figure, in its tag. No symbol as well.', source: 'team' },
      { text: 'In a column, set `fractionDigits` so the figures line up.', source: 'proposed' },
      { text: 'Right-align money columns.', source: 'proposed' },
      { text: 'No amount? Pass none: it shows a dash.', source: 'code' },
      { text: 'Colour comes from where it sits. The tag stays grey.', source: 'code' },
    ],
    doDont: [{ do: 'Figure, then its code in a tag.', dont: 'Code run into the figure.' }],
    replaces: [
      { portal: 'Baladna AP', built: 'Money', fix: '`Money`.', source: 'code' },
      { portal: 'Baladna AP', built: 'MoneyText', fix: 'An amount inside a sentence. Stays local for now.', source: 'proposed', decide: true },
    ],
    related: ['kpi', 'data-table', 'panel-info-grid'],
  },
  a11y: {
    builtIn: [
      'Read as the figure, then the code: “122,700 USD”.',
      'An empty amount is read as “No amount”, not a dash.',
      'Loading is read as “Loading amount”.',
      'The loading pulse stops when reduced motion is on.',
    ],
    yourJob: ['Say what the amount is, in the column name or label.', 'Show a minus sign on a negative. Red alone isn’t enough.'],
    specs: [
      { item: 'Figure', spec: '14px, tabular figures' },
      { item: 'Tag text', spec: '11px, 600, grey. 7.5 : 1' },
      { item: 'Tag', spec: '18px tall, 1px border' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips it. It isn’t a control.' }],
    screenReader: [
      { when: 'Amount with a code', reads: '“122,700 USD”', ok: true },
      { when: 'Empty', reads: '“No amount”', ok: true },
      { when: 'Loading', reads: '“Loading amount”', ok: true },
    ],
    doDont: [{ do: 'A minus sign on a negative.', dont: 'Red alone for a negative.' }],
    check: ['Screen reader over an empty cell: you hear “No amount”.', 'Zoom to 200%: figure and tag stay on one line.'],
    forClaude: [
      '`<Money amount={122700} currency="USD" />`. A preformatted string works too: `<Money amount="EUR 4,980.50" />` (code first or last).',
      'In a column: `fractionDigits={2}` on every row. `isLoading` while fetching; `amount={null}` for none.',
      '`locale` defaults to `en-US`, so server and client render the same text.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Money', parts: [
      { name: 'Figure', note: 'Tabular figures. Size and weight by prop.' },
      { name: 'Currency tag', note: 'The code, outlined, in grey.' },
    ] }],
    specs: [
      { title: 'Sizes', code: true, columns: ['Size', 'Figure', 'Tag height'], rows: [['sm', '12px', '16px'], ['md', '14px', '18px'], ['lg', '16px', '18px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Gap', '6px'], ['Tag text', '11px, 600, 0.04em apart'], ['Tag padding', '4px each side'], ['Tag corners', '4px'], ['Tag border', '1px, default border colour'], ['Empty', 'A grey dash']] },
    ],
  },
}
