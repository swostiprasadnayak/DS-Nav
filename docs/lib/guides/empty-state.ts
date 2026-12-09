import type { ComponentDocs } from '../component-guides'

// 284 Empty States across the 7 portals (Dec 2026); size sm 38, link 86, action 1. Title 18px,
// description 14px, nested rings around a 32px icon.
export const emptyState: ComponentDocs = {
  guide: {
    useFor: ['A list or panel with nothing in it yet.', 'A search or filter with no results.'],
    avoid: [
      { when: 'Still loading', use: 'Skeleton', slug: 'skeleton', source: 'proposed' },
      { when: 'Something went wrong', use: 'Panel Alert', slug: 'panel-alert', source: 'proposed' },
    ],
    options: [{ title: 'Size', rows: [
      { value: 'md', when: 'A page or a main panel. The default.', source: 'code' },
      { value: 'sm', when: 'Inside a card or a side panel.', source: 'code' },
    ] }],
    rules: [
      { text: 'Title says what’s empty: “No late POs”.', source: 'proposed' },
      { text: 'Description says why, or what to do next. One line.', source: 'proposed' },
      { text: 'Filters caused it? Offer “Clear filters” as the link.', source: 'proposed' },
      { text: 'First time? Offer the main action.', source: 'code' },
    ],
    doDont: [{ do: 'Says what’s empty and what to do.', dont: '“No data”.' }],
    replaces: [{ portal: 'Shaw dealer · /requisitions/archive', built: 'EmptyCard', fix: '`EmptyState size="sm"`.', source: 'code' }],
    related: ['skeleton', 'panel-alert', 'data-table'],
  },
  a11y: {
    builtIn: ['Title and text are plain text, read in order.', 'The icon is decorative.'],
    yourJob: ['Use a link or button people can reach for the next step.', 'After a filter empties a list, say so near the filter too.'],
    specs: [
      { item: 'Title', spec: '18px semibold' },
      { item: 'Text', spec: '14px, 22px line' },
      { item: 'Link', spec: 'Link blue, underlined. 7.4 : 1' },
      { item: 'Icon', spec: '32px in rings' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches the link or action.' }],
    screenReader: [{ when: 'Shown', reads: '“No late POs. Every PO is on time.”', ok: true }],
    doDont: [{ do: 'A next step you can reach.', dont: 'A dead end.' }],
    check: ['Tab to the link: it shows focus.', 'Screen reader on: the title makes sense alone.'],
    forClaude: ['`<EmptyState icon={<Package />} title="No late POs" description="Every PO is on time." link={{ label: "Clear filters", onClick }} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Empty State', parts: [
      { name: 'Icon', note: '32px, in three rings.' },
      { name: 'Title', note: '18px semibold.' },
      { name: 'Description', note: '14px.' },
      { name: 'Link', note: 'Optional next step.' },
    ] }],
    specs: [{ title: 'Sizes', columns: ['Size', 'Padding', 'Gap'], rows: [['md', '24 × 40px', '16px'], ['sm', '24 × 32px', '12px']] }],
  },
}
