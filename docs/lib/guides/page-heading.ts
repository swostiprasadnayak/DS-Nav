import type { ComponentDocs } from '../component-guides'

// 142 Page Headings across 5 portals (Dec 2026). AI star, 20px title (an h2), optional 14px subtitle,
// optional `actions` (8px apart; a 280px basis for the heading wraps them under it on phones).
// A lone title centres on the star. The star always shows (open question, not changed here).
export const pageHeading: ComponentDocs = {
  guide: {
    useFor: ['The title at the top of a view Christy works in, with the page’s own buttons.'],
    avoid: [
      { when: 'A section inside a page', use: 'a plain heading', source: 'proposed' },
      { when: 'A dialog title', use: 'Dialog', slug: 'dialog', source: 'proposed' },
      { when: 'One record’s page, with back and pager', use: 'Record Page', slug: 'record-page', source: 'proposed' },
    ],
    options: [{ title: 'Parts', rows: [
      { value: 'title', when: 'Always. The page’s name.', source: 'code' },
      { value: 'subtitle', when: 'Only when people act on it. Usually left out.', source: 'team' },
      { value: 'actions', when: 'The page’s own buttons, at the end of the row.', source: 'code' },
    ] }],
    rules: [
      { text: 'Title: the page’s name, 1–3 words.', source: 'proposed' },
      { text: 'No subtitle unless people act on it. No captions or helper lines.', source: 'team' },
      { text: 'Page buttons go in `actions`. They wrap under the title on phones.', source: 'code' },
      { text: 'One per page.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short title, page buttons at the end.', dont: 'A sentence as title, a caption under it.' }],
    debt: ['The title is an h2. Pages need one h1 somewhere.', 'The AI star always shows, on every page.'],
    replaces: [
      { portal: 'Baladna AP · /v2/agent, /v2/rules', built: 'PageHead', fix: '`PageHeading` with `actions`.', source: 'code' },
      { portal: 'Supply chain demo · /baladna/board, /baladna/clash-room', built: 'PageHead in plant kit', fix: '`PageHeading`.', source: 'code' },
    ],
    related: ['breadcrumbs', 'side-nav', 'record-page'],
  },
  a11y: {
    builtIn: ['The title is a real heading.', 'The star is decorative.', 'Buttons follow the title in reading and Tab order.'],
    yourJob: ['Make sure the page has one h1.', 'Name icon-only buttons in `actions`.'],
    specs: [
      { item: 'Title', spec: '20px semibold. 16 : 1' },
      { item: 'Subtitle', spec: '14px grey. 7.6 : 1' },
      { item: 'Actions', spec: '8px apart, 16px from the title' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips the heading; reaches the buttons in order.' }],
    screenReader: [{ when: 'Heading list', reads: '“Supply gaps, heading level 2”', ok: true }],
    doDont: [{ do: 'Short, plain title.', dont: 'All caps.' }],
    gaps: ['It’s an h2, so pages can end up with no h1.'],
    check: ['Screen reader heading list: the page title is there.', 'At 320px wide: the buttons sit under the title, nothing scrolls sideways.'],
    forClaude: [
      '`<PageHeading title="Supply gaps" />`.',
      '`<PageHeading title="Invoices" actions={<Button variant="outline" iconLeft={<UploadSimple />}>Upload a document</Button>} />`.',
      '`subtitle` is optional; pass it only when people act on it.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Page Heading', parts: [
      { name: 'AI star', note: 'Large, decorative.' },
      { name: 'Title', note: '20px semibold.' },
      { name: 'Actions', note: 'Optional. End of the row; under the title on phones.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Title', '20px / 22.8px, heading colour'],
      ['Subtitle', 'Optional. 14px / 1.5, grey'],
      ['Actions', '8px apart, 16px from the heading'],
      ['Wrap', 'Under the title when the heading has less than 280px'],
    ] }],
  },
}
