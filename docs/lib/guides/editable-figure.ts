import type { ComponentDocs } from '../component-guides'

// EditableFigure is new: 0 portal uses (Dec 2026). 280px card; Apply needs a changed value and a reason.
// Opening moves focus into the card; Escape closes and returns focus (checked in Chrome).
export const editableFigure: ComponentDocs = {
  guide: {
    useFor: ['A planner overriding a number the system worked out, with a reason.'],
    avoid: [
      { when: 'A plain field in a form', use: 'Number Stepper', slug: 'number-stepper', source: 'proposed' },
      { when: 'Many numbers at once', use: 'Data Table', slug: 'data-table', source: 'proposed' },
    ],
    rules: [
      { text: 'A change needs a reason, unless it goes back to the original.', source: 'code' },
      { text: 'Show the original in the card, and “Use original” once moved.', source: 'code' },
      { text: 'Reasons are a short fixed list, plus “Other” with a note (the Reason Picker).', source: 'code' },
      { text: 'One card open at a time.', source: 'code' },
    ],
    doDont: [{ do: 'Value, pencil and a note under it.', dont: 'A bare number you can click.' }],
    replaces: [
      { portal: 'LPS · /pricing-intelligence, /pricing-intelligence/decisions', built: 'FigureEditor', fix: '`EditableFigure` with the same reasons.', source: 'code' },
      { portal: 'Supply chain demo · /planning/demand, /planning/dome-demand', built: 'FigureEditor', fix: '`EditableFigure`.', source: 'code' },
    ],
    related: ['number-stepper', 'kpi-figure-tile', 'popover', 'reason-picker'],
  },
  a11y: {
    builtIn: ['The figure is a button named “Edit …, now 240”.', 'Opening moves focus into the card.', 'Escape closes and returns focus.', 'Enter in the note applies.'],
    yourJob: ['Give `label` and the figure’s name so the button reads well.'],
    specs: [
      { item: 'Card', spec: '280px, 16px inside the window' },
      { item: 'Stepper', spec: '32px' },
      { item: 'Buttons', spec: 'Cancel and Apply, sm' },
    ],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens the card.' },
      { key: 'Tab', does: 'Moves through stepper, reason, note, buttons.' },
      { key: 'Escape', does: 'Closes without saving.' },
    ],
    screenReader: [{ when: 'The figure', reads: '“Edit FS5380 buy, now 240, button, collapsed”', ok: true }],
    doDont: [{ do: 'Pencil shows it can change.', dont: 'No sign it’s editable.' }],
    check: ['Open with Enter, change, pick a reason, Apply.', 'Escape: focus goes back to the figure.'],
    forClaude: ['`<EditableFigure label="FS5380" value={v} originalValue={o} reasons={[…]} onApply={…} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Editable Figure', parts: [
      { name: 'Value', note: 'The figure, with a pencil.' },
      { name: 'Note', note: 'What it is, under the value.' },
    ] }],
    specs: [{ title: 'Card', columns: ['Part', 'Value'], rows: [['Width', '280px'], ['Heading', 'Name and the original'], ['Body', '32px stepper, reason, hint'], ['Footer', 'Cancel · Apply']] }],
  },
}
