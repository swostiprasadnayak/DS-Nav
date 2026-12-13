import type { ComponentDocs } from '../component-guides'

// Not used on its own in portals yet (Dec 2026). An outline "Explain" button (AI star, aria-expanded,
// haspopup dialog) opens a dark 272px callout: a dialog named "Atlas asks about {subject}", "Looking at
// {subject}" (polite live) for 1.5s, then the answer and "Ask Atlas a follow-up". Close / Escape return
// focus to the button. Focus doesn't move in; the answer isn't announced (the live line is replaced).
export const agentExplainPopover: ComponentDocs = {
  guide: {
    useFor: ['A short AI explanation of one thing on the page: a figure, a row, a chart.'],
    avoid: [
      { when: 'A plain hint with no AI', use: 'Tooltip', slug: 'tooltip', source: 'proposed' },
      { when: 'A back-and-forth', use: 'AI chat · V1 Right side panel', slug: 'agent-chat-panel', source: 'proposed' },
      { when: 'Follow-up questions about one record', use: 'Agent Ask Card', slug: 'agent-ask-card', source: 'proposed' },
    ],
    rules: [
      { text: '`subject` names the thing: “Open purchase orders”.', source: 'code' },
      { text: 'Answer in one or two sentences.', source: 'proposed' },
      { text: 'Put the button next to the thing it explains.', source: 'proposed' },
      { text: 'Keep the label “Explain” unless the page has several.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short answer, one follow-up.', dont: 'A paragraph.' }],
    debt: ['Focus stays on the button when it opens.', 'The answer isn’t announced.'],
    replaces: [{ portal: 'Supply chain demo · every page', built: 'AtlasBubble in FloatingAtlas', fix: '`AgentExplainPopover`.', source: 'code' }],
    related: ['agent-ask-bar', 'popover', 'tooltip'],
  },
  a11y: {
    builtIn: ['The button says if it’s open.', 'The callout is a named dialog.', '“Looking at …” is announced.', 'Escape and Close return focus.'],
    yourJob: ['Keep answers short enough to read in one go.', 'Until fixed, tell people to Tab once to reach the callout.'],
    specs: [
      { item: 'Callout', spec: '272px, dark, 16px corners' },
      { item: 'Answer', spec: '13.5px medium' },
      { item: 'Thinking', spec: '1.5s (`thinkMs`)' },
      { item: 'Follow-up', spec: '36px min' },
    ],
    keyboard: [
      { key: 'Enter', does: 'Opens it.' },
      { key: 'Esc', does: 'Closes it; focus back on the button.' },
    ],
    screenReader: [
      { when: 'Opened', reads: '“Looking at Open purchase orders”', ok: true },
      { when: 'Answer ready', reads: 'Nothing', ok: false },
    ],
    doDont: [{ do: 'One or two sentences.', dont: 'Long text in a small dark box.' }],
    gaps: ['Focus doesn’t move in.', 'Answer not announced.'],
    check: ['Open it with a screen reader: do you hear the answer?'],
    forClaude: ['`<AgentExplainPopover agentName="Atlas" subject="Open purchase orders" answer="3 need a decision." onFollowUp={openChat} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Explain Popover', parts: [
      { name: 'Trigger', note: 'Outline button, AI star.' },
      { name: 'Agent', note: 'Star and name, 12px.' },
      { name: 'Close', note: 'Named “Close”.' },
      { name: 'Answer', note: '13.5px.' },
      { name: 'Follow-up', note: 'Opens the chat.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Width', '272px'], ['Padding', '10 × 12px'], ['Corners', '16px'], ['Fill', '`--surface-inverse`'], ['Gap below button', '8px']] }],
  },
}
