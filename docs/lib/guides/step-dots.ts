import type { ComponentDocs } from '../component-guides'

// StepDots: 0 portal uses (Dec 2026). Reached = filled green (#008234), ahead = outline. With `label`
// it reads as one image; without, it's hidden and your caption carries the meaning.
export const stepDots: ComponentDocs = {
  guide: {
    useFor: ['How far an order or load has got, in a table row or card: 3 of 5.'],
    avoid: [
      { when: 'Steps people need to read by name', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
      { when: 'A percentage', use: 'Progress', slug: 'progress', source: 'proposed' },
    ],
    rules: [
      { text: 'Pair it with a caption: “Shipped · 3 of 5”.', source: 'code' },
      { text: 'No caption? Pass `label`.', source: 'code' },
      { text: 'Up to about 7 steps.', source: 'proposed' },
    ],
    doDont: [{ do: 'Dots with a caption.', dont: 'Dots alone.' }],
    replaces: [
      { portal: 'Shaw dealer · /service/orders', built: 'StageDots', fix: '`StepDots` with the stage as caption.', source: 'code' },
      { portal: 'Supply chain demo · /logistics, /logistics/loads', built: 'ProgressDots', fix: '`StepDots`.', source: 'code' },
    ],
    related: ['status-stepper', 'progress', 'pill'],
  },
  a11y: {
    builtIn: ['Shape, not just colour: filled vs outline.', 'With `label`, read as one image.'],
    yourJob: ['Give a caption or a `label`.'],
    specs: [
      { item: 'Reached', spec: 'Filled green. 5 : 1' },
      { item: 'Ahead', spec: 'Grey outline' },
      { item: 'Dot', spec: '8px (`size`)' },
    ],
    keyboard: [{ key: '—', does: 'Not focusable.' }],
    screenReader: [
      { when: 'With `label`', reads: '“Shipped, step 3 of 5, image”', ok: true },
      { when: 'No label, no caption', reads: 'Nothing', ok: false },
    ],
    doDont: [{ do: 'Caption says the step.', dont: 'Colour alone.' }],
    check: ['Screen reader on: you hear the step.', 'Greyscale: reached and ahead still differ.'],
    forClaude: ['`<StepDots count={5} reached={2} label="Shipped, step 3 of 5" />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Step Dots', parts: [
      { name: 'Reached', note: 'Filled green.' },
      { name: 'Ahead', note: 'Grey outline.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Reached', '`--step-dots-reached-color`. #008234'], ['Ahead', '`--step-dots-ahead-color`'], ['Size', '8px (`size`)']] }],
  },
}
