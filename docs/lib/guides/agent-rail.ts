import type { ComponentDocs } from '../component-guides'

// Not used on its own in portals yet (Dec 2026). A 48px strip on the right (--surface-chrome, 1px left
// line): the agent's mark (logo or mascot face), its name written top to bottom (12px medium, hidden
// from screen readers), and a 36px chat button "Open Iris". The whole strip opens the chat by mouse;
// the button is the keyboard way in.
export const agentRail: ComponentDocs = {
  guide: {
    useFor: ['Where the agent’s chat folds to on the right of every page.'],
    avoid: [
      { when: 'The V2 dock chat', use: 'Floating Atlas', slug: 'floating-atlas', source: 'proposed' },
    ],
    rules: [
      { text: 'One rail per page, right edge.', source: 'proposed' },
      { text: 'Use the agent’s logo (`logoSrc`) or mascot face (`mascot`), not both.', source: 'code' },
      { text: 'Pair with `AgentChatPanel` in the same provider.', source: 'proposed' },
    ],
    doDont: [{ do: 'Mark, name, chat button.', dont: 'Extra buttons in the rail.' }],
    replaces: [{ portal: 'Supply chain demo · every page', built: 'Rail in ChatPanel', fix: '`AgentRail`.', source: 'code' }],
    related: ['agent-chat-panel', 'side-nav', 'agent-mascot'],
  },
  a11y: {
    builtIn: ['The chat button is named “Open Iris”.', 'The vertical name is hidden, so it isn’t read twice.'],
    yourJob: ['Move focus into the chat when it opens.'],
    specs: [
      { item: 'Width', spec: '48px' },
      { item: 'Name', spec: '12px medium, #3B0764' },
      { item: 'Button', spec: '36px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches “Open Iris”.' }, { key: 'Enter', does: 'Opens the chat.' }],
    screenReader: [{ when: 'Button', reads: '“Open Iris, button”', ok: true }],
    doDont: [{ do: 'Button named with the agent.', dont: 'An unnamed chat icon.' }],
    check: ['Tab to the rail and press Enter: the chat opens.'],
    forClaude: ['`<AgentRail agentName="Iris" logoSrc="/brand/agents/iris.png" onOpen={openChat} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Rail', parts: [
      { name: 'Mark', note: 'Logo or mascot face.' },
      { name: 'Name', note: 'Written top to bottom.' },
      { name: 'Chat button', note: '“Open Iris”, 36px.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Width', '48px'], ['Fill', '`--surface-chrome`'], ['Line', '1px left'], ['Name', 'Vertical, 12px'], ['Button', '36px, chat icon 20px']] }],
  },
}
