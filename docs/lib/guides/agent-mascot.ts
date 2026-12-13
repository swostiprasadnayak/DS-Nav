import type { ComponentDocs } from '../component-guides'

// Ported from the supply chain portal (GlobeMascot). Atlas, Mercer, Iris or Christy, as a face (24px
// default) or in full. alt="" (default) hides it; with alt it's role=img. Interactive: waves on click,
// can be dragged. Motion respects reduced motion.
export const agentMascot: ComponentDocs = {
  guide: {
    useFor: ['Giving the agent a face: in the ask bar, the chat header, an empty state.'],
    avoid: [
      { when: 'A small AI mark in text', use: 'Tone Icon', slug: 'tone-icon', source: 'proposed' },
      { when: 'A small agent mark in a row or header', use: 'Agent Mark', slug: 'agent-mark', source: 'proposed' },
    ],
    options: [
      { title: 'Form', rows: [
        { value: 'face', size: '24px', when: 'Small: headers, rows. The default.', source: 'code' },
        { value: 'full', when: 'Large: ask bar seat, empty states.', source: 'code' },
      ] },
      { title: 'Mascot', rows: [
        { value: 'atlas', when: 'Supply chain.', source: 'proposed' },
        { value: 'mercer', when: 'Procurement (with his hat).', source: 'proposed' },
        { value: 'iris', when: 'Planning.', source: 'proposed' },
        { value: 'christy', when: 'Pricing.', source: 'proposed' },
      ] },
    ],
    rules: [
      { text: 'One mascot per view.', source: 'proposed' },
      { text: 'Match the portal’s agent.', source: 'proposed' },
      { text: 'Use `interactive` only where play is welcome, not in dense screens.', source: 'proposed' },
    ],
    doDont: [{ do: 'One mascot, the portal’s agent.', dont: 'Several mascots together.' }],
    replaces: [{ portal: 'Supply chain demo · every page', built: 'GlobeMascot', fix: '`AgentMascot`.', source: 'code' }],
    related: ['agent-ask-bar', 'empty-state', 'avatar'],
  },
  a11y: {
    builtIn: ['Hidden by default.', 'With `alt` it’s a named image.', 'Motion stops for reduced motion.'],
    yourJob: ['Give `alt` when it carries meaning; leave it empty when text beside names the agent.', 'Give interactive ones an `alt` that says what a click does.'],
    specs: [
      { item: 'Face', spec: '24px default' },
      { item: 'Full', spec: 'Any size, e.g. 128px' },
      { item: 'Motion', spec: 'Off with reduced motion' },
    ],
    keyboard: [{ key: '—', does: 'Nothing unless interactive.' }],
    screenReader: [
      { when: 'alt=""', reads: 'Nothing', ok: true },
      { when: 'alt="Atlas"', reads: '“Atlas, image”', ok: true },
    ],
    doDont: [{ do: 'Name beside a face.', dont: 'A face as the only label.' }],
    check: ['Turn on reduced motion: the mascot stays still.'],
    forClaude: ['`<AgentMascot mascot="atlas" size={48} />` next to the agent’s name.'],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Mascot', parts: [
      { name: 'Face', note: '24px default.' },
      { name: 'Full', note: 'The whole plush.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Assets', '`/mascot` (`assetBase`)'], ['Default size', '24px'], ['Variants', 'face, full']] }],
  },
}
