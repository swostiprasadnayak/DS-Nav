import type { ComponentDocs } from '../component-guides'

// RadioCardGroup is new (Dec 2026): the DS's unexported RadioCard, made a group. A radiogroup of
// button role="radio" with a roving tabIndex; arrows move and pick, wrap, skip disabled. Card 12px
// corners, 12 × 8px padding, 8px apart; 16px circle (1.5px ring, 4.8 : 1). Overlaps `Radio card`.
export const radioCardGroup: ComponentDocs = {
  guide: {
    useFor: [
      'Pick one of 2–5 options that each need a line on what they do or cost.',
      'Options people compare before they commit: how to ship, how to cover a gap.',
    ],
    avoid: [
      { when: 'Options that are a word or two', use: 'Radio', slug: 'radio', source: 'proposed' },
      { when: 'More than 5 options', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'Any number of options', use: 'Checkbox', slug: 'checkbox', source: 'proposed' },
      { when: 'Switching a view, not picking a value', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
    ],
    options: [
      { title: 'Tone', rows: [
        { value: 'neutral', when: 'Default. Any choice the user makes.', source: 'code' },
        { value: 'ai', when: 'Options an agent put forward.', source: 'code' },
      ] },
      { title: 'Columns', rows: [
        { value: '1', when: 'Default. Stacked.', source: 'code' },
        { value: '2 or 3', when: 'Short details to compare side by side.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Lead the label with the move. Put what it costs in the detail.', source: 'proposed' },
      { text: 'Purple (`tone="ai"`) only for options from an agent.', source: 'team' },
      { text: 'Mark the agent’s pick with its star in `badge`.', source: 'proposed' },
      { text: 'No safe default? Leave nothing picked.', source: 'proposed' },
      { text: 'One column on phones.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Each card says what it does.', dont: 'Bare words in big cards.' },
      { do: 'Neutral cards for the user’s own choice.', dont: 'Purple cards for a plain choice.' },
    ],
    debt: ['Columns don’t stack on phones by themselves.', 'Two ways to draw a card radio: this and `Radio card`.'],
    replaces: [
      { portal: 'Supply chain demo · agent summaries', built: 'ChoiceSection cards', fix: '`RadioCardGroup` for the cards.', source: 'code' },
      { portal: 'Supply chain demo · plant kit', built: 'OptionCards', fix: '`RadioCardGroup tone="ai"`.', source: 'code' },
    ],
    related: ['radio', 'select', 'segmented-control'],
  },
  a11y: {
    builtIn: [
      'A radio group, named by its label.',
      'One Tab stop: the picked card, or the first.',
      'Arrow keys move and pick. They wrap and skip disabled cards.',
      'The error is read with the group.',
    ],
    yourJob: [
      'Give it a label that asks the question.',
      'Hiding the label? A heading next to it must ask the question.',
      'Give the agent’s star a name, so the pick is heard.',
    ],
    specs: [
      { item: 'Card', spec: 'The whole card picks. 38px or taller' },
      { item: 'Circle', spec: '16px. Ring 4.8 : 1' },
      { item: 'Picked', spec: 'Dark edge and grey fill; AI: ink edge, lavender fill' },
      { item: 'Focus', spec: '2px outline in the text colour, 2px out' },
      { item: 'Detail', spec: '12px. 7.6 : 1 on white, 6.6 : 1 on a picked card' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the picked card, or the first.' },
      { key: '↓ → / ↑ ←', does: 'Moves to and picks the next or previous card.' },
      { key: 'Home / End', does: 'Picks the first or last card.' },
      { key: 'Space / Enter', does: 'Picks the focused card.' },
    ],
    screenReader: [
      { when: 'Named group', reads: '“How to ship, radio group. Ship by sea, arrives in 3 weeks …, radio button, checked, 2 of 3”', ok: true },
      { when: 'Star with no title', reads: 'The agent’s pick isn’t heard.', ok: false },
    ],
    doDont: [{ do: 'A label that asks the question.', dont: 'Cards with no question.' }],
    gaps: ['Columns don’t stack on phones by themselves.'],
    check: [
      'Tab in, then use the arrows: the pick moves and wraps.',
      'Screen reader on: you hear the group’s name and “2 of 3”.',
      'Tab: the outline is easy to see.',
    ],
    forClaude: [
      '`<RadioCardGroup label="How to ship" options={[{ value, label, detail?, badge?, disabled? }]} value={v} onChange={setV} />`. Controlled; `value` null = none picked.',
      'Renders role="radiogroup" with aria-labelledby on its label; each card is a `<button role="radio" aria-checked>` with a roving tabIndex. `error` (string) is linked by aria-describedby and sets aria-invalid.',
      '`tone="ai"` only for options from an agent; mark its pick with `<AiStar title="…" />` in `badge`.',
      '`columns` 1–3 (default 1). An empty `options` renders nothing. `isLabelHidden` keeps the label for screen readers only.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Radio Card Group', parts: [
      { name: 'Label', note: 'The question. 12px grey, 4px above.' },
      { name: 'Card', note: '12px corners, 1px edge.' },
      { name: 'Circle', note: '16px. A 6px hole when picked.' },
      { name: 'Option', note: '14px medium. A badge can sit beside it.' },
      { name: 'Detail', note: '12px grey, 4px under.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Part', 'Value'], rows: [
        ['Card padding', '12 × 8px'],
        ['Between cards', '8px'],
        ['Circle', '16px; hole 6px; ring 1.5px'],
        ['Circle to text', '8px'],
        ['Columns', '1 to 3'],
      ] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [
        ['Card edge', '`--border`; picked `--primary`'],
        ['Picked fill', '`--accent`'],
        ['AI picked', '`--ai-ink` edge, `--ai-surface` fill'],
        ['Error', '`--destructive` edge, 12px message under'],
        ['Disabled', '60% opacity'],
      ] },
    ],
  },
}
