import type { ComponentDocs } from '../component-guides'

// Not used on its own (Dec 2026), but TableShell's footer uses it (294 tables). 4 portals hand-build pagers. nav "Pagination", Previous / Next named,
// pages "Page n", current = aria-current page. Focus ring 1px. Sizes 28 / 32 / 40px.
export const pagination: ComponentDocs = {
  guide: {
    useFor: ['Long lists split into pages: orders, invoices.'],
    avoid: [
      { when: 'A table', use: 'Table Shell (pager built in)', slug: 'table-shell', source: 'code' },
      { when: 'A short list', use: 'one scrolling list', source: 'proposed' },
      { when: 'Steps in a flow', use: 'Step Dots', slug: 'step-dots', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'sm', size: '28px', when: 'Under small lists.', source: 'code' },
      { value: 'md', size: '32px', when: 'The default.', source: 'code' },
      { value: 'lg', size: '40px', when: 'Touch.', source: 'code' },
    ] }],
    rules: [
      { text: 'Put it under the list, aligned right.', source: 'proposed' },
      { text: 'Show the range too: “21–40 of 312”.', source: 'proposed' },
      { text: 'Hide it when there is one page.', source: 'proposed' },
    ],
    doDont: [{ do: 'Range shown with the pager.', dont: 'Pager with no range.' }],
    debt: ['The focus ring is 1px.'],
    replaces: [
      { portal: 'Supply chain demo · /buying/pricing, /pricing-intelligence/analysis', built: 'PagerRange', fix: '`Pagination` with a range line.', source: 'code' },
      { portal: 'W&B · /buying, /floorplan/cashflow', built: 'Pagination', fix: '`Pagination`.', source: 'code' },
    ],
    related: ['data-table', 'table-shell', 'step-dots'],
  },
  a11y: {
    builtIn: ['A named nav: “Pagination”.', 'Previous, Next and each page are named.', 'The current page is marked.'],
    yourJob: ['Move focus to the top of the list after a page change.'],
    specs: [
      { item: 'Buttons', spec: '28 / 32 / 40px' },
      { item: 'Current', spec: 'Filled dark' },
      { item: 'Focus ring', spec: '1px. Needs 2px' },
      { item: 'Gap', spec: '“...” between far pages' },
    ],
    keyboard: [{ key: 'Tab', does: 'Previous, pages, Next.' }, { key: 'Enter', does: 'Goes to that page.' }],
    screenReader: [
      { when: 'Current page', reads: '“Page 3, current page, button”', ok: true },
      { when: 'Arrow', reads: '“Next page, button”', ok: true },
    ],
    doDont: [{ do: 'Current page filled.', dont: 'Only a colour change.' }],
    gaps: ['Focus ring is 1px.'],
    check: ['Tab through: each button says its page.'],
    forClaude: ['`<Pagination total={312} page={p} pageSize={20} onChange={setP} />` with “21–40 of 312” beside it.'],
  },
  anatomy: {
    diagrams: [{ title: 'Pagination', parts: [
      { name: 'Previous', note: 'Off on page 1. Word + arrow.' },
      { name: 'Page', note: 'Named “Page n”.' },
      { name: 'Current', note: 'Filled dark.' },
      { name: 'Gap', note: '“...”, hidden pages.' },
      { name: 'Next', note: 'Off on the last page.' },
    ] }],
    specs: [{ title: 'Sizes', columns: ['Size', 'Button', 'Text'], rows: [['sm', '28px', '12px'], ['md', '32px', '14px'], ['lg', '40px', '16px']] }],
  },
}
