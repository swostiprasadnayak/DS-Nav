import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); 4 portals hand-build one (ConfigRow, ConfigCard). A <section> with a
// header (16px icon, h3 title 14/600, 12px subtitle, optional action), SettingsRows (230px name ·
// description · value, min 52px) and an optional grey footer note. 12px corners, no shadow.
// ValueChip shows a value in read mode (32px). The row name isn't tied to the control.
export const settingsCard: ComponentDocs = {
  guide: {
    useFor: ['A group of settings on a settings or policy page: thresholds, defaults, limits.'],
    avoid: [
      { when: 'A form people fill once', use: 'Form Field', slug: 'form-field', source: 'proposed' },
      { when: 'Facts that can’t change', use: 'Panel Info Grid', slug: 'panel-info-grid', source: 'proposed' },
    ],
    rules: [
      { text: 'One topic per card: “Reorder rules”.', source: 'proposed' },
      { text: 'Row name is 1–3 words; description is one short line.', source: 'proposed' },
      { text: 'Read mode shows values in `ValueChip`; one Edit action in the header.', source: 'proposed' },
      { text: 'Use the footer for one note, like who changed it last.', source: 'code' },
    ],
    doDont: [{ do: 'Short name, one-line description.', dont: 'Long text in the name column.' }],
    debt: ['The row name isn’t tied to its control.'],
    replaces: [
      { portal: 'LPS pricing · /pricing-intelligence, /pricing-intelligence/decisions', built: 'Settings card and row', fix: '`SettingsCard` + `SettingsRow`.', source: 'code' },
      { portal: 'W&B · /policy/system', built: 'ConfigCard', fix: '`SettingsCard`.', source: 'code' },
    ],
    related: ['card', 'form-field', 'number-stepper'],
  },
  a11y: {
    builtIn: ['The title is an h3.', 'Rows read name, description, then value in order.'],
    yourJob: ['Label each control: `aria-label` with the row name.', 'Name the Edit button: “Edit reorder rules”.'],
    specs: [
      { item: 'Title', spec: '14px semibold, h3' },
      { item: 'Subtitle', spec: '12px grey. 7.6 : 1' },
      { item: 'Row', spec: '52px min, 230px name column' },
      { item: 'Value chip', spec: '32px, 13px' },
      { item: 'Corners', spec: '12px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Header action, then each row’s controls.' }],
    screenReader: [
      { when: 'Title', reads: '“Reorder rules, heading level 3”', ok: true },
      { when: 'Control without label', reads: '“14, spin button”. No name', ok: false },
    ],
    doDont: [{ do: 'Edit button says what it edits.', dont: '“Edit” alone on every card.' }],
    gaps: ['Row name not tied to the control.'],
    check: ['Tab to each control: does it say which setting it is?'],
    forClaude: ['`<SettingsCard icon={<Gear />} title="Reorder rules" subtitle="When we buy more"><SettingsRow name="Safety stock" description="Days of cover we keep"><ValueChip>14 days</ValueChip></SettingsRow></SettingsCard>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Settings Card', parts: [
      { name: 'Header', note: 'Icon, title, subtitle.' },
      { name: 'Action', note: 'Optional, right.' },
      { name: 'Row name', note: '14px, 230px column.' },
      { name: 'Description', note: '12px grey.' },
      { name: 'Value', note: 'ValueChip or controls.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Corners', '12px'], ['Row min height', '52px'], ['Name column', '230px'], ['Value chip', '32px tall, 78px min'], ['Footer', '12px note, grey band']] }],
  },
}
