import type { ComponentDocs } from '../component-guides'

// 27 Progress bars across 5 portals (Dec 2026). size: sm 14, md (default) 8, lg 1. role="progressbar"
// with no name prop: every bar is read as just “progress bar”.
export const progress: ComponentDocs = {
  guide: {
    useFor: ['How far a task has got: an import, a run.', 'How much of a limit is used: 82% of budget.'],
    avoid: [
      { when: 'Waiting for content to load', use: 'Skeleton', slug: 'skeleton', source: 'proposed' },
      { when: 'Steps with names', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
    ],
    options: [
      { title: 'Size', rows: [
        { value: 'sm', size: '4px', when: 'In tables and cards. Most used.', source: 'code' },
        { value: 'md', size: '6px', when: 'The default.', source: 'code' },
        { value: 'lg', size: '10px', when: 'A page-level task. Rare.', source: 'code' },
      ] },
      { title: 'Variant', rows: [
        { value: 'default', when: 'Plain progress.', source: 'code' },
        { value: 'error / warning / success', when: 'Only when the colour means something: over budget.', source: 'proposed' },
        { value: 'neutral', when: 'Not important.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Show the number too: “82%” or “41 of 50”.', source: 'proposed' },
      { text: 'Use `indeterminate` only when you can’t know the end.', source: 'code' },
      { text: 'Name it with text beside it: what is progressing.', source: 'proposed' },
    ],
    doDont: [{ do: 'Named, with the number.', dont: 'A bare bar.' }],
    debt: ['No way to name it: every bar reads “progress bar”.'],
    related: ['status-stepper', 'skeleton', 'step-dots'],
  },
  a11y: {
    builtIn: ['Read as a progress bar with its value.', 'Indeterminate bars have no value.'],
    yourJob: ['Put the name and number in text next to it.', 'Pass `aria-label` on the wrapper until it has a name prop.'],
    specs: [
      { item: 'Height', spec: '4, 6 or 10px' },
      { item: 'Track', spec: 'Pale grey' },
      { item: 'Label', spec: '12px mono, with `showLabel`' },
      { item: 'Motion', spec: 'Fill eases over 500ms' },
    ],
    keyboard: [{ key: '—', does: 'Not focusable.' }],
    screenReader: [
      { when: 'With text beside it', reads: '“Budget used 82%” then “progress bar 82”', ok: true },
      { when: 'Bare', reads: '“progress bar, 82”. Of what?', ok: false },
    ],
    doDont: [{ do: 'Text says what and how much.', dont: 'Colour only.' }],
    gaps: ['No name prop.', 'The fill animation ignores reduced motion.'],
    check: ['Screen reader on: you hear what it measures.', 'Greyscale: the number still tells the story.'],
    forClaude: ['`<span>Budget used</span><Progress value={82} size="sm" showLabel />`.', 'Over limit: `variant="error"` plus words.'],
  },
  anatomy: {
    diagrams: [{ title: 'Progress', parts: [
      { name: 'Track', note: 'Full width, round.' },
      { name: 'Fill', note: 'Gradient, by variant.' },
      { name: 'Value', note: 'Optional, `showLabel`. 12px mono.' },
    ] }],
    specs: [{ title: 'Sizes', columns: ['Size', 'Height'], rows: [['sm', '4px'], ['md', '6px'], ['lg', '10px']] }],
  },
}
