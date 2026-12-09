import type { ComponentDocs } from '../component-guides'

// 9 Breadcrumbs across 4 portals (Dec 2026). nav “Breadcrumb”, last item aria-current="page",
// separators hidden, `maxItems` folds the middle into “…”. Focus ring 1px.
export const breadcrumbs: ComponentDocs = {
  guide: {
    useFor: ['Showing where a page sits, two or more levels deep: Suppliers › Globex › PO 4502.'],
    avoid: [
      { when: 'Top-level pages', use: 'Side Nav', slug: 'side-nav', source: 'proposed' },
      { when: 'Switching views on one page', use: 'Tabs', slug: 'tabs', source: 'proposed' },
    ],
    rules: [
      { text: 'Last item is the current page, not a link.', source: 'code' },
      { text: 'Use the names people see on those pages.', source: 'proposed' },
      { text: 'More than 4 levels? Set `maxItems` to fold the middle.', source: 'code' },
    ],
    doDont: [{ do: 'Short names, current page last.', dont: 'Long names that wrap.' }],
    debt: ['The focus ring is 1px. It needs 2px at 3 : 1.'],
    related: ['page-heading', 'side-nav', 'tabs'],
  },
  a11y: {
    builtIn: ['A nav named “Breadcrumb”.', 'The current page is marked as current.', 'Separators are hidden from screen readers.'],
    yourJob: ['Keep names short so they don’t wrap.'],
    specs: [
      { item: 'Text', spec: '14px. Links grey, current dark' },
      { item: 'Separator', spec: '14px chevron' },
      { item: 'Focus ring', spec: '1px. Needs 2px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves link to link.' }, { key: 'Enter', does: 'Follows the link.' }],
    screenReader: [{ when: 'Current page', reads: '“PO 4502, current page”', ok: true }],
    doDont: [{ do: 'Current page isn’t a link.', dont: 'Every item a link.' }],
    gaps: ['The focus ring is 1px.'],
    check: ['Tab through: each link shows focus.', 'Screen reader on: the last item says current page.'],
    forClaude: ['`<Breadcrumbs items={[{ label: "Suppliers", href: "/suppliers" }, { label: "Globex" }]} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Breadcrumbs', parts: [
      { name: 'Link', note: '14px grey. Dark on hover.' },
      { name: 'Separator', note: 'Chevron, hidden from screen readers.' },
      { name: 'Current page', note: '14px dark. Not a link.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Text', '14px'], ['Separator', '14px'], ['Folded', '“…” when over `maxItems`']] }],
  },
}
