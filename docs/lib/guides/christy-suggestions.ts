import type { ComponentDocs } from '../component-guides'

// ChristySuggestions: 0 portal uses (Dec 2026). Modes: selection (Radio cards + Confirm), static,
// confirmed. Header colours are hex (#3b0764). Options read as radios with label, badge and detail.
export const christySuggestions: ComponentDocs = {
  guide: {
    useFor: ['Christy offering 2–4 ways to fix one problem, with one recommended.', 'Showing what was picked, after.'],
    avoid: [
      { when: 'One recommendation to accept or dismiss', use: 'AI Recommendation Band', slug: 'ai-recommendation-band', source: 'proposed' },
      { when: 'A plain form choice', use: 'Radio', slug: 'radio', source: 'proposed' },
    ],
    options: [{ title: 'Mode', rows: [
      { value: 'selection', when: 'People pick one, then Confirm.', source: 'code' },
      { value: 'static', when: 'Christy explains; nothing to pick.', source: 'code' },
      { value: 'confirmed', when: 'After the pick. Shows what was chosen.', source: 'code' },
    ] }],
    rules: [
      { text: 'Two to four options. Mark one “Recommended”.', source: 'proposed' },
      { text: 'Each option: what happens, then its cost or date.', source: 'proposed' },
      { text: 'Reasoning: two or three short facts, not a paragraph.', source: 'proposed' },
      { text: 'The Confirm button says the action: “Expedite”.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short options, one recommended.', dont: 'Five options, no pick.' }],
    debt: ['The header colours are hex, not tokens.', 'The options have no group name.'],
    related: ['ai-recommendation-band', 'radio', 'agent-explain-popover'],
  },
  a11y: {
    builtIn: ['Options are real radios: arrows move the pick.', 'Each option reads its label, badge and detail.'],
    yourJob: ['Say what the choice is about above the options.', 'Confirm button: name the action.'],
    specs: [
      { item: 'Option', spec: 'Radio card, 12px corners' },
      { item: 'Title', spec: '14px' },
      { item: 'Detail', spec: '13px grey' },
      { item: 'Badge', spec: '11px semibold' },
    ],
    keyboard: [{ key: 'Tab', does: 'Into the options, then Confirm.' }, { key: '↑ ↓', does: 'Moves the pick.' }],
    screenReader: [{ when: 'An option', reads: '“Expedite via Globex Recommended +$120 freight · arrives Fri, radio button, checked”', ok: true }],
    doDont: [{ do: 'Confirm names the action.', dont: '“Confirm choice”.' }],
    gaps: ['No group name on the options.'],
    check: ['Arrow through options and press Confirm with the keyboard.', 'Screen reader on: each option makes sense alone.'],
    forClaude: ['`<ChristySuggestions mode="selection" options={…} selectedIdx={i} onSelect={setI} onConfirm={go} confirmLabel="Expedite" />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Christy Suggestions', parts: [
      { name: 'Header', note: 'Christy mark and name.' },
      { name: 'Option', note: 'Radio card: label, badge, detail.' },
      { name: 'Confirm', note: 'Primary button.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Header text', '14px medium, #3b0764'], ['Reasoning', 'Accent fill, 12px corners'], ['Summary', '13px grey']] }],
  },
}
