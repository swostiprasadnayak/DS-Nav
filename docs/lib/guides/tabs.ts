import type { ComponentDocs } from '../component-guides'

// 155 Tabs across the 7 portals (Dec 2026); variant: underline 142, underline-pill 5, pills 1.
// size: default md 127, sm 14. Tablist with arrows / Home / End; focus ring 1px.
export const tabs: ComponentDocs = {
  guide: {
    useFor: ['Views of the same thing on one page: Overview, Orders, History.'],
    avoid: [
      { when: 'Switching a chart or a table’s view', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
      { when: 'Going to another page', use: 'Side Nav', slug: 'side-nav', source: 'proposed' },
    ],
    options: [
      { title: 'Look', rows: [
        { value: 'underline', when: 'The default. Most used.', source: 'code' },
        { value: 'underline-pill', when: 'Underline with a pill hover.', source: 'code' },
        { value: 'pills', when: 'Rare.', source: 'code' },
        { value: 'bordered', when: 'Not used.', source: 'code' },
      ] },
      { title: 'Size', rows: [
        { value: 'sm', when: 'Inside cards and panels.', source: 'code' },
        { value: 'md', when: 'The default. Page level.', source: 'code' },
        { value: 'lg', when: 'Not used.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'One or two words per tab.', source: 'proposed' },
      { text: 'Counts go in the tab’s `badge`, not the label.', source: 'code' },
      { text: 'Two to six tabs.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short labels, counts as badges.', dont: 'Long labels with numbers.' }],
    debt: ['The focus ring is 1px. It needs 2px at 3 : 1.'],
    related: ['segmented-control', 'side-nav', 'accordion'],
  },
  a11y: {
    builtIn: ['A real tablist: one tab in the Tab order.', 'Arrows, Home and End move between tabs.', 'Each tab says if it’s selected and which panel it controls.'],
    yourJob: ['Use `badge` for counts, not the label text.'],
    specs: [
      { item: 'Text', spec: '12, 14 or 16px by size' },
      { item: 'Active line', spec: '2px, dark' },
      { item: 'Focus ring', spec: '1px. Needs 2px' },
      { item: 'Motion', spec: 'Line slides 200ms' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the active tab, then into the panel.' },
      { key: '← →', does: 'Moves to and opens the next tab.' },
      { key: 'Home / End', does: 'First or last tab.' },
    ],
    screenReader: [{ when: 'A tab', reads: '“Orders 12, tab, selected, 2 of 3”', ok: true }],
    doDont: [{ do: 'Active tab marked by a line.', dont: 'Colour alone.' }],
    gaps: ['The focus ring is 1px.'],
    check: ['Tab to the tabs, use the arrows: the panel changes.', 'Screen reader on: you hear “selected”.'],
    forClaude: ['`<Tabs tabs={[{ id: "orders", label: "Orders", badge: 12 }]} activeTab={t} onChange={setT} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Tabs', parts: [
      { name: 'Tab', note: 'Grey until active.' },
      { name: 'Count', note: 'Optional badge.' },
      { name: 'Active line', note: '2px, slides.' },
    ] }],
    specs: [{ title: 'Sizes', columns: ['Size', 'Padding', 'Text'], rows: [['sm', '12 × 6px', '12px'], ['md', '16 × 8px', '14px'], ['lg', '24 × 10px', '16px']] }],
  },
}
