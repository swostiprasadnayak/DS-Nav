import type { ComponentDocs } from '../component-guides'

// 128 Skeletons in 2 portals (Dec 2026). variant: text 73, rounded 40, circular 7, rectangular 1.
// Blocks are aria-hidden; SkeletonGroup announces “Loading” once. Pulse stops under reduced motion.
export const skeleton: ComponentDocs = {
  guide: {
    useFor: ['The shape of content while it loads: a table, a card, a KPI row.'],
    avoid: [
      { when: 'A task with a known length', use: 'Progress', slug: 'progress', source: 'proposed' },
      { when: 'No data at all', use: 'Empty State', slug: 'empty-state', source: 'proposed' },
    ],
    options: [{ title: 'Variant', rows: [
      { value: 'text', size: '16px', when: 'Lines of text. Most used.', source: 'code' },
      { value: 'rounded', size: '120px', when: 'Cards and charts.', source: 'code' },
      { value: 'circular', size: '40px', when: 'Avatars and icons.', source: 'code' },
      { value: 'rectangular', size: '120px', when: 'Images. Rare.', source: 'code' },
    ] }],
    rules: [
      { text: 'Match the real layout, so nothing jumps when data lands.', source: 'proposed' },
      { text: 'Wrap the loading area in `SkeletonGroup`.', source: 'code' },
      { text: 'Don’t show it for under half a second.', source: 'proposed', decide: true },
    ],
    doDont: [{ do: 'Shaped like what loads.', dont: 'One big grey box.' }],
    replaces: [
      { portal: 'LPS · /pricing-intelligence, /pricing-intelligence/accounts', built: 'WindowSkeleton', fix: '`SkeletonGroup` with `Skeleton` blocks.', source: 'code' },
      { portal: 'Supply chain demo · /planning/dome-demand, /planning/supply-gaps', built: 'WindowSkeleton', fix: '`SkeletonGroup` with `Skeleton` blocks.', source: 'code' },
      { portal: 'W&B · page loading', built: 'KpiCardSkeleton', fix: '`Skeleton variant="rounded"` in a `SkeletonGroup`.', source: 'code' },
    ],
    related: ['progress', 'empty-state', 'data-table'],
  },
  a11y: {
    builtIn: ['Blocks are hidden from screen readers.', '`SkeletonGroup` says “Loading” once, politely.', 'The pulse stops when reduced motion is on.'],
    yourJob: ['Wrap blocks in `SkeletonGroup`, with a label if “Loading” isn’t clear.', 'Move focus sensibly when the real content arrives.'],
    specs: [
      { item: 'Fill', spec: 'Pale grey. Decorative' },
      { item: 'Text line', spec: '16px tall, last line 80%' },
      { item: 'Motion', spec: 'Pulse. Off with reduced motion' },
    ],
    keyboard: [{ key: '—', does: 'Nothing to reach. Blocks aren’t focusable.' }],
    screenReader: [
      { when: 'In a SkeletonGroup', reads: '“Loading orders”, once', ok: true },
      { when: 'Bare blocks', reads: 'Nothing. People don’t know it’s loading', ok: false },
    ],
    doDont: [{ do: 'Grouped, with a loading label.', dont: 'Bare blocks.' }],
    check: ['Screen reader on: you hear “Loading” once.', 'Reduced motion on: no pulse.'],
    forClaude: ['`<SkeletonGroup label="Loading orders"><Skeleton variant="text" count={3} /></SkeletonGroup>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Skeleton', parts: [
      { name: 'Circular', note: '40px.' },
      { name: 'Text', note: '16px lines, last one 80%.' },
      { name: 'Rounded', note: '120px, 12px corners.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Variant', 'Default size'], rows: [['text', 'Full width × 16px, 8px apart'], ['circular', '40 × 40px'], ['rounded', 'Full width × 120px, 12px corners'], ['rectangular', 'Full width × 120px, square']] }],
  },
}
