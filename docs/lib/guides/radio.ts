import type { ComponentDocs } from '../component-guides'

// 35 Radios across 6 portals (Dec 2026); `card` never used. No RadioGroup exists: grouping is the
// native `name`. Border is --input (1.5 : 1); focus ring is 1px --ring (1.7 : 1).
export const radio: ComponentDocs = {
  guide: {
    useFor: ['Exactly one of 2–5 options, all shown at once.', 'A choice people should compare before picking.'],
    avoid: [
      { when: 'More than 5 options', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'Picking a view, not a value', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
      { when: 'Any number of options', use: 'Checkbox', slug: 'checkbox', source: 'code' },
      { when: 'A set of cards, each with a line of detail', use: 'Radio Card Group', slug: 'radio-card-group', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'default', when: 'Plain list of options.', source: 'code' },
      { value: 'card', when: 'One card on its own. For a set of cards, use Radio Card Group.', source: 'code' },
    ] }],
    rules: [
      { text: 'Give every Radio in a set the same `name`.', source: 'code' },
      { text: 'Pre-pick the safest option, or none if there’s no safe default.', source: 'proposed', decide: true },
      { text: 'Options are short and don’t overlap.', source: 'proposed' },
      { text: 'Stack them vertically.', source: 'proposed' },
      { text: 'Give the set a heading people can see.', source: 'proposed' },
    ],
    doDont: [
      { do: 'A heading and stacked options.', dont: 'Options with no heading.' },
      { do: 'Two to five options.', dont: 'A long list as radios.' },
    ],
    debt: ['No Radio Group: grouping and the heading are up to you.', 'The focus ring is 1px at 1.7 : 1. It needs 3 : 1.', 'The circle border is 1.5 : 1. WCAG asks 3 : 1.'],
    related: ['checkbox', 'select', 'segmented-control', 'radio-card-group'],
  },
  a11y: {
    builtIn: ['Real radios: arrow keys move between options with the same name.', 'Clicking the label picks it.', 'Help and error text are read with it.'],
    yourJob: ['Give the set a heading, read with each option.', 'Keep options 8px or more apart. Each is only 16px tall.', 'Same `name` on every option in a set.', 'Error? Say it once, for the set.'],
    specs: [
      { item: 'Circle', spec: '16px. Border 1.5 : 1; needs 3 : 1' },
      { item: 'Picked', spec: 'Dark fill, 6px white dot' },
      { item: 'Focus ring', spec: '1px at 1.7 : 1 today. Needs 2px, 3 : 1' },
      { item: 'Tap target', spec: '16px tall. Needs 8px between options' },
      { item: 'Label', spec: '14px medium' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves into the set, onto the picked option.' },
      { key: '↓ ↑', does: 'Moves to and picks the next option.' },
      { key: 'Space', does: 'Picks the focused option.' },
    ],
    screenReader: [
      { when: 'In a named set', reads: '“Ship to, group … Rincon, radio button, 1 of 3”', ok: true },
      { when: 'No set name', reads: '“Rincon, radio button, 1 of 3”. Ship what?', ok: false },
    ],
    doDont: [{ do: 'A set with a visible heading.', dont: 'Options with no heading.' }],
    gaps: ['The focus ring is 1px at 1.7 : 1.', 'The circle border is 1.5 : 1.'],
    check: ['Tab into the set, then use the arrows: the pick moves.', 'Screen reader on: you hear the set’s name with each option.', 'Tab: the ring is easy to see.'],
    forClaude: ['Same `name` on each `<Radio>` in a set.', 'Wrap the set in `<fieldset>` + `<legend>` (or `role="radiogroup"` + `aria-labelledby`).', 'Controlled: `checked={value === x}` with `onChange`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Radio', parts: [
      { name: 'Circle', note: '16px, 1px border.' },
      { name: 'Dot', note: '6px, white on dark when picked.' },
      { name: 'Label', note: '14px medium, 8px from the circle.' },
      { name: 'Help', note: 'Optional. 12px grey, 4px below.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Circle', '16px'], ['Dot', '6px'], ['Border', '`--input`. Light: #d4d4d8'], ['Card look', '12px corners, 12 × 8px padding'], ['Focus ring', '1px'], ['Disabled', '50% opacity'],
    ] }],
  },
}
