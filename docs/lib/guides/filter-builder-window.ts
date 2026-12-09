import type { ComponentDocs } from '../component-guides'

// FilterBuilderWindow is new: 0 portal uses (Dec 2026). 560px, non-modal, draggable, portalled to the
// end of the page. Opening leaves focus on the opener; Tab goes on through the page (checked in Chrome).
export const filterBuilderWindow: ComponentDocs = {
  guide: {
    useFor: ['Building a filter with several conditions, and saving it.'],
    avoid: [
      { when: 'One quick filter', use: 'Pick Select', slug: 'pick-select', source: 'proposed' },
      { when: 'Showing what’s applied', use: 'Applied Filter Bar', slug: 'applied-filter-bar', source: 'proposed' },
    ],
    rules: [
      { text: 'Open it from a “Filters” button. It doesn’t block the page.', source: 'code' },
      { text: 'Empty? Offer quick-start chips, not a blank row.', source: 'code' },
      { text: 'Saved filters show “Edited” once changed.', source: 'code' },
      { text: 'Escape or a click outside closes it.', source: 'code' },
    ],
    doDont: [{ do: 'A named opener with a count.', dont: 'A bare funnel icon.' }],
    debt: ['Opening doesn’t move focus into the window; it sits at the end of the page.'],
    related: ['applied-filter-bar', 'pick-select', 'dialog'],
  },
  a11y: {
    builtIn: ['A named dialog.', 'Every field and button in it is named.'],
    yourJob: ['Move focus into it when it opens, and back to the opener when it closes.'],
    specs: [
      { item: 'Window', spec: '560px, 16px corners' },
      { item: 'Heading', spec: '44px; drags the window' },
      { item: 'Footer', spec: '56px' },
      { item: 'Close', spec: '28px' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Today: doesn’t reach it until the end of the page.' },
      { key: 'Escape', does: 'Closes it.' },
    ],
    screenReader: [{ when: 'Opened', reads: 'Nothing. Focus stays on “Filters”', ok: false }],
    gaps: ['Focus doesn’t move in on open.', 'It can only be moved by dragging, not by keyboard.'],
    check: ['Open it, press Tab: focus should be in the window.', 'Escape: it closes and focus returns.'],
    forClaude: ['After `open`, focus the first field: `ref.current?.focus()`.'],
  },
  anatomy: {
    diagrams: [],
    specs: [
      { title: 'Parts', columns: ['Part', 'What it holds'], rows: [['Heading', '44px. Grip, title, saved filter, Clear all, close'], ['Body', 'Pane pickers, then “Where” and condition rows'], ['Footer', '56px. Add filter, Save, an AI way in']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Width', '560px'], ['Corners', '16px'], ['Shadow', '`--shadow-modal`, no backdrop'], ['Condition row', 'Field · comparison · value · bin']] },
    ],
  },
}
