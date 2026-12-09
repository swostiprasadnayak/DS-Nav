import type { ComponentDocs } from '../component-guides'

// PickPopover is new: 0 portal uses (Dec 2026). Box 48 × 320px, 10px corners; panel 360px with search.
// Options are Tab stops (no arrow keys); the mark's initials are read as part of each name (Chrome).
export const pickPopover: ComponentDocs = {
  guide: {
    useFor: ['Changing the one thing a page is about: the store, the plant, the account.'],
    avoid: [
      { when: 'A field in a form', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'Filtering a list', use: 'Pick Select', slug: 'pick-select', source: 'proposed' },
    ],
    rules: [
      { text: 'Two lines: the name, then one detail (place, number).', source: 'code' },
      { text: 'Only one option? It just shows it, with no chevron.', source: 'code' },
      { text: 'Place it at the top of the page or panel it controls.', source: 'proposed' },
    ],
    doDont: [{ do: 'Name and one detail.', dont: 'Three lines of detail.' }],
    debt: ['Options need Tab, one by one. No arrow keys.', 'Each option’s initials are read before its name.'],
    related: ['select', 'pick-select', 'page-heading'],
  },
  a11y: {
    builtIn: ['Opening puts focus in the search.', 'Escape closes and returns focus.', 'The current option is marked selected.'],
    yourJob: ['Pass `label`, `searchLabel` and `listLabel`.'],
    specs: [
      { item: 'Box', spec: '48 × 320px, 10px corners' },
      { item: 'Panel', spec: '360px wide' },
      { item: 'Option', spec: '14px name, 12px detail' },
      { item: 'Focus', spec: 'Dark ring' },
      { item: 'Motion', spec: 'Press gives 1.5%. Off with reduced motion' },
    ],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens the panel, focus in search.' },
      { key: 'Tab', does: 'Moves through the options.' },
      { key: 'Escape', does: 'Closes it.' },
    ],
    screenReader: [
      { when: 'The box', reads: '“RM Riverside Mall · 7485 …, button”. Initials first', ok: false },
      { when: 'An option', reads: '“RM Riverside Mall · 7485 …”. Initials first', ok: false },
    ],
    doDont: [{ do: 'Short name and detail.', dont: 'Long text in every line.' }],
    gaps: ['No arrow keys in the list.', 'Initials are read before each name.'],
    check: ['Open with Enter, type to search, pick with the keyboard.', 'Escape: focus goes back to the box.'],
    forClaude: ['`<PickPopover label="Store" searchLabel="Search store" listLabel="Stores" options={…} value={id} onPick={setId}>…</PickPopover>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Pick Popover', parts: [
      { name: 'Mark', note: 'Initials or an icon.' },
      { name: 'Name', note: '14px, 500.' },
      { name: 'Detail', note: '12px grey.' },
      { name: 'Chevron', note: 'Only with two or more options.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Box', '48 × 320px, 10px corners'], ['Panel', '360px, search on top'], ['Current option', 'Link-blue check']] }],
  },
}
