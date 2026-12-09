import type { ComponentDocs } from '../component-guides'

// 11 Side Navs, one per portal (Dec 2026). 48px icon rail with tooltips; 256px panel slides over.
// Rail icons are named by aria-label; the active item has no aria-current.
export const sideNav: ComponentDocs = {
  guide: {
    useFor: ['The portal’s main pages, always on the left.'],
    avoid: [
      { when: 'Views inside one page', use: 'Tabs', slug: 'tabs', source: 'proposed' },
      { when: 'Where you are, deep down', use: 'Breadcrumbs', slug: 'breadcrumbs', source: 'proposed' },
    ],
    rules: [
      { text: 'Group pages into named sections.', source: 'code' },
      { text: 'Labels: one or two words.', source: 'proposed' },
      { text: 'A badge count must also be in the label.', source: 'code' },
      { text: 'Settings and the user sit at the bottom.', source: 'code' },
    ],
    doDont: [{ do: 'Short labels, grouped.', dont: 'Long labels, one long list.' }],
    debt: ['The active page isn’t marked as current for screen readers.', 'The nav has no name.'],
    replaces: [
      { portal: 'Supply chain demo · every page', built: 'Sidebar', fix: '`SideNav`.', source: 'code' },
      { portal: 'Shaw dealer · every page', built: 'Sidebar', fix: '`SideNav`.', source: 'code' },
      { portal: 'W&B · every page', built: 'Sidebar', fix: '`SideNav`.', source: 'code' },
    ],
    related: ['breadcrumbs', 'tabs', 'agent-rail'],
  },
  a11y: {
    builtIn: ['Rail icons are named and show a tooltip.', 'Links are real links when `href` is set.'],
    yourJob: ['Add `aria-current="page"` to the active item.', 'Name the nav: “Main”.'],
    specs: [
      { item: 'Rail', spec: '48px wide' },
      { item: 'Panel', spec: '256px, slides over' },
      { item: 'Icon', spec: '20px' },
      { item: 'Tooltip', spec: 'Right of the icon, no delay' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves item to item.' }, { key: 'Enter', does: 'Opens the page.' }],
    screenReader: [
      { when: 'Rail item', reads: '“Orders, link”', ok: true },
      { when: 'Active item', reads: '“Orders, link”. Not “current”', ok: false },
    ],
    doDont: [{ do: 'Badge count in the label too.', dont: 'Count only in the badge.' }],
    gaps: ['No “current page”.', 'The nav has no name.'],
    check: ['Tab down the rail: each icon has a tooltip.', 'Screen reader on: the active page says current.'],
    forClaude: ['`<SideNav sections={[{ label: "Plan", items: [{ key, label, icon, href }] }]} activeKey="orders" />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Side Nav', parts: [
      { name: 'Rail', note: '48px, always shown.' },
      { name: 'Item', note: '20px icon, tooltip on hover.' },
      { name: 'Active item', note: 'Filled icon; bold at rest.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Rail', '48px'], ['Panel', '256px, with backdrop'], ['Border', '`--border-default`']] }],
  },
}
