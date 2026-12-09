import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); portals hand-build one (Ico3d, IconTile; MatchMark was a ✓/✕ mark, not a copy). A duotone
// Phosphor glyph with a 3-colour gloss and a deep outline. Always aria-hidden. ToneIconTile puts it
// on a 32px round --muted tile (16px glyph).
export const toneIcon: ComponentDocs = {
  guide: {
    useFor: ['A colourful mark beside a title: an agent, a category, a summary card.'],
    avoid: [
      { when: 'An icon in a button or row', use: 'a plain Phosphor icon', source: 'proposed' },
      { when: 'Showing status', use: 'Pill', slug: 'pill', source: 'proposed' },
    ],
    options: [
      { title: 'Tone', rows: [
        { value: 'iris', when: 'AI and agent things.', source: 'proposed' },
        { value: 'blue', when: 'Neutral topics.', source: 'proposed' },
        { value: 'green', when: 'Good news, savings.', source: 'proposed' },
        { value: 'amber', when: 'Watch items.', source: 'proposed' },
        { value: 'rose', when: 'Risk.', source: 'proposed' },
      ] },
      { title: 'Form', rows: [
        { value: 'ToneIcon', size: '18px', when: 'Bare, next to text.', source: 'code' },
        { value: 'ToneIconTile', size: '32px', when: 'On a round tile, leading a card.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'One tone icon per card or row.', source: 'proposed' },
      { text: 'Always next to text that names the thing.', source: 'code' },
      { text: 'Don’t use tone to mean status on its own.', source: 'proposed' },
    ],
    doDont: [{ do: 'One icon leading a title.', dont: 'Several icons in a row.' }],
    replaces: [
      { portal: 'Supply chain demo · /planning/budget, /planning/demand', built: 'Ico3d', fix: '`ToneIcon`.', source: 'code' },
    ],
    related: ['spec-card', 'card', 'pill'],
  },
  a11y: {
    builtIn: ['Hidden from screen readers.'],
    yourJob: ['Put the meaning in the text beside it.'],
    specs: [
      { item: 'Glyph', spec: '18px default' },
      { item: 'Tile', spec: '32px round, 16px glyph' },
      { item: 'Outline', spec: 'Deep shade of the tone' },
    ],
    keyboard: [{ key: '—', does: 'Nothing. It’s decoration.' }],
    screenReader: [{ when: 'Icon', reads: 'Nothing. The text beside it is read', ok: true }],
    doDont: [{ do: 'Icon plus a label.', dont: 'Icon alone as the message.' }],
    check: ['Hide the icon: does the row still make sense?'],
    forClaude: ['`<ToneIconTile icon={Sparkle} tone="iris" />` before a title.'],
  },
  anatomy: {
    diagrams: [{ title: 'Tone Icon', parts: [
      { name: 'Glyph', note: 'Duotone, glossed body.' },
      { name: 'Tile', note: 'Optional, 32px round.' },
    ] }],
    specs: [{ title: 'Tones', columns: ['Tone', 'Body', 'Outline'], rows: [['iris', 'pink → violet', '#4C1D95'], ['rose', 'yellow → red', '#881337'], ['blue', 'mint → sky', '#0F5E73'], ['amber', 'yellow → orange', '#7C2D12'], ['green', 'mint → green', '#14532D']] }],
  },
}
