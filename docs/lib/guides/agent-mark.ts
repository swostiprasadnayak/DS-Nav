import type { ComponentDocs } from '../component-guides'

// New in the DS (Dec 2026): the chat panel's private AgentMarble, exported. Order it draws in: `logoSrc`, then the
// mascot face (`mascot`), then the agent's logo (`agent`, from `<logoBase>/brand/agents/<key>.png`), then the orb (AI
// star at 37% of the size on the --ai-surface-strong → --ai-surface → --card wash). A logo that fails to load shows the
// orb. Sizes xs 16, sm 20, md 24 (default), lg 32, xl 48, or px. Hidden from screen readers unless `label` is set.
export const agentMark: ComponentDocs = {
  guide: {
    useFor: ['Show which agent did or said something: a header, a row, a card.', 'The agent’s face on its chat, rail or ask card.'],
    avoid: [
      { when: 'A generic “this is AI” sign', use: 'the AI star (`AiStar`)', source: 'proposed' },
      { when: 'The agent’s name in its colour', use: 'Agent Name Tag', slug: 'agent-name-tag', source: 'proposed' },
      { when: 'A big, moving mascot', use: 'Agent Mascot', slug: 'agent-mascot', source: 'proposed' },
    ],
    options: [
      {
        title: 'Size',
        source: 'proposed',
        rows: [
          { value: 'xs', size: '16px', when: 'Inline with 12px text' },
          { value: 'sm', size: '20px', when: 'Card headers, list rows' },
          { value: 'md', size: '24px', when: 'Default' },
          { value: 'lg', size: '32px', when: 'Panel headers' },
          { value: 'xl', size: '48px', when: 'Empty states' },
        ],
      },
      {
        title: 'What it draws',
        rows: [
          { value: 'agent', when: 'That agent’s logo. The app serves the PNGs.', source: 'code' },
          { value: 'mascot', when: 'The mascot’s face, where the agent has one.', source: 'code' },
          { value: 'none', when: 'The AI star in an orb.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Put the agent’s name beside it. The mark alone doesn’t say who.', source: 'proposed' },
      { text: 'One size per list.', source: 'proposed' },
      { text: 'Serve `brand/agents/*.png`, or set `logoBase`. A missing logo shows the orb.', source: 'code' },
    ],
    doDont: [{ do: 'Mark and name together.', dont: 'Marks of mixed sizes in one row.' }],
    debt: ['The orb has no per-agent colour. The portals’ coloured discs and WebGL marble stay in the portals.'],
    replaces: [
      { portal: 'Supply chain demo · headers, queues', built: 'AgentOrb, AgentMarble', fix: '`AgentMark` with `agent`. The live marble stays local.', source: 'proposed' },
      { portal: 'Baladna AP · agent rows', built: 'AgentOrb', fix: '`AgentMark`.', source: 'proposed' },
    ],
    related: ['agent-name-tag', 'agent-mascot', 'agent-ask-card'],
  },
  a11y: {
    builtIn: ['Hidden from screen readers by default, so a name beside it isn’t read twice.', 'Given a label, it is read as a picture with that name.', 'A broken logo shows the orb, never a broken image.'],
    yourJob: ['Show the agent’s name next to it, or give it a label.', 'Don’t make it a button on its own.'],
    specs: [
      { item: 'Sizes', spec: '16, 20, 24, 32, 48px' },
      { item: 'Star in the orb', spec: '37% of the mark' },
      { item: 'Orb in dark', spec: 'Dark AI wash, same star' },
      { item: 'Motion', spec: 'None (a mascot face blinks; reduced motion keeps it still)' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips it. It isn’t a control.' }],
    screenReader: [
      { when: 'Name beside it', reads: 'Just the name', ok: true },
      { when: 'Labelled “Iris”', reads: '“Iris, image”', ok: true },
      { when: 'Alone, no label', reads: 'Nothing', ok: false },
    ],
    doDont: [{ do: 'Name next to the mark.', dont: 'A mark alone with no name.' }],
    check: ['Screen reader on: the agent’s name is read once.', 'Switch to dark: the orb still shows its star.'],
    forClaude: [
      '`<AgentMark agent="iris" size="sm" />` beside the name; `label="Iris"` when alone.',
      'Order: `logoSrc`, then `mascot`, then `agent`’s logo, then the orb. Set `logoBase` when the app serves logos elsewhere.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Agent Mark', parts: [
      { name: 'Logo', note: 'The agent’s own mark, by key.' },
      { name: 'Orb', note: 'AI star on the AI wash, when there is no logo.' },
    ] }],
    specs: [
      { title: 'Sizes', code: true, columns: ['Size', 'Mark', 'Star in orb'], rows: [['xs', '16px', '6px'], ['sm', '20px', '7px'], ['md', '24px', '9px'], ['lg', '32px', '12px'], ['xl', '48px', '18px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Logo', '`<logoBase>/brand/agents/<key>.png`, contained'], ['Orb fill', '`--ai-surface-strong` → `--ai-surface` → `--card`'], ['Orb glow', '2px, `--ai-ink` at 23%'], ['Shape', 'Circle']] },
    ],
  },
}
