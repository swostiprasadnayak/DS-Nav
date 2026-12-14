import type { ComponentDocs } from '../component-guides'

// StepDots: 0 portal uses (Dec 2026). Reached = filled green (--icon-success, #008234), ahead = outline.
// currentTone="danger" turns the dot at `reached` red (--destructive, #dc2626, 4.8 : 1 on white). With
// `label` it reads as one image; without, it's hidden and your caption carries the meaning.
export const stepDots: ComponentDocs = {
  guide: {
    useFor: ['How far an order or load has got, in a table row or card: 3 of 5.'],
    avoid: [
      { when: 'Steps people need to read by name', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
      { when: 'A percentage', use: 'Progress', slug: 'progress', source: 'proposed' },
      { when: 'A small bar of named steps', use: 'AgentStepper', source: 'proposed' },
    ],
    options: [{ title: 'Current step', rows: [
      { value: 'success', when: 'Default. On track: green like the steps before it.', source: 'code' },
      { value: 'danger', when: 'The user must act on this step: red.', source: 'code' },
    ] }],
    rules: [
      { text: 'Pair it with a caption: “Shipped · 3 of 5”.', source: 'code' },
      { text: 'No caption? Pass `label`.', source: 'code' },
      { text: 'Up to about 7 steps.', source: 'proposed' },
      { text: 'Green done, red where the user must act, grey to come. Never purple.', source: 'team' },
      { text: 'Red current dot? Say “needs action” in the caption or `label` too.', source: 'code' },
    ],
    doDont: [
      { do: 'Dots with a caption.', dont: 'Dots alone.' },
      { do: 'Red current dot and “needs action” in words.', dont: 'Red with no words.' },
    ],
    replaces: [
      { portal: 'Shaw dealer · /service/orders', built: 'StageDots', fix: '`StepDots` with the stage as caption.', source: 'code' },
      { portal: 'Supply chain demo · /logistics, /logistics/loads', built: 'ProgressDots', fix: '`StepDots`.', source: 'code' },
    ],
    related: ['status-stepper', 'progress', 'pill'],
  },
  a11y: {
    builtIn: ['Shape, not just colour: filled vs outline.', 'With `label`, read as one image.'],
    yourJob: ['Give a caption or a `label`.', 'Red current dot? Put “needs action” in it.'],
    specs: [
      { item: 'Reached', spec: 'Filled green. 5 : 1' },
      { item: 'Current, needs action', spec: 'Filled red. 4.8 : 1' },
      { item: 'Ahead', spec: 'Grey outline' },
      { item: 'Dot', spec: '8px (`size`)' },
    ],
    keyboard: [{ key: '—', does: 'Not focusable.' }],
    screenReader: [
      { when: 'With `label`', reads: '“Shipped, step 3 of 5, image”', ok: true },
      { when: 'Red, with “needs action” in the label', reads: '“Shipped, step 3 of 5, needs action, image”', ok: true },
      { when: 'Red, label without it', reads: '“Shipped, step 3 of 5, image”. The red is lost.', ok: false },
      { when: 'No label, no caption', reads: 'Nothing', ok: false },
    ],
    doDont: [{ do: 'Caption says the step.', dont: 'Colour alone.' }],
    check: [
      'Screen reader on: you hear the step.',
      'Greyscale: reached and ahead still differ.',
      'Greyscale with a red dot: the words still say “needs action”.',
    ],
    forClaude: [
      '`<StepDots count={5} reached={2} label="Shipped, step 3 of 5" />`.',
      '`currentTone="danger"` turns the dot at `reached` red (`--step-dots-danger-color`, default `--destructive`); add “needs action” to `label` or the caption.',
      'Named steps in a small bar: `AgentStepper`, not StepDots.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Step Dots', parts: [
      { name: 'Reached', note: 'Filled green.' },
      { name: 'Current', note: 'The dot at `reached`. Green, or red with `currentTone="danger"`.' },
      { name: 'Ahead', note: 'Grey outline.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Part', 'Value'], rows: [['Dot', '8px (`size`)'], ['Gap', '3px'], ['Ahead outline', '1.5px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [
        ['Reached', '`--step-dots-reached-color`. `--icon-success`, #008234'],
        ['Current, danger', '`--step-dots-danger-color`. `--destructive`, #dc2626'],
        ['Ahead', '`--step-dots-ahead-color`'],
      ] },
    ],
  },
}
