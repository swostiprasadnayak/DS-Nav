import type { ComponentDocs } from '../component-guides'

// Usage counts: 259 Inputs across the 7 portals (Dec 2026). Size: md 70%, sm 26%, lg 1 use.
// type: text 70%, number 38, search 24, date 7. clearable: 0 uses. prefix 7, suffix 20, error 20.
export const input: ComponentDocs = {
  guide: {
    useFor: ['One line of text: a name, a PO number, an amount.', 'Search boxes outside a table.'],
    avoid: [
      { when: 'Several lines of text', use: 'Textarea', slug: 'textarea', source: 'code' },
      { when: 'A number people step up or down', use: 'Number Stepper', slug: 'number-stepper', source: 'proposed' },
      { when: 'One choice from a fixed list', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'A date', use: 'Date Picker', slug: 'datepicker', source: 'proposed' },
      { when: 'Searching a table', use: 'Table Shell’s search', slug: 'table-shell', source: 'code' },
    ],
    options: [
      {
        title: 'Size',
        rows: [
          { value: 'md', size: '32px', when: 'Forms, dialogs, panels. The default. Most used.', source: 'proposed' },
          { value: 'sm', size: '28px', when: 'Toolbars and table rows, beside sm buttons.', source: 'proposed' },
          { value: 'lg', size: '36px', when: 'Almost never used. Ask first.', source: 'proposed', decide: true },
        ],
      },
      {
        title: 'Add-ons',
        rows: [
          { value: 'prefix', when: 'A unit before the value: $.', source: 'code' },
          { value: 'suffix', when: 'A unit after the value: %, days, kg.', source: 'code' },
          { value: 'iconLeft', when: 'Search: a magnifier.', source: 'proposed' },
          { value: 'clearable', when: 'Search boxes. Not used in any portal yet.', source: 'proposed', decide: true },
        ],
      },
    ],
    rules: [
      { text: 'Every field has a name you can see: `label`, or a Form Field around it.', source: 'proposed' },
      { text: 'Placeholder is an example (“e.g. PO-4502”), never the name.', source: 'proposed' },
      { text: 'Error: pass a message, not `true`. Say what to do: “Enter 1,240 or fewer.”', source: 'proposed' },
      { text: 'Units go in `prefix` or `suffix`, not in the value.', source: 'proposed' },
      { text: 'Match sizes in a row: `sm` beside `sm` buttons, `md` beside `md`.', source: 'code' },
      { text: 'Set `type` for the keyboard: `number`, `email`, `search`.', source: 'proposed' },
      { text: 'Label: 1–4 words, sentence case. No colon.', source: 'proposed', decide: true },
    ],
    doDont: [
      { do: 'Placeholder as an example.', dont: 'Placeholder as an instruction.' },
      { do: 'Unit in the suffix.', dont: 'Unit typed into the value.' },
      { do: 'Same height as the button beside it.', dont: 'Mixed heights in one row.' },
    ],
    debt: [
      '`className` lands on the box when there’s a `prefix` or `suffix`, otherwise on the input.',
      'The clear button can’t be reached with Tab.',
      'The border is 1.5 : 1 on white. WCAG asks 3 : 1.',
      'With a callback `ref`, clearing doesn’t fire `onChange`.',
      'Prefix and suffix aren’t read out by screen readers.',
    ],
    replaces: [
      {
        portal: 'W&B services · /buying, /floorplan',
        built: 'SearchInput',
        fix: '`Input type="search"` with a magnifier `iconLeft` and `clearable`. Its “/” shortcut and grow-on-focus aren’t in the DS.',
        source: 'proposed',
        decide: true,
      },
    ],
    related: ['textarea', 'number-stepper', 'select'],
  },

  a11y: {
    builtIn: [
      'The label is tied to the field, so screen readers say its name.',
      'Help and error text are read with the field.',
      'An error is announced as invalid.',
      'Focus turns the border black, with a soft ring.',
    ],
    yourJob: [
      'No visible label? Give the field a name anyway.',
      'Error? Say what to do, in words. Not just red.',
      'Placeholder is a hint, never the name.',
      'Using $ or %? Put the unit in the name too: “List price, dollars”.',
    ],
    specs: [
      { item: 'Label and help text', spec: '12px. 7.6 : 1' },
      { item: 'Placeholder', spec: '7.6 : 1' },
      { item: 'Border', spec: '1.5 : 1 today. Needs 3 : 1' },
      { item: 'Focus', spec: 'Black border + 3px soft ring' },
      { item: 'Error', spec: 'Red border + a message. Never colour alone' },
      { item: 'Height', spec: '28, 32 or 36px' },
      { item: 'Disabled', spec: 'Grey fill, readable text. No fade' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves into the field.' },
      { key: 'Enter', does: 'Submits the form, if it’s in one.' },
      { key: 'Tab', does: 'Skips the clear button. Select all and delete instead.' },
    ],
    screenReader: [
      { when: 'With a label', reads: '“PO number, edit text”', ok: true },
      { when: 'Placeholder only', reads: '“e.g. PO-4502, edit text”. A hint, not a name', ok: false },
      { when: 'Error with a message', reads: '“PO number, invalid data … Enter 1,240 or fewer”', ok: true },
      { when: 'Error with no message', reads: '“invalid data”, no reason', ok: false },
      { when: 'Prefix $, unit not in the name', reads: '“List price, edit text, 120”. No dollars', ok: false },
    ],
    doDont: [
      { do: 'A label you can always see.', dont: 'Placeholder as the only name.' },
      { do: 'Error says what to do.', dont: 'Red border only.' },
      { do: 'Help text under the field.', dont: 'Help hidden behind an icon.' },
    ],
    gaps: [
      'The border is 1.5 : 1 on white. WCAG asks 3 : 1.',
      'The clear button can’t be reached with Tab.',
      'Prefix and suffix aren’t read out.',
    ],
    check: [
      'Screen reader on, Tab to each field: you hear its name, and any error.',
      'Submit with a mistake: the message says how to fix it.',
      'Press Tab: each field’s border turns black.',
    ],
    forClaude: [
      'Name: `label="…"`; or `aria-label` when the visible label is elsewhere; or wrap in `FormField`.',
      'Error: `error="<what to do>"` (a string). It sets `aria-invalid` and `aria-describedby` for you.',
      'Units: put them in the name too, e.g. `aria-label="List price, dollars"` with `prefix="$"`.',
      '`className` targets the wrapper box when `prefix`/`suffix` is set, otherwise the `<input>`.',
      'Search: `type="search" iconLeft={<MagnifyingGlass />} clearable`.',
    ],
  },

  anatomy: {
    diagrams: [
      {
        title: 'Input',
        parts: [
          { name: 'Label', note: '12px, grey. 4px above the field.' },
          { name: 'Field', note: '8px corners, 1px border.' },
          { name: 'Prefix', note: 'Optional. A unit or an icon, grey.' },
          { name: 'Value', note: '14px. 12px at sm.' },
          { name: 'Suffix', note: 'Optional. A unit or an icon, grey.' },
          { name: 'Help or error', note: '12px, 4px below. Red for an error.' },
        ],
      },
      {
        title: 'States',
        parts: [
          { name: 'Default', note: 'Grey border.' },
          { name: 'Hover', note: 'Darker grey border.' },
          { name: 'Focus', note: 'Black border, 3px soft ring.' },
          { name: 'Error', note: 'Red border, red message.' },
          { name: 'Disabled', note: 'Grey fill, grey text.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Sizes',
        code: true,
        columns: ['Size', 'Height', 'Side padding', 'Text'],
        rows: [
          ['sm', '28px', '10px', '12px'],
          ['md', '32px', '12px', '14px'],
          ['lg', '36px', '12px', '16px on phones, 14px on desktop'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Corners', '8px'],
          ['Border', '1px, `--input`. Light: #d4d4d8'],
          ['Hover border', '`--border-control`. Light: #9f9fa9'],
          ['Focus', 'Black border + 3px ring'],
          ['Label to field', '4px'],
          ['Icon', '14px. Text starts 36px in'],
          ['Disabled fill', '`--surface-grey`. Light: #fafafa'],
        ],
      },
    ],
  },
}
