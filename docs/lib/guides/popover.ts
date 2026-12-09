import type { ComponentDocs } from '../component-guides'

// 26 Popovers across 5 portals (Dec 2026). Non-modal dialog, 240px min, 10px corners. Focuses its first
// control, traps Tab, Escape or an outside click closes it.
export const popover: ComponentDocs = {
  guide: {
    useFor: ['A small panel tied to a button: a menu, a quick setting, a short form.'],
    avoid: [
      { when: 'A decision that blocks the page', use: 'Dialog', slug: 'dialog', source: 'proposed' },
      { when: 'A one-line hint', use: 'Tooltip', slug: 'tooltip', source: 'proposed' },
      { when: 'Long details', use: 'Detail Panel', slug: 'detail-panel', source: 'proposed' },
    ],
    rules: [
      { text: 'Open it from a button that says what it holds.', source: 'proposed' },
      { text: 'Give it a `label`.', source: 'code' },
      { text: 'Keep it short. No scrolling inside if you can help it.', source: 'proposed' },
      { text: 'Pin it to a corner (`viewportPosition`) only beside a side rail.', source: 'code' },
    ],
    doDont: [{ do: 'Short, under its button.', dont: 'A long form in a popover.' }],
    replaces: [
      { portal: 'Supply chain demo · every page', built: 'ui/Popover', fix: '`Popover` from the DS.', source: 'code' },
      { portal: 'Supply chain demo · /planning/parts, /logistics', built: 'LinkPopover', fix: '`Popover`.', source: 'code' },
    ],
    related: ['dialog', 'tooltip', 'menu-item'],
  },
  a11y: {
    builtIn: ['Read as a dialog; the button says if it’s open.', 'Focus moves to the first control; Tab stays inside.', 'Escape closes and returns focus.', 'A click outside closes it.'],
    yourJob: ['Pass `label`.', 'Menus inside: use Menu Item rows.'],
    specs: [
      { item: 'Width', spec: '240px or more' },
      { item: 'Corners', spec: '10px' },
      { item: 'Padding', spec: '8px' },
      { item: 'Shadow', spec: '`--shadow-menu`' },
    ],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens it; focus moves in.' },
      { key: 'Tab', does: 'Moves inside it, wrapping.' },
      { key: 'Escape', does: 'Closes it.' },
    ],
    screenReader: [
      { when: 'The button', reads: '“Filters, button, expanded”', ok: true },
      { when: 'The panel', reads: '“Filters, dialog”', ok: true },
    ],
    doDont: [{ do: 'Button names what opens.', dont: 'An unnamed “…” button.' }],
    check: ['Open it with Enter: focus is inside.', 'Escape: it closes, focus returns.'],
    forClaude: ['`<Popover label="Filters" trigger={({ triggerProps }) => <Button {...triggerProps}>Filters</Button>}>…</Popover>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Popover', parts: [
      { name: 'Trigger', note: 'Your button.' },
      { name: 'Panel', note: '240px or more, 10px corners, 8px padding.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Gap', 'Below the trigger'], ['Border', '`--border-default`'], ['Shadow', '`--shadow-menu` or `--shadow-dropdown`'], ['Align', 'start or end']] }],
  },
}
