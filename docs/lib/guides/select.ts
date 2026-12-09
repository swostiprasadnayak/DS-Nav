import type { ComponentDocs } from '../component-guides'

// Usage counts: 510 Selects across the 7 portals (Dec 2026). Trigger size: sm 47%, md 53%, lg 3.
// 96% of triggers are named (aria-label). Placeholders vary: “Select a reason”, “Choose a reason”,
// “Pick a reason”. `multiple` and `searchable` are never set by hand; appearance is always `field`.
// Checked in the browser: Tab with the list open moves focus on but leaves the list open, and
// arrowing through options is not announced (no aria-activedescendant).
export const select: ComponentDocs = {
  guide: {
    useFor: ['One choice from a list of 5 or more.', 'A filter or sort in a panel or toolbar.'],
    avoid: [
      { when: 'Two to four short choices', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed', decide: true },
      { when: 'Filtering a table', use: 'Table Shell filters', slug: 'table-shell', source: 'code' },
      { when: 'One pick over a multi-value filter', use: 'Pick Select', slug: 'pick-select', source: 'code' },
      { when: 'On or off', use: 'Switch', slug: 'switch', source: 'proposed' },
    ],
    options: [
      {
        title: 'Size',
        rows: [
          { value: 'md', size: '32px', when: 'Forms and dialogs. The default.', source: 'proposed' },
          { value: 'sm', size: '28px', when: 'Toolbars and panels, beside sm buttons.', source: 'proposed' },
          { value: 'lg', size: '36px', when: 'Almost never used. Ask first.', source: 'proposed', decide: true },
        ],
      },
      {
        title: 'Trigger look',
        rows: [
          { value: 'field', when: 'Forms and toolbars. Every portal uses this.', source: 'code' },
          { value: 'heading', when: 'The value is the title, e.g. a view switcher.', source: 'code' },
          { value: 'quiet', when: 'A small sort menu above a list.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Name every Select: a label above it, or `aria-label` on the trigger.', source: 'proposed' },
      { text: 'Placeholder: “Choose a …”. One wording everywhere.', source: 'proposed', decide: true },
      { text: 'Options: 1–3 words, sentence case, most used first.', source: 'proposed' },
      { text: 'Table filters go in Table Shell `facets`, not loose Selects.', source: 'code' },
      { text: 'Match sizes in a row: heights equal Input and Button at the same size.', source: 'code' },
      { text: 'Lists over 7 options get search on their own. Don’t add a search box.', source: 'code' },
      { text: 'Set the width on the trigger. It never grows; long values cut with “…”.', source: 'code' },
    ],
    doDont: [
      { do: 'Two views: show both.', dont: 'Two views hidden in a dropdown.' },
      { do: 'A clear placeholder.', dont: 'A placeholder that says nothing.' },
      { do: 'Same height as the button beside it.', dont: 'Mixed heights in one row.' },
    ],
    debt: [
      'Tab with the list open moves focus on but leaves the list open.',
      'Arrowing through options isn’t read out by screen readers.',
      'No jump-to-letter. Typing only works when search is on.',
      'The border is 1.5 : 1 on white. WCAG asks 3 : 1.',
    ],
    replaces: [
      {
        portal: 'Allison procurement · /opportunities',
        built: 'ToolbarFilterSelect',
        fix: 'Table Shell `facets`. It’s a table filter built from a loose `Select multiple`.',
        source: 'code',
      },
      {
        portal: 'W&B services · /buying, /floorplan',
        built: 'Dropdown',
        fix: '`Select` for picking; Table Shell `facets` for filters. Its per-option descriptions aren’t in the DS.',
        source: 'proposed',
        decide: true,
      },
    ],
    related: ['segmented-control', 'pick-select', 'switch'],
  },

  a11y: {
    builtIn: [
      'Opens with Enter, Space or the arrow keys.',
      'Esc closes it and puts focus back on the field.',
      'After a pick, focus returns and the new value is read.',
      'Disabled options are skipped and read as dimmed.',
    ],
    yourJob: [
      'Give it a name. The value alone isn’t a name.',
      'Keep options short, so they read fast.',
      'Need an error? Say it in words under the field.',
    ],
    specs: [
      { item: 'Placeholder and value', spec: '7.6 : 1 and 20 : 1' },
      { item: 'Border', spec: '1.5 : 1 today. Needs 3 : 1' },
      { item: 'Focus', spec: 'Dark border + 3px soft ring' },
      { item: 'Height', spec: '28, 32 or 36px. Same as Input' },
      { item: 'Option row', spec: '32px tall' },
      { item: 'Chevron', spec: '16px, 50% opacity. Decoration only' },
      { item: 'Disabled', spec: 'Grey fill, readable text. No fade' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the field.' },
      { key: 'Enter', does: 'Opens the list. In the list: picks the option.' },
      { key: 'Space', does: 'Same as Enter.' },
      { key: '↓ ↑', does: 'Opens the list, then moves through options.' },
      { key: 'Esc', does: 'Closes the list. Focus goes back to the field.' },
      { key: 'Tab', does: 'With the list open: moves on, but the list stays open.' },
    ],
    screenReader: [
      { when: 'Named field', reads: '“Reason, Choose a reason, combo box”', ok: true },
      { when: 'No name', reads: '“Late, combo box”. Late what?', ok: false },
      { when: 'Arrowing through options', reads: 'Nothing', ok: false },
      { when: 'After a pick', reads: '“Reason, Supplier delay, combo box”', ok: true },
      { when: 'Disabled option', reads: '“dimmed”', ok: true },
    ],
    doDont: [
      { do: 'A label you can see.', dont: 'No name, just a value.' },
      { do: 'Keyboard focus shows the ring.', dont: 'Ring removed.' },
    ],
    gaps: [
      'Arrowing through options isn’t read out.',
      'Tab leaves the list open.',
      'No jump-to-letter.',
      'The border is 1.5 : 1 on white. WCAG asks 3 : 1.',
    ],
    check: [
      'Screen reader on, Tab to it: you hear its name and value.',
      'Open with the keyboard, pick with Enter: the new value is read.',
      'Press Esc: the list closes and focus is back on the field.',
    ],
    forClaude: [
      'Name: `<Select.Trigger aria-label="Reason">`, or `FormField label="Reason" htmlFor={id}` with `id` on the trigger.',
      'Placeholder: `<Select.Value placeholder="Choose a reason" />`.',
      'Width: `className="w-full"` or a fixed width on `Select.Trigger`; it never grows.',
      'Table filters: TableShell `facets`, never a hand-placed `Select` in the toolbar.',
      'Don’t set `searchable`; it turns on by itself over 7 options.',
    ],
  },

  anatomy: {
    diagrams: [
      {
        title: 'Select',
        parts: [
          { name: 'Field', note: '8px corners, 1px border. Same as Input.' },
          { name: 'Value or placeholder', note: '14px. 12px at sm. Cuts with “…”.' },
          { name: 'Chevron', note: '16px, half opacity.' },
        ],
      },
      {
        title: 'Trigger looks',
        parts: [
          { name: 'Field', note: 'The bordered default.' },
          { name: 'Heading', note: '14px semibold, no box. 28px tall.' },
          { name: 'Quiet', note: '12px grey, no box. 26px tall.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Sizes',
        code: true,
        columns: ['Size', 'Height', 'Side padding', 'Text'],
        rows: [
          ['sm', '28px', '10px', '12px'],
          ['md', '32px', '12px', '14px'],
          ['lg', '36px', '12px', '16px on phones, 14px on desktop'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Field corners', '8px'],
          ['Focus', 'Dark border + 3px ring'],
          ['List corners', '6px, medium shadow'],
          ['List height', 'Up to 384px, then scrolls'],
          ['List width', 'At least the field, 128px minimum'],
          ['Option row', '32px: 6px padding, 14px text'],
          ['Check column', '32px on the left'],
          ['Search', 'Shows over 7 options'],
        ],
      },
    ],
  },
}
