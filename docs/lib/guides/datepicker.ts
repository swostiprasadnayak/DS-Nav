import type { ComponentDocs } from '../component-guides'

// 13 Date Pickers across 4 portals (Dec 2026). Sizes sm 32 / md 40 (default) / lg 48: md is taller than
// Input md (32). The calendar is portalled to <body> on a Popover (fixed, z 110, flips above when only
// that fits): opening focuses the picked day, Escape closes and returns focus. Days have no arrow keys.
export const datepicker: ComponentDocs = {
  guide: {
    useFor: ['One date: a ship date, a due date.'],
    avoid: [
      { when: 'A start and an end', use: 'Date Range Picker', slug: 'daterangepicker', source: 'code' },
      { when: 'A week or month view', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'sm', size: '32px', when: 'Next to md Inputs and Selects (they’re 32px).', source: 'proposed' },
      { value: 'md', size: '40px', when: 'The default. Taller than other md fields.', source: 'code' },
      { value: 'lg', size: '48px', when: 'Not used.', source: 'code' },
    ] }],
    rules: [
      { text: 'Give it a `label`. “Ship date”, not “Date”.', source: 'proposed' },
      { text: 'In a form row, use `size="sm"` so it lines up with 32px fields.', source: 'proposed' },
      { text: 'Show dates as “12 Mar 2026”. Never 03/12.', source: 'proposed', decide: true },
      { text: 'Error: say what’s wrong with the date, not just “Invalid”.', source: 'proposed' },
      { text: 'Fine inside a Dialog: the calendar floats over it. No overflow workaround.', source: 'code' },
    ],
    doDont: [{ do: 'Same height as the fields beside it.', dont: 'Taller than its neighbours.' }],
    debt: ['Days can’t be reached with the arrow keys; only Tab, one by one.', 'md is 40px; other md fields are 32px.', 'The border is 1.3 : 1 on white. WCAG asks 3 : 1.', 'Error red is hard-coded, not `--destructive`.'],
    replaces: [
      { portal: 'LPS · /pricing-intelligence/requests', built: 'DateField', fix: '`DatePicker size="sm"` with its `label`.', source: 'code' },
      { portal: 'W&B · /floorplan', built: 'DatePopover in PlannedFpDateCell', fix: '`DatePicker size="sm"` in the cell.', source: 'code' },
    ],
    related: ['daterangepicker', 'input', 'form-field'],
  },
  a11y: {
    builtIn: [
      'The field says it opens a dialog, and if it’s open.',
      'Opening moves focus to the picked day, or today.',
      'Escape closes it and returns focus to the field. A window around it stays open.',
      'A pick closes it and returns focus to the field.',
      'Each day is read with its full date.',
      'The picked day is marked as selected.',
      'Help and error text are read with the field.',
    ],
    yourJob: ['Give it a label.', 'Let people type the date too if they need it often.', 'Know the gaps below before you use it in a busy flow.'],
    specs: [
      { item: 'Field', spec: '32, 40 or 48px tall' },
      { item: 'Border', spec: '1.3 : 1 today. Needs 3 : 1' },
      { item: 'Calendar', spec: '280px wide' },
      { item: 'Month arrows', spec: '28px' },
      { item: 'Day', spec: 'Square, 14px text' },
    ],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens the calendar.' },
      { key: 'Tab', does: 'Moves through the arrows and the days, and stays in the calendar.' },
      { key: 'Escape', does: 'Closes it. Focus goes back to the field.' },
    ],
    screenReader: [
      { when: 'The field', reads: '“Ship date, button, collapsed, has popup dialog”', ok: true },
      { when: 'A day', reads: '“March 12, 2026, button”', ok: true },
      { when: 'Picked day', reads: '“… selected”', ok: true },
    ],
    doDont: [{ do: 'A label you can see.', dont: 'Only “Pick a date” inside.' }],
    gaps: ['No arrow keys between days.', 'The border is 1.3 : 1 on white.'],
    check: [
      'Open it with Enter, pick a day with the keyboard only.',
      'Screen reader on: you hear the label and the full date.',
      'Press Escape: it closes and focus is back on the field.',
      'In a Dialog, near its bottom: the calendar shows whole.',
    ],
    forClaude: [
      '`<DatePicker label="Ship date" size="sm" value={d} onChange={setD} />`.',
      'Value is a `Date | null`.',
      'The calendar is a Popover portalled to <body> (fixed, z 110, under the field or over it when only that fits; `dismissExemptSelector` "[role=listbox]"). No `overflow` workaround in a Dialog.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Date Picker', parts: [
      { name: 'Label', note: '12px grey above.' },
      { name: 'Field', note: 'Shows the date or a placeholder, with a calendar icon.' },
      { name: 'Help', note: '12px grey below.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Size', 'Height', 'Text'], rows: [['sm', '32px', '14px'], ['md', '40px', '16px'], ['lg', '48px', '16px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Calendar', '280px wide, 16px padding'], ['Month arrows', '28px'], ['Gap to field', '4px; over the field when only that fits'], ['Border', '`--border`. Light: #e4e4e7'], ['Shadow', '`--shadow-menu`'], ['Layer', 'z 110, over a Dialog']] },
    ],
  },
}
