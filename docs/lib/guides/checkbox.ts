import type { ComponentDocs } from '../component-guides'

// 56 Checkboxes across 6 portals (Dec 2026); `indeterminate` used 7 times (select-all), helper text once.
// Box border is --border-control #9f9fa9 (2.6 : 1 on white). Focus ring is ring/60, 2px (1.4 : 1).
export const checkbox: ComponentDocs = {
  guide: {
    useFor: ['Pick any number of options, including none.', 'Agree to one thing: “Also notify the supervisor”.', 'Select rows in a table.'],
    avoid: [
      { when: 'Exactly one of a few options', use: 'Radio', slug: 'radio', source: 'proposed' },
      { when: 'A setting that applies right away', use: 'Switch', slug: 'switch', source: 'code' },
      { when: 'Filtering a list', use: 'Chip', slug: 'chip', source: 'proposed', decide: true },
    ],
    rules: [
      { text: 'The label says what happens when ticked: “Notify the supervisor”, not “Notification”.', source: 'proposed' },
      { text: 'Use `indeterminate` only for “select all” when some are ticked.', source: 'code' },
      { text: 'Stack lists vertically, one per line.', source: 'proposed' },
      { text: 'Ticking doesn’t act on its own. A button saves the choice.', source: 'proposed', decide: true },
      { text: '`labelWeight="medium"` only when the label is a heading for a group.', source: 'proposed', decide: true },
    ],
    doDont: [
      { do: 'Label says what happens.', dont: 'A label that’s just a noun.' },
      { do: 'One per line.', dont: 'Squeezed into a row.' },
    ],
    debt: ['The focus ring is 1.4 : 1 on white. It needs 3 : 1.', 'The box border is 2.6 : 1. WCAG asks 3 : 1.'],
    related: ['radio', 'switch', 'chip'],
  },
  a11y: {
    builtIn: ['A real checkbox: Tab reaches it, Space ticks it.', 'Clicking the label ticks it too.', 'Mixed state is read as “mixed”.', 'Help and error text are read with it.'],
    yourJob: ['Always give it a label.', 'Keep rows 8px or more apart. Each row is only 16px tall.', 'A group of boxes? Give the group a heading people can see.', 'Error? Say what to do in words.'],
    specs: [
      { item: 'Box', spec: '16px. Border 2.6 : 1; needs 3 : 1' },
      { item: 'Checked', spec: 'Dark fill, white tick. 16 : 1' },
      { item: 'Focus ring', spec: '2px, 1px gap. 1.4 : 1 today; needs 3 : 1' },
      { item: 'Tap target', spec: '16px tall. Needs 8px between rows' },
      { item: 'Label', spec: '14px' },
      { item: 'Disabled', spec: 'Grey box. Label fades to 50%' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to the box.' }, { key: 'Space', does: 'Ticks or clears it.' }],
    screenReader: [
      { when: 'With a label', reads: '“Notify the supervisor, checkbox, not checked”', ok: true },
      { when: 'Select all, some ticked', reads: '“Select all, checkbox, mixed”', ok: true },
      { when: 'No label', reads: '“checkbox, not checked”', ok: false },
    ],
    doDont: [
      { do: 'Label next to every box.', dont: 'A bare box.' },
      { do: 'A group heading people can see.', dont: 'Boxes with no group name.' },
    ],
    gaps: ['The focus ring is 1.4 : 1 on white. It needs 3 : 1.', 'The box border is 2.6 : 1. WCAG asks 3 : 1.'],
    check: ['Tab to each box: a ring shows.', 'Press Space: it ticks.', 'Screen reader on: each box says its label and state.'],
    forClaude: ['Always `label="…"`; or `aria-label` when the label sits elsewhere (e.g. row select).', 'Groups: wrap in `<fieldset>` with a `<legend>`.', 'Select all: `indeterminate={some && !all}`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Checkbox', parts: [
      { name: 'Box', note: '16px, 4px corners. Grey border.' },
      { name: 'Tick', note: '12px, white on dark when checked.' },
      { name: 'Label', note: '14px, 8px from the box.' },
      { name: 'Help', note: 'Optional. 12px grey, 4px below.' },
    ] }, { title: 'States', parts: [
      { name: 'Not checked', note: 'Grey border, white box.' },
      { name: 'Checked', note: 'Dark box, white tick.' },
      { name: 'Mixed', note: 'Dark box, white dash. Select all only.' },
      { name: 'Disabled', note: 'Grey box, faded label.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Box', '16 × 16px, 4px corners'], ['Border', '`--border-control`. Light: #9f9fa9'], ['Checked fill', '`--primary`'], ['Mixed', 'A dash instead of the tick'], ['Focus ring', '2px, 1px gap'], ['Disabled', 'Grey box, not faded. Label at 50%'],
    ] }],
  },
}
