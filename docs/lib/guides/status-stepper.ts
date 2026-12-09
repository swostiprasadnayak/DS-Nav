import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); 4 portals hand-build one. A card: title + item count, then an
// <ol> named by the title with 44px nodes. Each step reads its status in words (sr-only); active =
// aria-current step. Colours: done #0D9467 (3.9:1), active #2b58a1, error #ef4444 (3.8:1).
export const statusStepper: ComponentDocs = {
  guide: {
    useFor: ['Where one tracked thing is now: a PO, a request, a shipment.'],
    avoid: [
      { when: 'Dated events and issues', use: 'Panel Timeline', slug: 'panel-timeline', source: 'proposed' },
      { when: 'Steps in a form', use: 'Step Dots', slug: 'step-dots', source: 'proposed' },
    ],
    rules: [
      { text: 'Three to six steps.', source: 'proposed' },
      { text: 'Step labels are 1–2 words.', source: 'proposed' },
      { text: 'Only one step is active.', source: 'proposed' },
      { text: 'Use `error` for a step that needs action, with a date or note.', source: 'code' },
    ],
    doDont: [{ do: 'Few short steps.', dont: 'Many long steps.' }],
    replaces: [
      { portal: 'Baladna AP · /v2/agent, /v2/rules', built: 'StatusStepper copy', fix: '`StatusStepper`.', source: 'code' },
      { portal: 'Shaw dealer health · /requisitions/new', built: 'StatusStepper copy', fix: '`StatusStepper`.', source: 'code' },
    ],
    related: ['panel-timeline', 'step-dots', 'progress'],
  },
  a11y: {
    builtIn: ['An ordered list named by the title.', 'Each step says its status in words.', 'The active step is marked current.'],
    yourJob: ['Keep the title clear: it names the list.'],
    specs: [
      { item: 'Node', spec: '44px' },
      { item: 'Label', spec: '14px, #1E1E1E' },
      { item: 'Date', spec: '13px, #64748b. 4.8 : 1' },
      { item: 'Done', spec: 'Green #0D9467. 3.9 : 1' },
      { item: 'Corners', spec: '12px' },
    ],
    keyboard: [{ key: '—', does: 'Nothing to focus.' }],
    screenReader: [
      { when: 'Done step', reads: '“Approved, completed, 2 Mar”', ok: true },
      { when: 'Active step', reads: '“Shipped, in progress, current step”', ok: true },
    ],
    doDont: [{ do: 'Status in words for each step.', dont: 'Colour alone.' }],
    check: ['Screen reader on: each step says completed, in progress or not started.'],
    forClaude: ['`<StatusStepper title="PO 4502" totalItems={3} steps={[{ label: "Approved", status: "completed", date: "2 Mar" }, { label: "Shipped", status: "active" }]} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Status Stepper', parts: [
      { name: 'Title', note: '14px medium.' },
      { name: 'Count', note: 'Items tracked.' },
      { name: 'Done', note: 'Green, check.' },
      { name: 'Active', note: 'Blue ring.' },
      { name: 'Label', note: '14px, date below.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Node', '44px'], ['Corners', '12px'], ['Done', '#0D9467'], ['Active', '#2b58a1'], ['Error', '#ef4444']] }],
  },
}
