import type { ComponentDocs } from '../component-guides'

// 244 Tooltips across the 7 portals (Dec 2026); side: default top 201, top 36, bottom 5.
// 300ms delay, max 240px. Its text isn't tied to the button; Escape doesn't hide it (checked in Chrome).
export const tooltip: ComponentDocs = {
  guide: {
    useFor: ['Naming an icon button.', 'A short extra hint people can live without.'],
    avoid: [
      { when: 'Anything people need to finish the task', use: 'text on the page', source: 'proposed' },
      { when: 'Rich content or actions', use: 'Popover', slug: 'popover', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'default', when: 'Almost always.', source: 'code' },
      { value: 'inverse', when: 'A larger bubble with a curved pointer. Used once.', source: 'code' },
    ] }],
    rules: [
      { text: 'A few words. No full sentences.', source: 'proposed' },
      { text: 'Never the only place for key info.', source: 'proposed' },
      { text: 'Icon buttons still need their own `aria-label`.', source: 'proposed' },
      { text: 'Leave `side` at top unless it covers what it explains.', source: 'proposed' },
    ],
    doDont: [{ do: 'A short hint.', dont: 'A paragraph.' }],
    debt: ['The text isn’t read with the button.', 'Escape doesn’t hide it.'],
    replaces: [
      { portal: 'W&B · /floorplan/curtailments, /floorplan/margin', built: 'IrisTooltip', fix: '`Tooltip`.', source: 'code' },
      { portal: 'Allison · /opportunities', built: 'PortalTooltip', fix: '`Tooltip`; it already portals.', source: 'code' },
      { portal: 'Supply chain demo · /baladna/demand', built: 'HeadTip', fix: '`Tooltip` on the header.', source: 'code' },
    ],
    related: ['popover', 'button', 'swap-button'],
  },
  a11y: {
    builtIn: ['Shows on hover and on keyboard focus.', 'Hides on blur and mouse out.'],
    yourJob: ['Give the button its own name; don’t rely on the tooltip.', 'Repeat anything important on the page.'],
    specs: [
      { item: 'Text', spec: '14px, light on near-black. 17 : 1' },
      { item: 'Width', spec: 'Up to 240px' },
      { item: 'Delay', spec: '300ms' },
      { item: 'Gap', spec: '8px from the trigger' },
    ],
    keyboard: [{ key: 'Tab', does: 'Focus shows it.' }, { key: 'Escape', does: 'Today: does nothing. Should hide it.' }],
    screenReader: [
      { when: 'Button with `aria-label`', reads: '“Delete, button”', ok: true },
      { when: 'Tooltip only', reads: '“button”. The tooltip isn’t read', ok: false },
    ],
    doDont: [{ do: 'Button named, tooltip extra.', dont: 'Tooltip is the only name.' }],
    gaps: ['The text isn’t read with the button.', 'Escape doesn’t hide it.'],
    check: ['Tab to the button: the tooltip shows.', 'Screen reader on: the button has a name by itself.'],
    forClaude: ['`<Tooltip content="Delete"><Button size="icon" aria-label="Delete">…</Button></Tooltip>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Tooltip', parts: [
      { name: 'Trigger', note: 'Any focusable element.' },
      { name: 'Bubble', note: 'Near-black, 8px corners, 12 × 6px padding.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Fill', '`--surface-inverse`. Light: #18181b'], ['Max width', '240px'], ['Delay', '300ms (`delay`)'], ['Side', 'top (default), right, bottom, left']] }],
  },
}
