import type { ComponentDocs } from '../component-guides'

// CopyButton is new (Dec 2026), lifted out of the compound Table's id cell. 12px (sm) or 14px (md) icon,
// p-1 with -mx-1 so the 20px hit area adds no width; tick for 1500ms; stopPropagation; sr-only role=status.
export const copyButton: ComponentDocs = {
  guide: {
    useFor: ['A value people paste somewhere else: an order number, a tracking code, an email.'],
    avoid: [
      { when: 'Dates, statuses and totals', use: 'plain text', source: 'proposed' },
      { when: 'Sharing a whole page', use: 'Button', slug: 'button', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'sm', size: '12px icon', when: 'Default. Table cells.', source: 'code' },
      { value: 'md', size: '14px icon', when: 'Record fields.', source: 'proposed' },
    ] }],
    rules: [
      { text: 'Only on values people retype elsewhere.', source: 'team' },
      { text: 'Say what it copies: `label="order number"`.', source: 'code' },
      { text: 'The tick shows for 1.5 s, then the copy icon comes back.', source: 'code' },
      { text: 'A click doesn’t open the row or card it sits in.', source: 'code' },
      { text: 'Put it straight after the value.', source: 'proposed' },
    ],
    doDont: [{ do: 'Copy beside an order number.', dont: 'Copy beside a date.' }],
    replaces: [
      { portal: 'W&B', built: 'CopyIcon', fix: '`CopyButton`.', source: 'code' },
      { portal: 'Supply chain demo', built: 'CopyValue (RecordCard)', fix: '`CopyButton` with `label`.', source: 'code' },
      { portal: 'Shaw dealer health', built: 'RecordCard copy', fix: '`CopyButton`.', source: 'code' },
      { portal: 'Baladna AP', built: 'Field copy (RecordCard)', fix: '`CopyButton`.', source: 'code' },
    ],
    related: ['panel-info-grid', 'data-table', 'text-link-button'],
  },
  a11y: {
    builtIn: [
      'A real button: Tab, Enter and Space work.',
      'Its name says what it copies: “Copy order number”.',
      'After a copy, a screen reader hears “Order number copied”.',
      'A click doesn’t reach the row around it.',
      'The colour fade is off when reduced motion is on.',
    ],
    yourJob: ['Name the value in a few words.', 'Keep the value on screen. The button only copies it.'],
    specs: [
      { item: 'Icon', spec: '12px (sm) or 14px (md)' },
      { item: 'Hit area', spec: '20 × 20px (sm), 22 × 22px (md)' },
      { item: 'Colour', spec: 'Grey, darker on hover, green tick' },
      { item: 'Focus', spec: '2px ring. 1.7 : 1, needs 3 : 1' },
      { item: 'Tick', spec: '1.5 s' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to it.' }, { key: 'Enter / Space', does: 'Copies the value.' }],
    screenReader: [
      { when: 'Named', reads: '“Copy order number, button”', ok: true },
      { when: 'After a copy', reads: '“Order number copied”', ok: true },
      { when: 'No name given', reads: '“Copy ORD-1847, button”', ok: true },
    ],
    doDont: [{ do: 'A ring shows on focus.', dont: 'No sign of focus.' }],
    gaps: [
      'The hit area is 20px, under the 24px target. Keep other controls a few pixels away.',
      'The focus ring is the DS ring grey, about 1.7 : 1 on white, under the 3 : 1 it needs. This is true of every DS control.',
    ],
    check: ['Tab to it and press Enter: the tick shows and “copied” is read.', 'Press it inside a clickable row: the row doesn’t open.'],
    forClaude: [
      '`<CopyButton value="ORD-1847" label="order number" />` right after the value; `size="md"` in record fields.',
      'It calls `stopPropagation` and has its own `role="status"` live region; don’t add another.',
      '`onCopy(value)` fires after the clipboard write succeeds.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Copy Button', parts: [
      { name: 'Icon', note: 'Copy icon in grey. A green tick for 1.5 s after a copy.' },
      { name: 'Hit area', note: '4px around the icon. It adds no width beside the value.' },
    ] }],
    specs: [
      { title: 'Sizes', code: true, columns: ['Size', 'Icon', 'Hit area'], rows: [['sm', '12px', '20 × 20px'], ['md', '14px', '22 × 22px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '4px'], ['Idle', 'Secondary grey'], ['Hover', 'Primary text'], ['Copied', 'Success green, bold tick'], ['Focus', '2px ring']] },
    ],
  },
}
