import type { ComponentDocs } from '../component-guides'

// FormField is new: 0 portal uses (Dec 2026). Label 12/18, --text-secondary, 4px over or 8px before.
// Without `htmlFor` a vertical field is a <label> wrapping the control.
export const formField: ComponentDocs = {
  guide: {
    useFor: ['Naming a control that has no `label` of its own: Select, Number Stepper, Date Range Picker.', 'Marking a field as required.'],
    avoid: [{ when: 'Input or Textarea', use: 'their own `label` prop', slug: 'input', source: 'code' }],
    options: [{ title: 'Orientation', rows: [
      { value: 'vertical', when: 'Forms and dialogs. Label 4px above.', source: 'code' },
      { value: 'horizontal', when: 'Toolbars and settings rows. Label 8px before.', source: 'code' },
    ] }],
    rules: [
      { text: 'One to four words. No colon.', source: 'proposed', decide: true },
      { text: 'Mark only required fields, with `isRequired`. Don’t mark optional ones too.', source: 'proposed' },
      { text: 'Custom control? Pass `htmlFor`, or `isLabelWrapper={false}` and name it with `aria-label`.', source: 'code' },
    ],
    doDont: [{ do: 'Short label above.', dont: 'A sentence with a colon.' }],
    debt: ['The red “*” is read as “star”, not “required”.'],
    related: ['input', 'select', 'number-stepper'],
  },
  a11y: {
    builtIn: ['With `htmlFor`, the label is tied to that control.', 'Without it, the label wraps the control, so clicking the name focuses it.'],
    yourJob: ['Custom controls: tie the name with `htmlFor` or `aria-labelledby`.', 'Required: set `required` or `aria-required` on the control.'],
    specs: [
      { item: 'Label', spec: '12px, 18px line. 7.6 : 1' },
      { item: 'Gap', spec: '4px above, 8px before' },
      { item: 'Required', spec: 'Red “*”. Read as “star”' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips the label; goes to the control.' }],
    screenReader: [
      { when: 'Tied label', reads: '“Store tier, pop-up button”', ok: true },
      { when: 'Not tied', reads: '“pop-up button”', ok: false },
    ],
    doDont: [{ do: 'Label tied to the control.', dont: 'Label floating near it.' }],
    gaps: ['The “*” is read as “star”.'],
    check: ['Click the label: the control focuses.', 'Screen reader on: the control says its label.'],
    forClaude: ['`<FormField label="Store tier" htmlFor={id}><Select … id={id} /></FormField>`.', 'Required: `isRequired` and `aria-required` on the control.'],
  },
  anatomy: {
    diagrams: [{ title: 'Form Field', parts: [
      { name: 'Label', note: '12px, grey.' },
      { name: 'Required mark', note: 'Red “*”, optional.' },
      { name: 'Control', note: 'Any field, 4px below.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Label', '12px / 18px, `--text-secondary`'], ['Vertical gap', '4px'], ['Horizontal gap', '8px, centred']] }],
  },
}
