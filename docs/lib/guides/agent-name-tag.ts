import type { ComponentDocs } from '../component-guides'

// New in the DS (Dec 2026). 20px pill (px 8, 12px medium text, 12px star or 14px logo, gap 4) or `plain` (no wash, a
// row). With `agent`: text is the tint's body mixed 55% toward --foreground, wash 12% toward --card (5.7:1 or more for all
// five tints, light and dark). No agent, or Sawyer (no tint): --ai-ink on --ai-surface. Long names truncate.
// The transcript's name line (AgentNameLine) is this tag, plain, with no agent.
export const agentNameTag: ComponentDocs = {
  guide: {
    useFor: ['Name the agent behind a row, an answer or a decision.', 'The name line over an agent’s answer (`plain`).'],
    avoid: [
      { when: 'A status (Late, Done)', use: 'Pill', slug: 'pill', source: 'proposed' },
      { when: 'Just the agent’s face', use: 'Agent Mark', slug: 'agent-mark', source: 'proposed' },
    ],
    options: [
      {
        title: 'Look',
        rows: [
          { value: 'appearance="pill"', when: 'Default. In tables and rows.', source: 'code' },
          { value: 'appearance="plain"', when: 'Over an answer, no wash.', source: 'code' },
          { value: 'mark="star"', when: 'Default. The AI star.', source: 'code' },
          { value: 'mark="logo"', when: 'The agent’s logo instead.', source: 'code' },
          { value: 'mark="none"', when: 'Name only.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Pass `agent` for its colour. Name only uses the AI ink.', source: 'code' },
      { text: 'The agent’s colour is for the agent, never for a status.', source: 'team' },
      { text: 'The name only. No role or extra words.', source: 'proposed' },
    ],
    doDont: [{ do: 'The agent’s name in its colour.', dont: 'A status in an agent colour.' }],
    debt: ['Sawyer has no colour in the DS, so his tag uses the AI ink.'],
    replaces: [
      { portal: 'Total Energies · case pages', built: 'AgentTag', fix: '`AgentNameTag` (`mark="none"` to match).', source: 'proposed' },
      { portal: 'Supply chain demo · queues', built: 'agentTint() on chips and bars', fix: '`AgentNameTag` with `agent`.', source: 'proposed' },
    ],
    related: ['agent-mark', 'pill', 'agent-ask-card'],
  },
  a11y: {
    builtIn: ['Read as plain text: the name.', 'The star and logo are hidden from screen readers.', 'Text is 5 : 1 or more on its wash, light and dark.'],
    yourJob: ['Keep a long name readable: give it room, or show the full name nearby.'],
    specs: [
      { item: 'Height', spec: '20px (pill)' },
      { item: 'Text', spec: '12px, medium' },
      { item: 'Contrast', spec: '5 : 1 or more, every agent, both themes' },
      { item: 'Long names', spec: 'Cut off with …' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips it. It isn’t a control.' }],
    screenReader: [
      { when: 'Tag', reads: '“Mercer”', ok: true },
      { when: 'Name cut off', reads: 'The full name', ok: true },
    ],
    doDont: [{ do: 'Name in words.', dont: 'Colour alone to say which agent.' }],
    check: ['Switch to dark: each agent’s name still reads.', 'Screen reader: the name is read once, with no “image”.'],
    forClaude: ['`<AgentNameTag agent="mercer" />`; name only: `<AgentNameTag name="Agent" />`; over an answer: `appearance="plain"`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Name Tag', parts: [
      { name: 'Mark', note: 'AI star, or the agent’s logo.' },
      { name: 'Name', note: 'In the agent’s colour.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Height', '20px (pill)'], ['Padding', '8px left and right (pill)'], ['Gap', '4px'], ['Star', '12px'], ['Logo', '14px'], ['Text', '12px / 18px, medium'], ['Corners', 'Full round']] }],
  },
}
