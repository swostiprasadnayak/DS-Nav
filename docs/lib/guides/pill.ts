import type { ComponentDocs } from '../component-guides'

// Usage counts: 1,037 Pills across the 7 portals (Dec 2026). size sm 98%; shape and fill never changed.
// Static variants: neutral 377, info 131, warning 60, danger 31, success 0 (432 are set from data).
// Colour meaning is proposed from the Shaw dealer brief §7, as coded in its requisitions StatusPill (one portal).
// Portals still believe the DS has no green: W&B maps paid to grey, Baladna built its own pill.
export const pill: ComponentDocs = {
  guide: {
    useFor: ['A record’s status: Late, In review, Paid.', 'A short tag in a table cell or a panel header.'],
    avoid: [
      { when: 'A filter you can pick or remove', use: 'Chip', slug: 'chip', source: 'code' },
      { when: 'Where it is in a process', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
      { when: 'A role or kind, not a state', use: 'Tone Icon', slug: 'tone-icon', source: 'proposed', decide: true },
    ],
    options: [
      {
        title: 'Variant: what it asks of the reader',
        rows: [
          { value: 'danger', when: 'Waiting on you: late, blocked, rejected.', source: 'proposed', decide: true },
          { value: 'warning', when: 'Waiting on someone else: pending, in review.', source: 'proposed', decide: true },
          { value: 'info', when: 'A decision is ready, or it runs on its own.', source: 'proposed', decide: true },
          { value: 'neutral', when: 'Nothing asked: draft, closed, settled. The default.', source: 'proposed', decide: true },
          { value: 'success', when: 'Done and good: paid, approved.', source: 'proposed', decide: true },
          { value: 'ai', when: 'Something the agent did or said: drafted, cited. Never a status.', source: 'team' },
        ],
      },
      {
        title: 'Size',
        rows: [
          { value: 'sm', size: '20px', when: 'Tables, lists, panels. Almost every use.', source: 'proposed' },
          { value: 'md', size: '23px', when: 'Rare. A page or panel header.', source: 'proposed', decide: true },
          { value: 'lg', size: '28px', when: 'Almost never used. Ask first.', source: 'proposed', decide: true },
        ],
      },
      {
        title: 'Shape and fill',
        rows: [
          { value: 'rounded', when: 'The default. Every portal uses it.', source: 'code' },
          { value: 'full', when: 'A capsule. Not used in portals yet.', source: 'code' },
          { value: 'fill="light"', when: 'On grey rows and dense tables.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Always words. Colour is the second signal, never the only one.', source: 'proposed' },
      { text: 'Pick the colour by what it asks of the reader, not by progress.', source: 'proposed', decide: true },
      { text: '1–2 words, sentence case: “Late”, “In review”.', source: 'proposed' },
      { text: 'Map each status to a variant once, in one place, and reuse it.', source: 'proposed' },
      { text: 'One Pill per cell. More than one? Show the most urgent.', source: 'proposed' },
      { text: 'Icons: Phosphor duotone, only when they add meaning.', source: 'code' },
      { text: 'Pills don’t click. Need a click? Use Chip or Button.', source: 'code' },
    ],
    doDont: [
      { do: 'A word, with colour as backup.', dont: 'A coloured dot alone.' },
      { do: 'One or two words.', dont: 'A sentence.' },
      { do: 'One Pill per cell.', dont: 'A stack of Pills.' },
    ],
    debt: [
      '`success` has no token, so it stays light green in dark mode.',
      '`fill="light"` has no `success` tint.',
    ],
    replaces: [
      {
        portal: 'Baladna AP · /v2/agent, /v2/rules',
        built: 'StatusPill',
        fix: '`Pill`: ok → `success`, bad → `danger`, warn → `warning`, neu → `neutral`, ai → `ai`. Its dot isn’t in the DS.',
        source: 'proposed',
        decide: true,
      },
      { portal: 'Baladna AP · /agent, /home', built: 'StatusPill', fix: 'Same as above.', source: 'proposed' },
      { portal: 'Supply chain demo · /baladna/clash-room, /baladna/flags', built: 'StatusPill', fix: 'Same as above.', source: 'proposed' },
    ],
    related: ['chip', 'status-stepper', 'tone-icon'],
  },

  a11y: {
    builtIn: [
      'Plain text, so screen readers read the words.',
      'All six colours pass contrast, light and dark.',
      'Not focusable. It’s a label, not a control.',
    ],
    yourJob: [
      'Always put words in it. Colour alone says nothing.',
      'In a table, the column header says what it is: “Status”.',
      'Status changes while people watch? Tell screen readers.',
    ],
    specs: [
      { item: 'Text contrast', spec: '6.8 : 1 or more, light and dark' },
      { item: 'Text size', spec: '12px (sm), 13px (md), 14px (lg)' },
      { item: 'Meaning', spec: 'Words first. Colour second' },
      { item: 'Icon', spec: 'Same size as the text. Decoration only' },
      { item: 'Height', spec: '20, 23 or 28px' },
      { item: 'Motion', spec: 'None' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips it. It isn’t a control.' }],
    screenReader: [
      { when: 'Pill with words', reads: '“Late”', ok: true },
      { when: 'In a table with a Status column', reads: '“Status, Late”', ok: true },
      { when: 'Coloured dot, no words', reads: 'Nothing', ok: false },
      { when: 'Icon only', reads: 'Nothing', ok: false },
      { when: 'Status changes live, not announced', reads: 'Nothing', ok: false },
    ],
    doDont: [
      { do: 'Icon and word.', dont: 'Icon alone.' },
      { do: 'Still clear in greyscale.', dont: 'Lost in greyscale.' },
    ],
    gaps: ['The green (success) Pill has no dark-mode colours.'],
    check: [
      'View the screen in greyscale: every status still reads.',
      'Screen reader on: each Pill’s words are read with its row.',
      'Zoom to 200%: no Pill text is cut off.',
    ],
    forClaude: [
      '`<Pill variant="danger">Late</Pill>`; never an empty or icon-only Pill.',
      'Map statuses once: `const STATUS_VARIANT: Record<Status, PillProps["variant"]>`.',
      'Icons: Phosphor `weight="duotone"`, passed as `icon`.',
      'Live updates: `aria-live="polite"` on the cell only when it changes without a user action.',
    ],
  },

  anatomy: {
    diagrams: [
      {
        title: 'Pill',
        parts: [
          { name: 'Container', note: 'Tinted fill. 4px corners at sm.' },
          { name: 'Icon', note: 'Optional. Duotone, same size as the text.' },
          { name: 'Label', note: 'Medium weight. 12px at sm. One line.' },
        ],
      },
      {
        title: 'Variants',
        parts: [
          { name: 'Neutral', note: '`--pill-neutral-bg` / `-fg`. Light: #f4f4f5 / #18181b.' },
          { name: 'Info', note: '`--pill-info-bg` / `-fg`. Light: #eff6ff / #1e40af.' },
          { name: 'Warning', note: '`--pill-warning-bg` / `-fg`. Light: #fffbeb / #92400e.' },
          { name: 'Danger', note: '`--pill-danger-bg` / `-fg`. Light: #fff1f2 / #a7000f.' },
          { name: 'Success', note: 'No token yet. #f0fdf4 / #166534 in both modes.' },
          { name: 'AI', note: '`--pill-ai-bg` / `-fg`. Light: #f3ecfe / #59349c.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Sizes',
        code: true,
        columns: ['Size', 'Height', 'Padding', 'Text', 'Corners'],
        rows: [
          ['sm', '20px', '8 × 2px', '12px', '4px'],
          ['md', '23px', '10 × 3px', '13px', '5px'],
          ['lg', '28px', '12 × 4px', '14px', '6px'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Label weight', 'Medium (500)'],
          ['Icon to label', '4px (sm), 5px (md), 6px (lg)'],
          ['Capsule', 'Fully round ends; 20px tall at sm'],
          ['Light fill', 'A paler tint of the same hue'],
          ['Wrapping', 'Never. One line'],
        ],
      },
    ],
  },
}
