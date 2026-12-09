import type { ComponentDocs } from '../component-guides'

// 142 Page Headings across 5 portals (Dec 2026). AI star, 20px title (an h2), 14px subtitle.
export const pageHeading: ComponentDocs = {
  guide: {
    useFor: ['The title at the top of a view Christy works in.'],
    avoid: [
      { when: 'A section inside a page', use: 'a plain heading', source: 'proposed' },
      { when: 'A dialog title', use: 'Dialog', slug: 'dialog', source: 'proposed' },
    ],
    rules: [
      { text: 'Title: the page’s name, 1–3 words.', source: 'proposed' },
      { text: 'Subtitle: what people do here, one line.', source: 'proposed' },
      { text: 'One per page.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short title, one-line subtitle.', dont: 'A sentence as title.' }],
    debt: ['The title is an h2. Pages need one h1 somewhere.'],
    replaces: [
      { portal: 'Baladna AP · /v2/agent, /v2/rules', built: 'PageHead', fix: '`PageHeading`.', source: 'code' },
      { portal: 'Supply chain demo · /baladna/board, /baladna/clash-room', built: 'PageHead in plant kit', fix: '`PageHeading`.', source: 'code' },
    ],
    related: ['breadcrumbs', 'side-nav', 'kpi'],
  },
  a11y: {
    builtIn: ['The title is a real heading.', 'The star is decorative.'],
    yourJob: ['Make sure the page has one h1.'],
    specs: [
      { item: 'Title', spec: '20px semibold. 16 : 1' },
      { item: 'Subtitle', spec: '14px grey. 7.6 : 1' },
    ],
    keyboard: [{ key: '—', does: 'Not focusable.' }],
    screenReader: [{ when: 'Heading list', reads: '“Supply gaps, heading level 2”', ok: true }],
    doDont: [{ do: 'Short, plain title.', dont: 'All caps.' }],
    gaps: ['It’s an h2, so pages can end up with no h1.'],
    check: ['Screen reader heading list: the page title is there.'],
    forClaude: ['`<PageHeading title="Supply gaps" subtitle="Lines short this week." />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Page Heading', parts: [
      { name: 'AI star', note: 'Large, decorative.' },
      { name: 'Title', note: '20px semibold.' },
      { name: 'Subtitle', note: '14px grey.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Title', '20px / 22.8px, `--text-heading`'], ['Subtitle', '14px / 1.5, `--text-secondary`']] }],
  },
}
