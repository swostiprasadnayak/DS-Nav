import type { ComponentDocs } from '../component-guides'

// Dialog: sizes sm 360 / md 512 / lg 680 / full. Focuses the first control, traps Tab, Escape closes,
// focus returns to the opener, page scroll locks (checked in Chrome). Named only by `ariaLabel`.
// Record window (Dec 2026): `pager` (hidden below 2, arrows aria-disabled at the ends, position in a
// polite live region, close moves into the header row), `pills`, `meta`, `pinnedTop`, `footerNote`,
// `scrollKey`. No width presets: `maxWidth`. Footer fill is the `--dialog-footer-bg` token.
export const dialog: ComponentDocs = {
  guide: {
    useFor: [
      'A decision that has to happen before going on: confirm, approve, fix a conflict.',
      'A short form that belongs to one action.',
      'One record from a list, read and acted on in place, with previous and next.',
    ],
    avoid: [
      { when: 'Details people read beside the list', use: 'Detail Panel', slug: 'detail-panel', source: 'proposed' },
      { when: 'A quick menu or choice under a button', use: 'Popover', slug: 'popover', source: 'proposed' },
      { when: 'A message that needs no answer', use: 'Toast', slug: 'toast', source: 'proposed' },
      { when: 'A record people work in for a while, with side panels', use: 'Record Page', slug: 'record-page', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'sm', size: '360px', when: 'Confirm or delete: a line and two buttons.', source: 'code' },
      { value: 'md', size: '512px', when: 'The default. A short form.', source: 'code' },
      { value: 'lg', size: '680px', when: 'A table or a longer form.', source: 'code' },
      { value: 'full', size: '96vw', when: 'Rare. A whole task.', source: 'code' },
    ] }, { title: 'Record window', rows: [
      { value: 'pager', when: 'Opened from a list: previous, next and “3 of 7”.', source: 'code' },
      { value: 'pills', when: 'The record’s status, beside the title.', source: 'code' },
      { value: 'meta', when: 'Ids, amount and dates, under the title.', source: 'code' },
      { value: 'pinnedTop', when: 'A summary, stepper or tabs that stay put while the body scrolls.', source: 'code' },
      { value: 'footerNote', when: 'One line of context beside the buttons.', source: 'code' },
      { value: 'maxWidth', when: 'The record window’s width. There are no record size presets.', source: 'code' },
    ] }],
    rules: [
      { text: 'The title asks or names the task: “Approve 3 POs?”', source: 'proposed' },
      { text: 'Buttons say what happens: “Approve”, not “OK”. Main one on the right.', source: 'proposed' },
      { text: 'One dialog at a time. Don’t open one from another.', source: 'proposed', decide: true },
      { text: 'Pass `ariaLabel` with the title text.', source: 'code' },
      { text: 'Page through records with `pager`, not your own arrows. It hides below 2 records and puts the close in the header.', source: 'code' },
      { text: 'Pills show what is wrong with the record. One or two, not every state.', source: 'team' },
      { text: 'Footer note: only what helps the decision. Leave it out otherwise.', source: 'team' },
      { text: 'Pass `scrollKey` (record and tab) so a new record starts at the top.', source: 'code' },
    ],
    doDont: [{ do: 'Title asks; buttons answer.', dont: '“Are you sure?” with OK and Cancel.' }],
    debt: ['The title isn’t tied to the dialog. It has no name unless you pass `ariaLabel`.'],
    replaces: [
      { portal: 'Baladna AP · /v2/invoices, /v2/payments', built: 'RecordModal', fix: '`Dialog` with `pager`, `pills`, `meta`, `pinnedTop` and `footerNote`.', source: 'code' },
    ],
    related: ['detail-panel', 'record-page', 'popover', 'button'],
  },
  a11y: {
    builtIn: [
      'Read as a modal dialog.',
      'Focus moves to the first control; Tab stays inside.',
      'Escape closes it and focus goes back to the button that opened it.',
      'The page behind can’t scroll.',
      'Paging reads out the new place, “4 of 7”.',
      'At the first or last record the arrow stays in reach but does nothing, so focus isn’t lost.',
    ],
    yourJob: ['Pass `ariaLabel` with the title text, and update it when the record changes.', 'Put the safe choice first, so Enter can’t do harm.'],
    specs: [
      { item: 'Width', spec: '360, 512 or 680px' },
      { item: 'Corners', spec: '16px' },
      { item: 'Title', spec: '18px semibold' },
      { item: 'Footer', spec: '60px, grey' },
      { item: 'Close', spec: '28px, named “Close”' },
      { item: 'Pager arrows', spec: '28px, named “Previous” and “Next”' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves through controls, wrapping inside.' },
      { key: 'Escape', does: 'Closes it.' },
      { key: 'Enter', does: 'Presses the focused button.' },
    ],
    screenReader: [
      { when: 'With `ariaLabel`', reads: '“Approve 3 POs?, dialog”', ok: true },
      { when: 'Without', reads: '“dialog”. No name', ok: false },
      { when: 'Next record', reads: '“4 of 7”', ok: true },
    ],
    doDont: [{ do: 'Buttons say what they do.', dont: 'OK and Cancel.' }],
    gaps: ['No name unless you pass `ariaLabel`.'],
    check: ['Open it from the keyboard: focus is inside.', 'Tab past the last button: it wraps.', 'Escape: it closes, focus returns.', 'Page to the last record with Enter: focus stays on the arrow.'],
    forClaude: [
      '`<Dialog open={o} onClose={close} title="Approve 3 POs?" ariaLabel="Approve 3 POs?" footer={…} />`.',
      'Keep `closeOnEscape` on.',
      'Record window: `<Dialog title={r.name} ariaLabel={r.name} pills={<Pill variant="danger">Short</Pill>} meta={…} pager={{ index, count, onPrevious, onNext }} pinnedTop={<Tabs …/>} scrollKey={`${r.id}:${tab}`} footerNote="…" footer={…} maxWidth={758} headerVariant="compact" footerVariant="compact" />`.',
      '`pager.previousLabel` / `nextLabel` / `formatPosition` translate the pager.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Dialog', parts: [
      { name: 'Title', note: '18px semibold.' },
      { name: 'Description', note: '14px grey. Optional.' },
      { name: 'Close', note: '28px, top right.' },
      { name: 'Body', note: '24px padding. Scrolls when tall.' },
      { name: 'Footer', note: '60px, grey. Buttons on the right.' },
    ] }, { title: 'Record window', parts: [
      { name: 'Pills', note: 'Beside the title. Wrap under it when full.' },
      { name: 'Meta', note: '13px grey facts under the title.' },
      { name: 'Pager', note: '28px arrows, “3 of 7” between, then a divider and Close.' },
      { name: 'Pinned band', note: 'Between header and body. Never scrolls.' },
      { name: 'Footer note', note: '13px grey, left. Buttons on the right.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Size', 'Width'], rows: [['sm', '360px'], ['md', '512px'], ['lg', '680px'], ['full', '96vw, 90vh']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '16px'], ['Shadow', '`shadow-lg` or `--shadow-modal`'], ['Max height', '90vh'], ['Footer fill', '`--dialog-footer-bg`; compact: sunken grey']] },
      { title: 'Record window', columns: ['Part', 'Value'], rows: [['Pager arrows', '28px ghost buttons'], ['Position', '12px, grey, tabular'], ['Meta', '13px / 18px, grey'], ['Footer note', '13px / 18px, grey; footer grows to fit'], ['Pills gap', '8px']] },
    ],
  },
}
