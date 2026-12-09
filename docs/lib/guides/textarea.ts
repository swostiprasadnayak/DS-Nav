import type { ComponentDocs } from '../component-guides'

// 84 Textareas across the 7 portals (Dec 2026). `maxLength` never set; one error message in use.
// Starts at 56px (2 rows; `rows` sets it, 68 of 84 portal uses pass it), grows to 240px, then scrolls. Same label, error and focus styles as Input.
export const textarea: ComponentDocs = {
  guide: {
    useFor: ['A note, reason or message: more than one line.', 'A draft people edit before sending.'],
    avoid: [
      { when: 'One line: a name, a number', use: 'Input', slug: 'input', source: 'code' },
      { when: 'A choice from known reasons', use: 'Select', slug: 'select', source: 'proposed' },
    ],
    rules: [
      { text: 'Give it a `label`: what goes in it. “Reason”, “Note for the next shift”.', source: 'proposed' },
      { text: 'Placeholder is an example of a good answer, not the label.', source: 'proposed' },
      { text: 'Use `rows` for the starting height. It grows from there to 240px, then scrolls.', source: 'code' },
      { text: 'Don’t fix the height. People need to see what they wrote.', source: 'proposed' },
      { text: 'Optional? Say “(optional)” in the label.', source: 'proposed', decide: true },
      { text: 'Error: pass a message that says what’s missing.', source: 'proposed' },
    ],
    doDont: [
      { do: 'A label, and an example as placeholder.', dont: 'Instructions crammed into the placeholder.' },
      { do: 'Grows with the text.', dont: 'A tiny fixed box that scrolls.' },
    ],
    debt: ['With a callback `ref`, it doesn’t fit text it starts with until people type.'],
    related: ['input', 'select', 'form-field'],
  },
  a11y: {
    builtIn: ['The label is tied to the field.', 'Help and error text are read with it.', 'An error is announced as invalid.', 'Focus turns the border black, with a soft ring.'],
    yourJob: ['No visible label? Give it a name anyway.', 'Error? Say what’s missing, in words.', 'Long limit? Say it before people type, not after.'],
    specs: [
      { item: 'Label and help text', spec: '12px. 7.6 : 1' },
      { item: 'Border', spec: '1.5 : 1 today. Needs 3 : 1' },
      { item: 'Focus', spec: 'Black border + 3px soft ring' },
      { item: 'Height', spec: '56px, grows to 240px' },
      { item: 'Text', spec: '14px' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves into the field.' },
      { key: 'Enter', does: 'Adds a new line. It doesn’t submit.' },
    ],
    screenReader: [
      { when: 'With a label', reads: '“Reason, edit text, multi-line”', ok: true },
      { when: 'Placeholder only', reads: 'The placeholder as its name', ok: false },
      { when: 'Error with a message', reads: '“invalid data … Add a reason”', ok: true },
    ],
    doDont: [
      { do: 'A label you can always see.', dont: 'Placeholder as the only name.' },
      { do: 'Error says what’s missing.', dont: 'Red border only.' },
    ],
    gaps: ['The border is 1.5 : 1 on white. WCAG asks 3 : 1.'],
    check: ['Screen reader on, Tab to it: you hear its name.', 'Paste a long note: it grows to 240px, then scrolls.', 'Submit empty when it’s required: the message says what to add.'],
    forClaude: ['Name: `label="…"` or `aria-label`.', 'Error: `error="<what to add>"` (a string).', '`rows={n}` sets the starting height. Never set a fixed `height`; it stops at 240px itself.'],
  },
  anatomy: {
    diagrams: [{ title: 'Textarea', parts: [
      { name: 'Label', note: '12px, grey. 4px above.' },
      { name: 'Field', note: '8px corners, 1px border. 12 × 8px padding.' },
      { name: 'Help or error', note: '12px, 4px below. Red for an error.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Height', '56px at 2 rows. Grows to 240px, then scrolls'], ['Text', '14px'], ['Corners', '8px'], ['Focus', 'Black border + 3px ring'], ['Disabled fill', '`--surface-grey`. Light: #fafafa'],
    ] }],
  },
}
