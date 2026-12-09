import type { ComponentDocs } from '../component-guides'

// Not used on its own in portals yet (Dec 2026); FloatingAtlas uses it. A region named by the agent:
// mascot seat (images, hidden), field "Ask Atlas" growing to 5 lines, mic toggle "Talk to Atlas"
// (browser speech), Send (off when empty), "Open the chat with Atlas", and a grip that moves the bar
// left / centre / right (← →). Enter adds a line; ⌘/Ctrl + Enter sends (aria-keyshortcuts set; the team
// asked for this on 28 Nov).
// The chat panel sends on Enter, so the two differ. Default width 470px, in flow unless isFixed.
export const agentAskBar: ComponentDocs = {
  guide: {
    useFor: ['A quick question to the agent from any page, without opening the full chat.'],
    avoid: [
      { when: 'A long conversation', use: 'AI chat · V1 Right side panel', slug: 'agent-chat-panel', source: 'proposed' },
      { when: 'Explaining one thing on the page', use: 'Agent Explain Popover', slug: 'agent-explain-popover', source: 'proposed' },
    ],
    rules: [
      { text: 'One bar per page, at the bottom.', source: 'proposed' },
      { text: 'Pass `threadTitle` so the expand button shows a waiting chat.', source: 'code' },
      { text: 'Let people move it (`onPlacementChange`) if it covers content.', source: 'code' },
    ],
    doDont: [{ do: 'One bar, bottom of the page.', dont: 'A bar inside a card.' }],
    replaces: [{ portal: 'Supply chain demo · every page', built: 'Floating ask bar in FloatingAtlas', fix: '`AgentAskBar` (or `FloatingAtlas`).', source: 'code' }],
    related: ['floating-atlas', 'agent-chat-panel', 'agent-mascot'],
  },
  a11y: {
    builtIn: ['A region named by the agent.', 'Every button is named.', 'Mic says on or off.', 'Send is off until there is text.', 'Grip moves with ← →.'],
    yourJob: ['Tell people ⌘/Ctrl + Enter sends.', 'Keep the bar from covering focused content.'],
    specs: [
      { item: 'Bar', spec: '470px wide, 44px tall' },
      { item: 'Field', spec: 'Grows to 5 lines' },
      { item: 'Send', spec: '⌘ / Ctrl + Enter' },
      { item: 'Mic', spec: 'Browser speech; a note if blocked' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Field, mic, send (once typed), open chat, grip.' },
      { key: '⌘ / Ctrl + Enter', does: 'Sends.' },
      { key: 'Enter', does: 'New line.' },
      { key: '← →', does: 'On the grip: moves the bar.' },
    ],
    screenReader: [
      { when: 'Field', reads: '“Ask Atlas, edit text”', ok: true },
      { when: 'Mic', reads: '“Talk to Atlas, toggle button, not pressed”', ok: true },
      { when: 'Grip', reads: '“Move Atlas’s bar to the left, centre or right, button”', ok: true },
      { when: 'Chat waiting', reads: '“Open your chat, button”', ok: true },
    ],
    doDont: [{ do: 'Bar clear of the page’s buttons.', dont: 'Bar over a Save button.' }],
    check: ['Type and press ⌘/Ctrl + Enter: it sends.', 'Tab to the grip, press ←: the bar moves.'],
    forClaude: ['`<AgentAskBar agentName="Atlas" mascot="atlas" onSend={ask} onExpand={openChat} threadTitle={thread?.title} />`.', 'Enter adds a line and ⌘/Ctrl + Enter sends, on purpose (team, 28 Nov). The chat panel sends on Enter. Don’t make them match without a decision.'],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Ask Bar', parts: [
      { name: 'Mascot', note: 'In its seat.' },
      { name: 'Field', note: '“Ask Atlas”. Grows to 5 lines.' },
      { name: 'Send', note: 'Off when empty. Mic sits before it.' },
      { name: 'Open chat', note: 'Dot when a chat waits.' },
      { name: 'Grip', note: 'Moves the bar. ← →.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Width', '470px (`width`)'], ['Height', '44px, grows with text'], ['Spots', 'Left, centre, right'], ['Fixed', '`isFixed` pins it to the page bottom']] }],
  },
}
