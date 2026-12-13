import type { ComponentDocs } from '../component-guides'

// 284 Empty States across the 7 portals (Dec 2026); size sm 38, link 86, action 1. Title 18px,
// description 14px, nested rings around a 32px icon. Opt-in `kind` (from the dealer-health
// StateCard): empty (tray), loading (spinner, role="status" + aria-live polite + aria-busy, spins only
// with motion allowed), error (red, --destructive 4.8 : 1), offline (amber, --pill-warning-fg 7.1 : 1).
// Loading stays grey: purple is for AI only. Without `kind` the output is unchanged.
export const emptyState: ComponentDocs = {
  guide: {
    useFor: [
      'A list or panel with nothing in it yet.',
      'A search or filter with no results.',
      'A panel that is loading, failed, or can’t reach its source.',
    ],
    avoid: [
      { when: 'Loading a table or a card with a known shape', use: 'Skeleton', slug: 'skeleton', source: 'proposed' },
      { when: 'A problem on a record that still shows', use: 'Panel Alert', slug: 'panel-alert', source: 'proposed' },
    ],
    options: [
      { title: 'Size', rows: [
        { value: 'md', when: 'A page or a main panel. The default.', source: 'code' },
        { value: 'sm', when: 'Inside a card or a side panel.', source: 'code' },
      ] },
      { title: 'Kind', rows: [
        { value: 'empty', when: 'Nothing here yet. Tray icon.', source: 'code' },
        { value: 'loading', when: 'Still fetching. Spinner, announced.', source: 'code' },
        { value: 'error', when: 'The fetch failed. Red icon.', source: 'code' },
        { value: 'offline', when: 'The source can’t be reached. Amber icon.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Title says what’s empty: “No late POs”.', source: 'proposed' },
      { text: 'Description says why, or what to do next. One line.', source: 'proposed' },
      { text: 'Filters caused it? Offer “Clear filters” as the link.', source: 'proposed' },
      { text: 'First time? Offer the main action.', source: 'code' },
      { text: 'Error: say what failed and offer “Try again”.', source: 'proposed' },
      { text: 'Offline: name the source that’s down. Never show old data as fresh.', source: 'proposed' },
      { text: 'Pass your own `icon` and it replaces the kind’s icon.', source: 'code' },
    ],
    doDont: [
      { do: 'Says what’s empty and what to do.', dont: '“No data”.' },
      { do: 'Error says what failed, with Try again.', dont: '“Something went wrong”.' },
    ],
    replaces: [{ portal: 'Shaw dealer · /requisitions/archive', built: 'EmptyCard / StateCard', fix: '`EmptyState size="sm"` with the same `kind`.', source: 'code' }],
    related: ['skeleton', 'panel-alert', 'data-table'],
  },
  a11y: {
    builtIn: [
      'Title and text are plain text, read in order.',
      'The icon is decorative.',
      'Loading is announced once, politely.',
      'The spinner stops when reduced motion is on.',
    ],
    yourJob: [
      'Use a link or button people can reach for the next step.',
      'After a filter empties a list, say so near the filter too.',
      'Say the state in the title; the icon colour is extra.',
    ],
    specs: [
      { item: 'Title', spec: '18px semibold' },
      { item: 'Text', spec: '14px, 22px line' },
      { item: 'Link', spec: 'Link blue, underlined. 7.4 : 1' },
      { item: 'Icon', spec: '32px in rings' },
      { item: 'Error icon', spec: 'Red. 4.8 : 1' },
      { item: 'Offline icon', spec: 'Amber. 7.1 : 1' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches the link or action.' }],
    screenReader: [
      { when: 'Shown', reads: '“No late POs. Every PO is on time.”', ok: true },
      { when: 'Loading', reads: 'The title, once, as a status', ok: true },
    ],
    doDont: [
      { do: 'A next step you can reach.', dont: 'A dead end.' },
      { do: 'The title says it failed.', dont: 'Only a red icon.' },
    ],
    check: ['Tab to the link: it shows focus.', 'Screen reader on: the title makes sense alone.', 'Reduced motion on: the spinner holds still.'],
    forClaude: [
      '`<EmptyState icon={<Package />} title="No late POs" description="Every PO is on time." link={{ label: "Clear filters", onClick }} />`.',
      '`<EmptyState kind="error" title="Couldn’t load requests" action={<Button variant="outline" size="sm">Try again</Button>} />`. kind: "empty" | "loading" | "error" | "offline"; loading adds role="status" aria-live="polite" aria-busy.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Empty State', parts: [
      { name: 'Icon', note: '32px, in three rings. Set by kind.' },
      { name: 'Title', note: '18px semibold.' },
      { name: 'Description', note: '14px.' },
      { name: 'Link', note: 'Optional next step.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Size', 'Padding', 'Gap'], rows: [['md', '24 × 40px', '16px'], ['sm', '24 × 32px', '12px']] },
      { title: 'Kinds', columns: ['Kind', 'Icon', 'Colour'], rows: [['empty', 'Tray', 'Grey'], ['loading', 'CircleNotch, spins', 'Grey'], ['error', 'WarningCircle', 'Red'], ['offline', 'WifiSlash', 'Amber']] },
    ],
  },
}
