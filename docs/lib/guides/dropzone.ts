import type { ComponentDocs } from '../component-guides'

// 16 Dropzones across 6 portals (Dec 2026). Variants: box (default) and button. Default box text:
// “Click or drag files to upload”. Size errors are shown; type errors depend on `accept`.
export const dropzone: ComponentDocs = {
  guide: {
    useFor: ['Uploading a file: a price list, a PO, a photo.'],
    avoid: [{ when: 'Pasting text or a number', use: 'Textarea', slug: 'textarea', source: 'proposed' }],
    options: [{ title: 'Look', rows: [
      { value: 'box', when: 'The upload is the main task on the screen.', source: 'code' },
      { value: 'button', when: 'Attaching a file is a side task, in a form or a row.', source: 'proposed' },
    ] }],
    rules: [
      { text: 'Say what to upload in `label`: “Drop the price list here”.', source: 'proposed' },
      { text: 'Say the file types and limit in `description`: “CSV or XLSX, up to 10 MB”.', source: 'proposed' },
      { text: 'Set `accept` and `maxSize` to match what you said.', source: 'code' },
      { text: 'Show each file with a way to remove it.', source: 'code' },
    ],
    doDont: [{ do: 'Says what and how big.', dont: 'Only “Upload files”.' }],
    debt: ['It reads as a button, not as “upload”.'],
    related: ['button', 'textarea', 'empty-state'],
  },
  a11y: {
    builtIn: ['The box is a button: Tab to it, Enter or Space opens the file chooser.', 'Each file has a named Remove button.', 'Size errors show as text.'],
    yourJob: ['Make the label say it uploads.', 'Say which files are allowed before people pick.', 'Announce when a file is added if the list is far away.'],
    specs: [
      { item: 'Box', spec: '2px dashed border, 32px padding' },
      { item: 'Label', spec: '14px medium' },
      { item: 'Description', spec: '12px grey' },
      { item: 'Remove button', spec: '22px. Needs 24px' },
      { item: 'Disabled', spec: '50% opacity, out of Tab order' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to the box, then each Remove.' }, { key: 'Enter / Space', does: 'Opens the file chooser.' }],
    screenReader: [
      { when: 'The box', reads: '“Drop the price list here, button”', ok: true },
      { when: 'A file', reads: '“Remove prices.csv, button”', ok: true },
    ],
    doDont: [{ do: 'Says what and how big.', dont: 'Only “Upload files”.' }],
    gaps: ['Remove buttons are 22px. Touch needs 24px.'],
    check: ['Tab to it and press Enter: the file chooser opens.', 'Add a file too big: the message says the limit.', 'Screen reader on: you hear what to upload.'],
    forClaude: ['`<Dropzone label="Drop the price list here" description="CSV or XLSX, up to 10 MB" accept=".csv,.xlsx" maxSize={10_000_000} onFilesAdded={…} />`.', 'Controlled list: `files` + `onFileRemove`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Dropzone', parts: [
      { name: 'Box', note: '2px dashed, grey fill. Darkens on drag.' },
      { name: 'Icon', note: 'Upload arrow.' },
      { name: 'Label', note: '14px medium.' },
      { name: 'Description', note: '12px grey. Types and size.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Padding', '24 × 32px'], ['Gap', '6px'], ['Corners', '8px'], ['File row', '8 × 16px padding, Remove 22px'], ['Disabled', '50% opacity']] }],
  },
}
