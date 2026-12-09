import type { ComponentDocs } from '../component-guides'

// SwapButton is new: 0 portal uses (Dec 2026). 30px round; arrows turn half a turn (480ms), not under
// reduced motion. Disabled is native `disabled`, so its tooltip can’t be reached by keyboard.
export const swapButton: ComponentDocs = {
  guide: {
    useFor: ['Trading two things’ places: the list and the table, origin and destination.'],
    avoid: [{ when: 'Any other action', use: 'Button', slug: 'button', source: 'proposed' }],
    options: [{ title: 'Placement', rows: [
      { value: 'edge', when: 'Over the right edge of a holding card. Hidden under 1100px.', source: 'code' },
      { value: 'inline', when: 'In the flow, between two fields.', source: 'code' },
    ] }],
    rules: [
      { text: '`label` says what swaps: “Swap the list and the table”.', source: 'code' },
      { text: 'Off? `disabledReason` says why.', source: 'code' },
    ],
    doDont: [{ do: 'Between the two things it swaps.', dont: 'Far from them.' }],
    debt: ['When off, keyboard and screen reader users can’t reach the reason.'],
    related: ['button', 'two-pane-layout', 'tooltip'],
  },
  a11y: {
    builtIn: ['A named button.', 'The turn stops when reduced motion is on.', 'Tooltip shows the label on hover and focus.'],
    yourJob: ['Say the swap in words if the result isn’t obvious.', 'When off, also show the reason as text nearby.'],
    specs: [
      { item: 'Size', spec: '30px round' },
      { item: 'Tap target', spec: '30px' },
      { item: 'Motion', spec: 'Half turn, 480ms. Off with reduced motion' },
      { item: 'Disabled', spec: 'Solid grey' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to it, unless it’s off.' }, { key: 'Enter / Space', does: 'Swaps.' }],
    screenReader: [
      { when: 'On', reads: '“Swap the list and the table, button”', ok: true },
      { when: 'Off', reads: 'Skipped. The reason isn’t heard', ok: false },
    ],
    doDont: [{ do: 'Reason shown as text when off.', dont: 'Reason only in a tooltip.' }],
    gaps: ['The reason it’s off can’t be reached by keyboard.'],
    check: ['Tab to it and press Enter: the two swap.', 'Reduced motion on: no turn.'],
    forClaude: ['`<SwapButton label="Swap the list and the table" canSwap={ok} disabledReason="…" onSwap={swap} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Swap Button', parts: [
      { name: 'Button', note: '30px round, white, 1px border.' },
      { name: 'Arrows', note: 'Turn half a turn on press.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Size', '30px'], ['Turn', '480ms'], ['Edge', 'Hidden under 1100px']] }],
  },
}
