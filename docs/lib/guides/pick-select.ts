import type { ComponentDocs } from '../component-guides'

// PickSelect is new: 0 portal uses (Dec 2026). A md Select (32px) over a multi-value filter.
export const pickSelect: ComponentDocs = {
  guide: {
    useFor: ['A one-pick shortcut in a toolbar for a filter that can hold many values: Store tier, Region.'],
    avoid: [
      { when: 'A plain one-of-many choice', use: 'Select', slug: 'select', source: 'code' },
      { when: 'Picking several at once', use: 'Filter Builder Window', slug: 'filter-builder-window', source: 'proposed' },
    ],
    rules: [
      { text: 'The first option clears: “All tiers”.', source: 'code' },
      { text: 'Picking an option picks it alone.', source: 'code' },
      { text: 'If several were picked elsewhere, it shows “3 tiers” and can’t change them here.', source: 'code' },
      { text: '`label` names the filter: “Store tier”.', source: 'code' },
    ],
    doDont: [{ do: '“All tiers” when none picked.', dont: 'Empty with a placeholder.' }],
    related: ['select', 'applied-filter-bar', 'filter-builder-window'],
  },
  a11y: {
    builtIn: ['Everything Select does: arrows, Enter, Escape.', 'Named by `label`.', 'The “several” row is read as unavailable.'],
    yourJob: ['Pick a `label` that says what it filters.'],
    specs: [{ item: 'Height', spec: '32px' }, { item: 'Text', spec: '14px' }, { item: 'Border', spec: '1.5 : 1. Needs 3 : 1' }],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens the list.' },
      { key: '↑ ↓', does: 'Moves through options.' },
      { key: 'Escape', does: 'Closes it.' },
    ],
    screenReader: [{ when: 'Named', reads: '“Store tier, All tiers, pop-up button”', ok: true }],
    doDont: [{ do: 'Named by what it filters.', dont: 'A list with no name.' }],
    gaps: ['Same as Select: Tab leaves the list open.'],
    check: ['Open it with the keyboard and pick one.', 'Screen reader on: you hear the filter’s name.'],
    forClaude: ['`<PickSelect label="Store tier" everyOptionLabel="All tiers" severalPickedLabel={(n) => `${n} tiers`} options={…} picked={…} onPickedChange={…} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Pick Select', parts: [
      { name: 'Trigger', note: 'A md Select, 32px.' },
      { name: 'Value', note: '“All …”, one value, or “N …”.' },
    ] }],
    specs: [{ title: 'Details', columns: ['State', 'Shows'], rows: [['None picked', '“All tiers”'], ['One picked', 'That value'], ['Several picked elsewhere', '“3 tiers”, not changeable here']] }],
  },
}
