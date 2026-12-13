import type { ComponentDocs } from '../component-guides'

// RecordPage is new (Dec 2026), rebuilt from Baladna AP's RecordPanel on Card, Pill and the shared
// pager. Back link (a or button) + pager row; header Card (16px, flat, 12px corners) leading the main
// column; <aside> beside it, 8/4 or 7/5 from 1024px (lg), sticky at 24px and scrolling inside when
// taller than the window; fillHeightOffset fills the window instead. Title is an h1. No Escape handling.
export const recordPage: ComponentDocs = {
  guide: {
    useFor: ['One record opened from a list, worked on for a while: its cards in the middle, facts and panels beside.'],
    avoid: [
      { when: 'A quick look or one decision, then back to the list', use: 'Dialog', slug: 'dialog', source: 'proposed' },
      { when: 'Details read beside the list', use: 'Detail Panel', slug: 'detail-panel', source: 'proposed' },
      { when: 'A list and the picked item, always side by side', use: 'Two Pane Layout', slug: 'two-pane-layout', source: 'proposed' },
    ],
    options: [
      { title: 'Side column', rows: [
        { value: 'narrow', size: '8 / 4', when: 'The default. Facts and short panels.', source: 'code' },
        { value: 'wide', size: '7 / 5', when: 'A document or a long panel beside the record.', source: 'code' },
      ] },
      { title: 'Height', rows: [
        { value: 'default', when: 'The page scrolls; the side column sticks.', source: 'code' },
        { value: 'fillHeightOffset', when: 'The page fills the window; each column scrolls on its own.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Always give `back`. People came from a list.', source: 'proposed' },
      { text: 'Opened from a list? Add `pager` so people don’t go back to open the next one.', source: 'proposed' },
      { text: 'Pills say what is wrong with the record. One or two.', source: 'team' },
      { text: 'A StatusStepper goes first in the main column. `progress` is for a small bar only.', source: 'proposed' },
      { text: 'What needs doing sits on the first screen, without scrolling.', source: 'team' },
      { text: 'Status colours: green done, red needs action, grey to come.', source: 'team' },
    ],
    doDont: [{ do: 'Record in the middle, facts beside it.', dont: 'Facts first, the record pushed down.' }],
    debt: ['Escape doesn’t leave the page. The portal copy did.'],
    replaces: [
      { portal: 'Baladna AP · /v2/invoices, /v2/payments', built: 'RecordPanel (CasePage, BatchPage)', fix: '`RecordPage`; the document viewer stays local.', source: 'code' },
    ],
    related: ['dialog', 'detail-panel', 'status-stepper'],
  },
  a11y: {
    builtIn: [
      'The record’s name is the page’s main heading.',
      'The side column is a named region.',
      'Back is a real link when it has an address.',
      'Paging reads out the new place, “4 of 7”.',
      'At the first or last record the arrow stays in reach but does nothing.',
      'While loading, the header says “Loading…” to screen readers.',
    ],
    yourJob: [
      'Name the side column if “Details” doesn’t fit.',
      'When the record changes, keep focus where it was; don’t jump to the top.',
      'Use real headings inside each card.',
    ],
    specs: [
      { item: 'Title', spec: '18px semibold, main heading' },
      { item: 'Id and facts', spec: '12px and 13px, grey' },
      { item: 'Pager arrows', spec: '28px, named “Previous” and “Next”' },
      { item: 'Side column', spec: 'Sticks 24px from the top' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Back, pager, then the main column, then the side column.' },
      { key: 'Enter', does: 'Goes back, or to the previous or next record.' },
    ],
    screenReader: [
      { when: 'Landmarks', reads: '“Details, complementary”', ok: true },
      { when: 'Next record', reads: '“4 of 7”', ok: true },
    ],
    doDont: [{ do: 'Back says where it goes: “Orders”.', dont: 'An arrow with no words.' }],
    check: ['Heading list: the record’s name is the one main heading.', 'Page to the last record with Enter: focus stays on the arrow.', 'At 375px wide: one column, side panels last.'],
    forClaude: [
      '`<RecordPage back={{ label: "Orders", href: "/orders" }} pager={{ index, count, onPrevious, onNext }} recordId="PO 4502" title="Globex" meta={…} pills={<Pill variant="danger" size="sm">Short</Pill>} aside={<Card>…</Card>}>…</RecordPage>`.',
      'Put `<StatusStepper />` first in children; `progress` takes a `<StepDots />`.',
      '`asideWidth="wide"` for 7/5; `fillHeightOffset={96}` to fill the window under a 96px app header.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Record Page', parts: [
      { name: 'Back', note: 'Ghost link to the list.' },
      { name: 'Pager', note: '“3 of 7” between 28px arrows.' },
      { name: 'Header card', note: 'Id, title, facts, pills, small progress.' },
      { name: 'Main column', note: 'The record’s cards, 12px apart.' },
      { name: 'Side column', note: 'Panels beside, sticky.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Part', 'Value'], rows: [
        ['Columns (from 1024px)', '8 / 4, or 7 / 5 wide'],
        ['Column gap', '16px'],
        ['Card gap', '12px'],
        ['Header card', '16px padding, 12px corners, flat'],
      ] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [
        ['Title', '18px / 26px, semibold'],
        ['Id', '12px / 16px, grey'],
        ['Facts', '13px / 20px, grey, tabular'],
        ['Progress', 'Under a hairline, 14px below'],
        ['Sticky top', '24px (`stickyTop`)'],
      ] },
    ],
  },
}
