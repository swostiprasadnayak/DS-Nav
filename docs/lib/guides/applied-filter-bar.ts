import type { ComponentDocs } from '../component-guides'

// 4 AppliedFilterBars in W&B (Dec 2026). A group with a label ("Filtered by:"), one chip per filter with a
// named cross ("Remove <label>"), and Clear All. default: 6px white chips, 13px, link-coloured Clear All.
// pill: 28px round chips, text opens the filter. The group has no name.
export const appliedFilterBar: ComponentDocs = {
  guide: {
    useFor: ['Showing which filters are on above a table or list, so people can take them off.'],
    avoid: [
      { when: 'Picking filters', use: 'Filter Builder Window', slug: 'filter-builder-window', source: 'proposed' },
      { when: 'Quick on / off filters', use: 'Chip', slug: 'chip', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'default', when: 'Table Shell’s band. The default.', source: 'code' },
      { value: 'pill', when: 'Round chips; the text reopens the filter.', source: 'code' },
    ] }],
    rules: [
      { text: 'Write each chip as a statement: “Platform is Neutra”.', source: 'code' },
      { text: 'Hide the bar when no filters are on (it draws nothing).', source: 'code' },
      { text: 'Always give Clear All.', source: 'code' },
    ],
    doDont: [{ do: '“Store is Rincon”.', dont: '“Rincon” alone.' }],
    debt: ['The group has no name; the “Filtered by” text isn’t tied to it.'],
    replaces: [{ portal: 'W&B · /buying, /floorplan/cashflow', built: 'AppliedFilterBar copy', fix: '`AppliedFilterBar` from the DS.', source: 'code' }],
    related: ['table-shell', 'chip', 'filter-builder-window'],
  },
  a11y: {
    builtIn: ['Each cross is named “Remove …”.', 'Clear All is a button.'],
    yourJob: ['Name the group: `aria-label="Filters on"`.', 'Move focus to the next chip after one is removed.'],
    specs: [
      { item: 'Chip text', spec: '13px (12px pill)' },
      { item: 'Pill chip', spec: '28px tall' },
      { item: 'Clear All', spec: '#005b89. 7.4 : 1' },
      { item: 'Label', spec: '14px grey. 7.6 : 1' },
    ],
    keyboard: [{ key: 'Tab', does: 'Each cross, then Clear All.' }, { key: 'Enter', does: 'Removes the filter.' }],
    screenReader: [
      { when: 'Cross', reads: '“Remove Store is Rincon, button”', ok: true },
      { when: 'Group', reads: '“group”. No name', ok: false },
    ],
    doDont: [{ do: 'Chip says field and value.', dont: 'Value alone.' }],
    gaps: ['Group has no name.'],
    check: ['Remove a chip by keyboard: where does focus go?'],
    forClaude: ['`<AppliedFilterBar aria-label="Filters on" chips={[{ id: "s", label: "Store is Rincon", onRemove: … }]} onClearAll={…} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Applied Filter Bar', parts: [
      { name: 'Label', note: '“Filtered by:”.' },
      { name: 'Chip', note: 'A filter as a statement.' },
      { name: 'Remove', note: 'Named cross.' },
      { name: 'Clear All', note: 'Link colour.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Padding', '16 × 12px'], ['Gap', '8px'], ['Chip corners', '8px (default), round (pill)'], ['Line', '1px under']] }],
  },
}
