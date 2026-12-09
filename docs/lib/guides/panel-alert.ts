import type { ComponentDocs } from '../component-guides'

// 102 Panel Alerts across 6 portals (Dec 2026). type: warning 66, info 18, success 9, danger 3,
// cancelled 1. Hard-coded hex colours; no role, so it isn't announced when it appears.
export const panelAlert: ComponentDocs = {
  guide: {
    useFor: ['A note at the top of a detail panel: a risk, a block, a done state.'],
    avoid: [
      { when: 'News after an action', use: 'Toast', slug: 'toast', source: 'proposed' },
      { when: 'Nothing to show', use: 'Empty State', slug: 'empty-state', source: 'proposed' },
    ],
    options: [{ title: 'Type', rows: [
      { value: 'warning', when: 'A risk to look at. Most used.', source: 'code' },
      { value: 'danger', when: 'Blocked; something must change.', source: 'code' },
      { value: 'info', when: 'Neutral context.', source: 'code' },
      { value: 'success', when: 'Done.', source: 'code' },
      { value: 'cancelled', when: 'Cancelled record. Its own layout.', source: 'code' },
    ] }],
    rules: [
      { text: 'Title says the state: “Short 120 units”.', source: 'proposed' },
      { text: 'Description says what to do or why. One or two lines.', source: 'proposed' },
      { text: 'One alert per panel. Pick the most serious.', source: 'proposed', decide: true },
    ],
    doDont: [{ do: 'One alert, says what to do.', dont: 'Three stacked alerts.' }],
    debt: ['Colours are hex, not tokens. No dark mode.', 'Not announced when it appears.'],
    related: ['toast', 'empty-state', 'detail-panel'],
  },
  a11y: {
    builtIn: ['Dark grey text on a pale tint, 7 : 1 or more.', 'Each type has its own icon.'],
    yourJob: ['Say the state in words; the colour is extra.', 'If it appears after an action, announce it.'],
    specs: [
      { item: 'Title', spec: '14px semibold. 12 : 1' },
      { item: 'Description', spec: '13px. About 7 : 1' },
      { item: 'Corners', spec: '12px' },
      { item: 'Padding', spec: '16 × 12px' },
    ],
    keyboard: [{ key: '—', does: 'Not focusable.' }],
    screenReader: [
      { when: 'On load', reads: 'Read in order with the panel', ok: true },
      { when: 'Appears later', reads: 'Not read until reached', ok: false },
    ],
    doDont: [{ do: 'Words say the state.', dont: 'Colour says it.' }],
    gaps: ['No dark mode.', 'Not announced when it appears.'],
    check: ['Greyscale: the title still says the state.', 'Screen reader on: it reads with the panel.'],
    forClaude: ['`<PanelAlert type="warning" title="Short 120 units" description="Move 120 from York or push the date." />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Panel Alert', parts: [
      { name: 'Icon', note: 'By type.' },
      { name: 'Title', note: '14px semibold.' },
      { name: 'Description', note: '13px grey.' },
    ] }],
    specs: [{ title: 'Colours', columns: ['Type', 'Fill', 'Icon'], rows: [['warning', '#fffbeb', '#f59e0b'], ['danger', '#fef2f2', '#ef4444'], ['info', '#eff6ff', '#3b82f6'], ['success', '#f0fdf4', '#10b981'], ['cancelled', '#ffeded', '#de1010']] }],
  },
}
