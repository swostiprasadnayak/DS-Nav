import type { ComponentDocs } from '../component-guides'

// 61 Chips across 5 portals (Dec 2026); variant: none 35, danger 6, warning 6, info 4. A toggle button
// (aria-pressed); selected = dark border + grey fill. Optional icon and count.
export const chip: ComponentDocs = {
  guide: {
    useFor: ['Quick filters people turn on and off: Late, Mine, Rincon.', 'A count per filter: “Late 12”.'],
    avoid: [
      { when: 'A status that isn’t clickable', use: 'Pill', slug: 'pill', source: 'code' },
      { when: 'Exactly one of a few views', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
      { when: 'Many filter fields', use: 'Filter Builder Window', slug: 'filter-builder-window', source: 'proposed' },
    ],
    rules: [
      { text: 'Label is the filter, one or two words.', source: 'proposed' },
      { text: 'Add `count` when the number helps people choose.', source: 'code' },
      { text: 'Colour (`variant`) only when it matches a Pill meaning.', source: 'proposed' },
      { text: 'Put chips in one row above the list they filter.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short labels with counts.', dont: 'Sentences in chips.' }],
    related: ['pill', 'applied-filter-bar', 'segmented-control'],
  },
  a11y: {
    builtIn: ['A toggle button: read as pressed or not.', 'The count is read with the label.', 'Selected shows a border change, not only colour.'],
    yourJob: ['Name the group: “Quick filters”.'],
    specs: [
      { item: 'Height', spec: '28px (22px line + 2px padding + border)' },
      { item: 'Text', spec: '14px' },
      { item: 'Selected', spec: 'Dark border, grey fill' },
      { item: 'Focus ring', spec: '2px, 1px gap' },
      { item: 'Count', spec: '12px, its own pill' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves chip to chip.' }, { key: 'Enter / Space', does: 'Turns it on or off.' }],
    screenReader: [
      { when: 'Selected', reads: '“Late 12, toggle button, pressed”', ok: true },
      { when: 'Not selected', reads: '“Mine 4, toggle button, not pressed”', ok: true },
    ],
    doDont: [{ do: 'Border shows selected.', dont: 'Colour alone.' }],
    check: ['Tab and Space: the chip toggles.', 'Screen reader on: you hear pressed.'],
    forClaude: ['`<div role="group" aria-label="Quick filters"><Chip selected={late} onClick={…} count={12}>Late</Chip></div>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Chip', parts: [
      { name: 'Icon', note: 'Optional, 12px, coloured by variant.' },
      { name: 'Label', note: '14px.' },
      { name: 'Count', note: 'Optional, 12px.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Shape', 'Fully round'], ['Padding', '12 × 2px'], ['Gap', '4px'], ['Off', '`--border-default`, white'], ['On', '`--primary` border, `--secondary` fill']] }],
  },
}
