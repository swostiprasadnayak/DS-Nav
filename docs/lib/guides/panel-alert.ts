import type { ComponentDocs } from '../component-guides'

// 102 Panel Alerts across 6 portals (Dec 2026). type: warning 66, info 18, success 9, danger 3,
// cancelled 1. No role, so it isn't announced when it appears. Fills and icons are DS tokens now
// (pill washes for info / warning / neutral, color-mix surfaces for success / danger), so it follows
// dark. Opt-in: no description (a one-line bar), an action at the end (Undo, Reopen), neutral type.
// Title near-black, description grey: 6.9–7.3 : 1 on the light fills (computed).
export const panelAlert: ComponentDocs = {
  guide: {
    useFor: [
      'A note at the top of a detail panel: a risk, a block, a done state.',
      'A done bar after an action, with Undo.',
    ],
    avoid: [
      { when: 'News after an action, away from the record', use: 'Toast', slug: 'toast', source: 'proposed' },
      { when: 'Nothing to show', use: 'Empty State', slug: 'empty-state', source: 'proposed' },
    ],
    options: [
      { title: 'Type', rows: [
        { value: 'warning', when: 'A risk to look at. Most used.', source: 'code' },
        { value: 'danger', when: 'Blocked; something must change.', source: 'code' },
        { value: 'info', when: 'Context.', source: 'code' },
        { value: 'success', when: 'Done.', source: 'code' },
        { value: 'neutral', when: 'A calm note. Grey.', source: 'code' },
        { value: 'cancelled', when: 'Cancelled record. Its own layout.', source: 'code' },
      ] },
      { title: 'Parts', rows: [
        { value: 'description', when: 'Optional. Leave out for a one-line bar.', source: 'code' },
        { value: 'action', when: 'One small button at the end: Undo, Reopen.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Title says the state: “Short 120 units”.', source: 'proposed' },
      { text: 'Description says what to do or why. One or two lines.', source: 'proposed' },
      { text: 'One action at most, an outline sm button.', source: 'proposed' },
      { text: 'Use neutral for notes. Keep colour for risk and done.', source: 'proposed' },
      { text: 'One alert per panel. Pick the most serious.', source: 'proposed', decide: true },
    ],
    doDont: [
      { do: 'One alert, says what to do.', dont: 'Three stacked alerts.' },
      { do: 'Done bar with Undo.', dont: 'A done bar with a long text.' },
    ],
    debt: ['Not announced when it appears.'],
    replaces: [
      { portal: 'Allison · /opportunities', built: 'CommittedBand', fix: '`PanelAlert type="success"` with an Undo action.', source: 'code' },
    ],
    related: ['toast', 'empty-state', 'detail-panel'],
  },
  a11y: {
    builtIn: [
      'Dark text on a pale fill: about 7 : 1 or more.',
      'Each type has its own icon.',
      'The action is a normal button in reading order.',
    ],
    yourJob: [
      'Say the state in words; the colour is extra.',
      'If it appears after an action, announce it.',
      'Name the action by what it does: “Undo”, “Reopen”.',
    ],
    specs: [
      { item: 'Title', spec: '14px semibold. 18 : 1' },
      { item: 'Description', spec: '13px grey. 6.9–7.3 : 1' },
      { item: 'Corners', spec: '12px' },
      { item: 'Padding', spec: '16 × 12px' },
      { item: 'Action', spec: 'Outline sm button, 12px after the text' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Reaches the action, if there is one.' },
      { key: 'Enter / Space', does: 'Runs the action.' },
    ],
    screenReader: [
      { when: 'On load', reads: 'Read in order with the panel', ok: true },
      { when: 'Appears later', reads: 'Not read until reached', ok: false },
    ],
    doDont: [{ do: 'Words say the state.', dont: 'Colour says it.' }],
    gaps: ['Not announced when it appears.'],
    check: ['Greyscale: the title still says the state.', 'Tab to the action: it shows focus.', 'Dark mode: text still reads.'],
    forClaude: [
      '`<PanelAlert type="warning" title="Short 120 units" description="Move 120 from York or push the date." />`.',
      '`<PanelAlert type="success" title="Approved" action={<Button variant="outline" size="sm" onClick={undo}>Undo</Button>} />` (description optional).',
      '`<PanelAlert type="neutral" title="Closed" description="No action needed." />`.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Panel Alert', parts: [
      { name: 'Icon', note: 'By type.' },
      { name: 'Title', note: '14px semibold.' },
      { name: 'Description', note: '13px grey. Optional.' },
      { name: 'Action', note: 'Optional, at the end.' },
    ] }],
    specs: [
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '12px'], ['Padding', '16 × 12px (cancelled 16 × 8px)'], ['Icon', '14px duotone'], ['Action gap', '12px']] },
      { title: 'Colours', columns: ['Type', 'Fill', 'Icon'], rows: [['warning', '--pill-warning-bg', '--warning'], ['danger', 'red 10% wash', '--destructive'], ['info', '--pill-info-bg', '--info'], ['success', 'green 12% wash', '--success'], ['neutral', '--pill-neutral-bg', 'grey text colour'], ['cancelled', 'red 10% wash', '--destructive']] },
    ],
  },
}
