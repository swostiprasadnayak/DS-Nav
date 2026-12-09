import type { ComponentDocs } from '../component-guides'

// NumberStepper is new: 0 portal uses yet (Dec 2026). Hand-built number steppers: NewItemSetup (supply
// chain demo), PolicyChangeModal (W&B). The tracker's PoStateCard / christy “Stepper” are progress steppers.
export const numberStepper: ComponentDocs = {
  guide: {
    useFor: ['A whole number people nudge up or down: weeks of cover, case packs.', 'A number with clear limits.'],
    avoid: [
      { when: 'A large or free number', use: 'Input', slug: 'input', source: 'proposed' },
      { when: 'A rough value on a scale', use: 'Slider', slug: 'slider', source: 'proposed' },
    ],
    rules: [
      { text: 'Set `minimum` and `maximum`. The buttons stop there.', source: 'code' },
      { text: '`label` is its only name. Show the same words beside it.', source: 'code' },
      { text: 'Put the unit in `unitSuffix`: “wks”, “cases”.', source: 'code' },
      { text: 'People can still type. Check the value when they leave the field.', source: 'code' },
    ],
    doDont: [
      { do: 'Unit after the field.', dont: 'Unit typed into the value.' },
    ],
    debt: ['No visible label. You add it yourself.'],
    replaces: [
      { portal: 'Supply chain demo · /planning/demand, /planning/dome-policy', built: 'Stepper in NewItemSetup', fix: '`NumberStepper` with the same `minimum`, `maximum` and `label`.', source: 'code' },
      { portal: 'W&B · /policy', built: 'Stepper in PolicyChangeModal', fix: '`NumberStepper`; its value is already a string.', source: 'code' },
    ],
    related: ['input', 'slider', 'form-field'],
  },
  a11y: {
    builtIn: ['The field is a spin button with its limits.', '↑ ↓ step the value; the buttons don’t take focus.', 'Minus and plus are named “Less · …” and “More · …”.', 'A button turns off at its limit.'],
    yourJob: ['Show a label people can see.', 'Invalid? Say why in words next to it.'],
    specs: [
      { item: 'Height', spec: '28px' },
      { item: 'Buttons', spec: '28px wide' },
      { item: 'Value field', spec: '56px wide' },
      { item: 'Focus', spec: 'Dark border + 3px soft ring' },
      { item: 'Invalid', spec: 'Red border. Add words too' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves into the value.' },
      { key: '↑ ↓', does: 'Steps up or down, inside the limits.' },
    ],
    screenReader: [
      { when: 'Named', reads: '“Weeks of cover, spin button, 4, min 1, max 12”', ok: true },
      { when: 'Minus button', reads: '“Less · Weeks of cover, button”', ok: true },
    ],
    doDont: [{ do: 'A label people can see.', dont: 'Only the hidden name.' }],
    check: ['Tab in and press ↑: the value goes up one step.', 'At the maximum, plus is off.', 'Screen reader on: you hear the name and value.'],
    forClaude: ['`<NumberStepper label="Weeks of cover" value={v} onChange={setV} step={1} minimum={1} maximum={12} unitSuffix="wks" />`.', 'Value is a string; parse it when saving.'],
  },
  anatomy: {
    diagrams: [{ title: 'Number Stepper', parts: [
      { name: 'Minus', note: '28px wide. Off at the minimum.' },
      { name: 'Value', note: '56px wide, centred.' },
      { name: 'Plus', note: '28px wide. Off at the maximum.' },
      { name: 'Unit', note: 'Optional, after the field.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Height', '28px (`height`)'], ['Corners', '8px'], ['Border', '`--input`'], ['Dividers', '`--border` hairlines'], ['Focus', 'Dark border + 3px ring']] }],
  },
}
