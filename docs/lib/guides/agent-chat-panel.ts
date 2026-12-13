import type { ComponentDocs } from '../component-guides'

// V1, the primary AI chat (Dec 2026); 7 hand-built copies across 4 portals. A complementary landmark
// "Iris chat", docked full height on the right, 360px min. Header: history, collapse. Context line,
// suggestion buttons, messages, field "Ask Iris a question" (Enter sends, Shift + Enter new line),
// attach, send. Escape closes when focus is inside. "Thinking" is a status. Replies aren't announced
// (no log / live region). The docked resize edge is mouse-only; floating (roams) edges take ← → (16px).
export const agentChatPanel: ComponentDocs = {
  guide: {
    useFor: ['The agent’s full chat on every page, opened from the Agent Rail.'],
    avoid: [
      { when: 'A quick one-off question', use: 'Agent Ask Bar', slug: 'agent-ask-bar', source: 'proposed' },
      { when: 'Explaining one figure', use: 'Agent Explain Popover', slug: 'agent-explain-popover', source: 'proposed' },
      { when: 'Questions about one record, in the page', use: 'Agent Ask Card', slug: 'agent-ask-card', source: 'proposed' },
    ],
    options: [{ title: 'Layout', rows: [
      { value: 'right (docked)', when: 'The default. V1.', source: 'code' },
      { value: 'float (`roams`)', when: 'V2 dock chat; moves and resizes.', source: 'code' },
    ] }],
    rules: [
      { text: 'Context line says what the agent sees: “13 SKUs need cover.”', source: 'proposed' },
      { text: 'Three or four suggestions, 1–3 words each.', source: 'proposed' },
      { text: 'Pass `isThinking` while waiting.', source: 'code' },
      { text: 'One panel per page, inside `AgentChatProvider`.', source: 'code' },
    ],
    doDont: [{ do: 'Short suggestions.', dont: 'Questions as suggestions.' }],
    debt: ['New replies aren’t announced.', 'The docked resize edge can’t be used by keyboard.'],
    replaces: [
      { portal: 'Allison · every page, /dashboard', built: 'AskMercerPanel', fix: '`AgentChatPanel`.', source: 'code' },
      { portal: 'Baladna AP · every page', built: 'SterlingChat', fix: '`AgentChatPanel`.', source: 'code' },
      { portal: 'Shaw dealer health · every page', built: 'MercerChat', fix: '`AgentChatPanel`.', source: 'code' },
    ],
    related: ['agent-rail', 'floating-atlas', 'agent-ask-bar'],
  },
  a11y: {
    builtIn: ['A named landmark: “Iris chat”.', 'Every button is named.', 'Escape closes it.', '“Thinking” is announced.', 'Send is off until there is text.'],
    yourJob: ['Announce new replies (a polite live region) until it’s built in.', 'Return focus to the rail button on close.'],
    specs: [
      { item: 'Width', spec: '360px min, drag to resize' },
      { item: 'Floating', spec: '360–560 × 600px' },
      { item: 'Send', spec: 'Enter; Shift + Enter new line' },
    ],
    keyboard: [
      { key: 'Tab', does: 'History, collapse, suggestions, field, attach, send.' },
      { key: 'Enter', does: 'Sends.' },
      { key: 'Esc', does: 'Closes the chat.' },
      { key: '← → (floating edge)', does: 'Resizes 16px; Shift 64px.' },
    ],
    screenReader: [
      { when: 'Panel', reads: '“Iris chat, complementary”', ok: true },
      { when: 'Waiting', reads: '“Thinking”', ok: true },
      { when: 'Reply arrives', reads: 'Nothing', ok: false },
    ],
    doDont: [{ do: 'Suggestions as short labels.', dont: 'Long questions.' }],
    gaps: ['Replies not announced.', 'Docked resize is mouse-only.'],
    check: ['Ask a question with a screen reader on: do you hear the reply?', 'Press Escape inside: it closes.'],
    forClaude: ['`<AgentChatProvider><AgentChatPanel agentName="Iris" userName="Britney" suggestions={…} messages={m} isThinking={t} onSend={ask} /></AgentChatProvider>`.', 'Enter sends here; the Ask Bar sends on ⌘/Ctrl + Enter on purpose. Don’t make them match without a decision.'],
  },
  anatomy: {
    diagrams: [{ title: 'Chat panel', parts: [
      { name: 'Header', note: 'Agent, history, collapse.' },
      { name: 'Suggestions', note: 'Starter prompts.' },
      { name: 'Field', note: '“Ask Iris a question”.' },
      { name: 'Send', note: 'Off when empty.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Min width', '360px'], ['Floating size', '360–560 × 600px'], ['Resize edge', 'Left edge, drag']] }],
  },
}
