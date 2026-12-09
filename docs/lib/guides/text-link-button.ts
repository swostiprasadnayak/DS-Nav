import type { ComponentDocs } from '../component-guides'

// TextLinkButton is new: 0 portal uses (Dec 2026). 14px / 500, --text-link (#005b89, 7.4 : 1 on white),
// truncates by default, underline on hover and on keyboard focus.
export const textLinkButton: ComponentDocs = {
  guide: {
    useFor: ['A name that opens its own detail: a row’s SKU opens the SKU panel.'],
    avoid: [
      { when: 'Going to another page', use: 'a real link (`<a href>`)', source: 'proposed' },
      { when: 'An action that changes data', use: 'Button', slug: 'button', source: 'proposed' },
    ],
    rules: [
      { text: 'The text is the name of what opens. Not “Click here”.', source: 'code' },
      { text: 'Long names cut with “…”. Pass `title` so the whole name shows on hover.', source: 'code' },
      { text: 'Going to a URL? Use a link, so it can open in a new tab.', source: 'proposed' },
    ],
    doDont: [{ do: 'The name opens its detail.', dont: '“View details” next to the name.' }],
    related: ['button', 'data-table', 'detail-panel'],
  },
  a11y: {
    builtIn: ['A real button: Tab, Enter and Space work.', 'Link blue is 7.4 : 1 on white.', 'Focus shows an underline, or the browser outline.'],
    yourJob: ['Cut text? Give the full name with `title` or `aria-label`.', 'Opens a panel? Move focus into it.'],
    specs: [
      { item: 'Text', spec: '14px, weight 500' },
      { item: 'Colour', spec: 'Link blue, 7.4 : 1' },
      { item: 'Focus', spec: 'Underline (default) or outline' },
      { item: 'Tap target', spec: 'Line height only. Keep 24px around it' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to it.' }, { key: 'Enter / Space', does: 'Opens what it names.' }],
    screenReader: [
      { when: 'Full name', reads: '“SKU 4402-A, button”', ok: true },
      { when: 'Cut with “…”', reads: 'The full name is still read', ok: true },
    ],
    doDont: [{ do: 'Underline on focus.', dont: 'Focus you can’t see.' }],
    check: ['Tab to it: it underlines.', 'Enter opens the detail, and focus goes there.'],
    forClaude: ['`<TextLinkButton onClick={open} title={name}>{name}</TextLinkButton>`.', 'For navigation use `<a href>` or Next `Link`, not this.'],
  },
  anatomy: {
    diagrams: [{ title: 'Text Link Button', parts: [
      { name: 'Text', note: '14px, 500, link blue. Underlined on hover and focus.' },
      { name: 'Cut', note: '“…” when it doesn’t fit.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Size', '14px (`size`)'], ['Weight', '500 (`weight`)'], ['Colour', '`--text-link`. Light: #005b89'], ['Focus', '`focusIndicator`: underline or outline']] }],
  },
}
