import type { ComponentDocs } from '../component-guides'

// V2 of the AI chat (Dec 2026): the Agent Ask Bar at the bottom, which expands into the chat panel in
// float layout (roams): it moves and resizes. Used once in the supply chain demo. Inherits the ask
// bar's and the panel's a11y. The bar sends on ⌘/Ctrl + Enter (asked for), the panel on Enter.
export const floatingAtlas: ComponentDocs = {
  guide: {
    useFor: ['Pages where the chat should float over the work instead of taking a column.'],
    avoid: [
      { when: 'The default chat', use: 'AI chat · V1 Right side panel', slug: 'agent-chat-panel', source: 'proposed' },
    ],
    rules: [
      { text: 'One per page, inside `AgentChatProvider`.', source: 'code' },
      { text: 'Mark the page area (`data-page-area`) so the bar sits in it.', source: 'code' },
      { text: 'Use V1 unless the team picked V2 for that portal.', source: 'proposed' },
    ],
    doDont: [{ do: 'Bar clear of page actions.', dont: 'Bar over the table footer.' }],
    debt: ['Replies aren’t announced.'],
    replaces: [{ portal: 'Supply chain demo · every page', built: 'Floating chat panel + ask bar', fix: '`FloatingAtlas` + `AgentChatPanel roams`.', source: 'code' }],
    related: ['agent-ask-bar', 'agent-chat-panel', 'agent-mascot'],
  },
  a11y: {
    builtIn: ['The ask bar’s and chat panel’s named controls.', 'Floating edges resize with ← →.'],
    yourJob: ['Check the bar and panel don’t cover focused content.', 'Announce replies until it’s built in.'],
    specs: [
      { item: 'Bar', spec: '470px, bottom of the page area' },
      { item: 'Panel', spec: '360–560 × 600px' },
    ],
    keyboard: [
      { key: '⌘ / Ctrl + Enter', does: 'Sends from the bar.' },
      { key: 'Enter', does: 'Sends from the panel.' },
      { key: 'Esc', does: 'Closes the panel.' },
    ],
    screenReader: [{ when: 'Reply arrives', reads: 'Nothing', ok: false }],
    doDont: [{ do: 'Panel beside the work.', dont: 'Panel over the form being filled.' }],
    gaps: ['Replies not announced.'],
    check: ['Open the panel, Tab through: nothing hidden behind it?'],
    forClaude: ['`<AgentChatProvider><main data-page-area>…</main><AgentChatPanel agentName="Atlas" mascot="atlas" roams … /><FloatingAtlas agentName="Atlas" /></AgentChatProvider>`.'],
  },
  anatomy: {
    diagrams: [],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Ask bar', '470 × 44px'], ['Panel', '360–560 × 600px'], ['Bar spots', 'Left, centre, right']] }],
  },
}
