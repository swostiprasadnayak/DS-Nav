import type { ComponentDocs } from '../component-guides'

// ReasonPicker is new (Dec 2026), lifted from EditableFigure's reason field (same look: 12px medium
// label, 4px gaps, md Select, md Input for "Other"). The field only; the host owns the buttons.
// getPickedReason(reason, note, otherReason) = the note for "Other", else the reason; '' until complete.
export const reasonPicker: ComponentDocs = {
  guide: {
    useFor: ['Why someone rejects, parks or overrides something: one reason from a short list.'],
    avoid: [
      { when: 'An open question with no set answers', use: 'Textarea', slug: 'textarea', source: 'proposed' },
      { when: 'Changing a number, with its reason', use: 'Editable Figure', slug: 'editable-figure', source: 'code' },
      { when: 'A choice that changes what happens next', use: 'Radio Card Group', slug: 'radio-card-group', source: 'proposed' },
    ],
    options: [
      { title: 'Note', rows: [
        { value: 'otherReason', when: 'The reason that asks for a note. Default “Other”.', source: 'code' },
      ] },
      { title: 'State', rows: [
        { value: 'isRequired', when: 'The action needs a reason: a red * after the label.', source: 'code' },
        { value: 'error', when: 'A confirm was pressed with the reason missing.', source: 'proposed' },
        { value: 'disabled', when: 'The decision is made and can’t change.', source: 'proposed' },
      ] },
    ],
    rules: [
      { text: 'Keep the list short (3–6) and the reasons distinct, so the log reads as a pattern.', source: 'proposed' },
      { text: 'Put “Other” last. It asks for a note.', source: 'code' },
      { text: 'Hold the confirm until `getPickedReason` isn’t empty.', source: 'code' },
      { text: 'The field only: your window or band owns Cancel and Confirm.', source: 'code' },
    ],
    doDont: [{ do: 'A short list, “Other” last.', dont: 'A free-text box for every reason.' }],
    debt: ['Select has no error state, so ReasonPicker draws the red edge itself.'],
    replaces: [
      { portal: 'LPS pricing · decisions', built: 'ReasonPanel reason list', fix: '`ReasonPicker` inside the panel.', source: 'code' },
      { portal: 'Allison procurement · /opportunities', built: 'RejectDialog, ParkDialog reasons', fix: '`ReasonPicker` with their “Other” wording in `otherReason`.', source: 'code' },
      { portal: 'DS · EditableFigure', built: 'Its own reason field', fix: 'Now uses `ReasonPicker`.', source: 'code' },
    ],
    related: ['editable-figure', 'select', 'form-field'],
  },
  a11y: {
    builtIn: [
      'The list is a combobox named by the label; the note is named “Note”.',
      'The note shows only for “Other”.',
      'The error is read with the part that’s missing.',
    ],
    yourJob: ['Name the field with `label`; it also names the list.', 'Show `error` after a confirm, not while people pick.'],
    specs: [
      { item: 'List and note', spec: '32px tall' },
      { item: 'Label', spec: '12px medium' },
      { item: 'Error', spec: '12px red. 4.8 : 1' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the list, then the note.' },
      { key: 'Enter / Space / ↓', does: 'Opens the list.' },
      { key: '↑ ↓ then Enter', does: 'Picks a reason.' },
      { key: 'Escape', does: 'Closes the list.' },
    ],
    screenReader: [
      { when: 'The list', reads: '“Reason, combobox, Choose a reason”', ok: true },
      { when: '“Other”, no note, after an error', reads: '“Note, invalid entry, … Say why”', ok: true },
    ],
    doDont: [{ do: 'The error says what’s missing.', dont: 'A red edge with no words.' }],
    check: [
      'Tab to the list, open it, pick “Other”: Tab reaches the note.',
      'Confirm with nothing picked: you hear the error.',
    ],
    forClaude: [
      '`<ReasonPicker reasons={[…, "Other"]} value={reason} onChange={setReason} note={note} onNoteChange={setNote} />`. Controlled; `value` "" = none.',
      '`getPickedReason(reason, note, otherReason?)` returns what to record: the trimmed note for "Other", else the reason; "" until complete. Gate the confirm on it.',
      'The Select trigger gets aria-label={label}; aria-invalid and aria-describedby (the error) go on the list, or on the note when "Other" has no note.',
      'Options: `otherReason` ("Other"), `label` ("Reason"), `placeholder`, `notePlaceholder` ("Say why"), `noteLabel` ("Note"), `isRequired`, `error`, `disabled`.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Reason Picker', parts: [
      { name: 'Label', note: '12px medium, 4px above.' },
      { name: 'List', note: 'A 32px Select.' },
      { name: 'Note', note: 'For “Other” only. A 32px field.' },
      { name: 'Error', note: '12px red, 4px under.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Part', 'Value'], rows: [
        ['Label', '12px medium'],
        ['List', '32px (Select md)'],
        ['Note', '32px (Input md)'],
        ['Gaps', '4px'],
      ] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [
        ['Label colour', 'Primary text'],
        ['Required', 'Red * after the label'],
        ['Error', '`--destructive`'],
      ] },
    ],
  },
}
