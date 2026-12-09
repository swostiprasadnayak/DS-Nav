import type { ComponentDocs } from '../component-guides'

// Dialog: sizes sm 360 / md 512 / lg 680 / full. Focuses the first control, traps Tab, Escape closes,
// focus returns to the opener, page scroll locks (checked in Chrome). Named only by `ariaLabel`.
export const dialog: ComponentDocs = {
  guide: {
    useFor: ['A decision that has to happen before going on: confirm, approve, fix a conflict.', 'A short form that belongs to one action.'],
    avoid: [
      { when: 'Details people read beside the list', use: 'Detail Panel', slug: 'detail-panel', source: 'proposed' },
      { when: 'A quick menu or choice under a button', use: 'Popover', slug: 'popover', source: 'proposed' },
      { when: 'A message that needs no answer', use: 'Toast', slug: 'toast', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'sm', size: '360px', when: 'Confirm or delete: a line and two buttons.', source: 'code' },
      { value: 'md', size: '512px', when: 'The default. A short form.', source: 'code' },
      { value: 'lg', size: '680px', when: 'A table or a longer form.', source: 'code' },
      { value: 'full', size: '96vw', when: 'Rare. A whole task.', source: 'code' },
    ] }],
    rules: [
      { text: 'The title asks or names the task: “Approve 3 POs?”', source: 'proposed' },
      { text: 'Buttons say what happens: “Approve”, not “OK”. Main one on the right.', source: 'proposed' },
      { text: 'One dialog at a time. Don’t open one from another.', source: 'proposed', decide: true },
      { text: 'Pass `ariaLabel` with the title text.', source: 'code' },
    ],
    doDont: [{ do: 'Title asks; buttons answer.', dont: '“Are you sure?” with OK and Cancel.' }],
    debt: ['The title isn’t tied to the dialog. It has no name unless you pass `ariaLabel`.', 'The grey footer is a fixed colour, not a token.'],
    related: ['detail-panel', 'popover', 'button'],
  },
  a11y: {
    builtIn: ['Read as a modal dialog.', 'Focus moves to the first control; Tab stays inside.', 'Escape closes it and focus goes back to the button that opened it.', 'The page behind can’t scroll.'],
    yourJob: ['Pass `ariaLabel` with the title text.', 'Put the safe choice first, so Enter can’t do harm.'],
    specs: [
      { item: 'Width', spec: '360, 512 or 680px' },
      { item: 'Corners', spec: '16px' },
      { item: 'Title', spec: '18px semibold' },
      { item: 'Footer', spec: '60px, grey' },
      { item: 'Close', spec: '28px, named “Close”' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves through controls, wrapping inside.' },
      { key: 'Escape', does: 'Closes it.' },
      { key: 'Enter', does: 'Presses the focused button.' },
    ],
    screenReader: [
      { when: 'With `ariaLabel`', reads: '“Approve 3 POs?, dialog”', ok: true },
      { when: 'Without', reads: '“dialog”. No name', ok: false },
    ],
    doDont: [{ do: 'Buttons say what they do.', dont: 'OK and Cancel.' }],
    gaps: ['No name unless you pass `ariaLabel`.'],
    check: ['Open it from the keyboard: focus is inside.', 'Tab past the last button: it wraps.', 'Escape: it closes, focus returns.'],
    forClaude: ['`<Dialog open={o} onClose={close} title="Approve 3 POs?" ariaLabel="Approve 3 POs?" footer={…} />`.', 'Keep `closeOnEscape` on.'],
  },
  anatomy: {
    diagrams: [{ title: 'Dialog', parts: [
      { name: 'Title', note: '18px semibold.' },
      { name: 'Description', note: '14px grey. Optional.' },
      { name: 'Close', note: '28px, top right.' },
      { name: 'Body', note: '24px padding. Scrolls when tall.' },
      { name: 'Footer', note: '60px, grey. Buttons on the right.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Size', 'Width'], rows: [['sm', '360px'], ['md', '512px'], ['lg', '680px'], ['full', '96vw, 90vh']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '16px'], ['Shadow', '`shadow-lg` or `--shadow-modal`'], ['Max height', '90vh'], ['Footer fill', 'Light: #f9f9f9']] },
    ],
  },
}
