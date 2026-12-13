import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); hand-built copies in the supply chain demo (AgentSummary, AgentBand). Lavender
// panel (--ai-surface, 12px corners): heading (span, 14px) with the agent's mark and an optional "Why? · N reasons"
// toggle, summary paragraph 14px, the reasons (12px list, hidden until the toggle opens it), facts, then a gradient
// footer (--ai-surface to --ai-surface-strong): caption 12px --ai-ink (7.6:1) "Recommended action · Confidence 82%",
// the action line, Override (outline) and confirm (christy) buttons. Opening Override replaces the footer. tone="hold"
// makes the footer the danger pill pair (7.2:1), tone="quiet" the muted pair. isDecided + onUndo: an outline Undo in
// the confirm's place. "value → next" facts are KpiBreakdownCard compact with valueNext.
export const aiRecommendationBand: ComponentDocs = {
  guide: {
    useFor: ['An agent’s finding and the one move it suggests, at the top of a page or panel.'],
    avoid: [
      { when: 'Several options to pick from', use: 'Christy Suggestions', slug: 'christy-suggestions', source: 'proposed' },
      { when: 'A plain warning', use: 'Panel Alert', slug: 'panel-alert', source: 'proposed' },
    ],
    options: [
      {
        title: 'Tone: whose turn it is',
        rows: [
          { value: 'ask', when: 'The default. The reader is asked to act.', source: 'code' },
          { value: 'hold', when: 'It waits on someone else: an approver, a supplier. Red footer.', source: 'proposed' },
          { value: 'quiet', when: 'Nothing is asked for now. Grey footer.', source: 'proposed' },
        ],
      },
      {
        title: 'Parts you can add',
        rows: [
          { value: 'reasons', when: 'The reasons behind the read, behind a “Why?” toggle. Closed at first.', source: 'code' },
          { value: 'facts', when: 'Two to four figures. A figure the move changes reads “value → next”.', source: 'proposed' },
          { value: 'onUndo', when: 'Once the move is made, a way back. It takes the confirm’s place.', source: 'code' },
          { value: 'override', when: 'Take a different figure. Its panel replaces the footer.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Summary is one short paragraph in plain words.', source: 'proposed' },
      { text: 'Name the move: “Commit 40 days”, not “Apply”.', source: 'code' },
      { text: 'Show the confidence (`confidencePercent`).', source: 'proposed' },
      { text: 'After it’s done, set `isDecided`: the caption drops “Recommended”.', source: 'code' },
      { text: 'Two to four facts at most.', source: 'proposed' },
      { text: 'Reasons: one short line each, three or four at most.', source: 'proposed' },
      { text: 'Red only for a hold, grey only when nothing is asked. Never purple for a status.', source: 'team' },
      { text: 'A hold has no confirm: the reader can’t move it.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Short finding, named move.', dont: 'Long text, “Apply”.' },
      { do: 'Reasons behind “Why?”.', dont: 'Every reason in the paragraph.' },
    ],
    debt: ['The heading isn’t a heading.', 'Opening Override removes the button, so focus is lost.'],
    replaces: [
      { portal: 'Supply chain demo · /executive/cost-to-serve, /executive/siop', built: 'AgentSummary', fix: '`AiRecommendationBand`.', source: 'code' },
      { portal: 'Supply chain demo · /planning/demand, /planning/dome-demand', built: 'AgentBand', fix: '`AiRecommendationBand`.', source: 'code' },
    ],
    related: ['christy-suggestions', 'panel-alert', 'kpi-figure-tile'],
  },
  a11y: {
    builtIn: [
      'Buttons are real buttons with text.',
      'Caption is 7.6 : 1 on the lavender, 7.2 : 1 on the red.',
      '“Why?” is a button that says if the reasons are open.',
      'The arrow on “Why?” stops turning when motion is reduced.',
    ],
    yourJob: ['Move focus into the override panel when it opens.', 'Put a heading above, or know the title is plain text.'],
    specs: [
      { item: 'Title', spec: '14px' },
      { item: 'Summary', spec: '14px' },
      { item: 'Why? toggle', spec: '12px, AI ink. 7.6 : 1' },
      { item: 'Reasons', spec: '12px, muted text. 6.5 : 1' },
      { item: 'Caption', spec: '12px, AI ink. 7.6 : 1' },
      { item: 'Buttons', spec: '32px' },
      { item: 'Corners', spec: '12px' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Why?, aside link, Override, other actions, confirm or Undo.' },
      { key: 'Enter / Space', does: 'On Why?: shows or hides the reasons.' },
    ],
    screenReader: [
      { when: 'Caption', reads: '“Recommended action · Confidence 82%”', ok: true },
      { when: 'Why? toggle', reads: '“Why? · 3 reasons, button, collapsed”', ok: true },
      { when: 'Override opened', reads: 'Nothing. Focus is lost', ok: false },
    ],
    doDont: [{ do: 'Button names the move.', dont: '“OK”.' }],
    gaps: ['Heading is plain text.', 'Focus lost when Override opens.'],
    check: ['Open Override by keyboard: where is focus?', 'Open “Why?” by keyboard: the reasons show under the summary.'],
    forClaude: [
      '`<AiRecommendationBand title="Christy Summary" summary="Demand is up 12%…" actionLine="Commit 40 days" confidencePercent={82} confirmLabel="Commit" onConfirm={…} />`.',
      'Reasons: `reasons={["…", "…"]}` (a button with `aria-expanded` and `aria-controls` on the list); `defaultReasonsOpen` to start open; `reasonsLabel` replaces “Why? · N reasons”.',
      'Tone: `tone="hold"` (footer `--pill-danger-bg`, caption `--pill-danger-fg`) or `tone="quiet"` (`--muted`, `--muted-foreground`). Default `"ask"`.',
      'Undo: `isDecided onUndo={…}` (optional `undoLabel`); the confirm is hidden while Undo shows.',
      '“value → next” facts: `<KpiBreakdownCard density="compact" borderColor="var(--ai-border)" value="9 days" valueNext="21 days" valueNextColor="var(--ai-ink)" />`.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'AI Recommendation Band', parts: [
      { name: 'Title', note: 'Agent mark and name.' },
      { name: 'Why?', note: 'Shows or hides the reasons.' },
      { name: 'Summary', note: 'One paragraph.' },
      { name: 'Reasons', note: 'One short line each.' },
      { name: 'Caption', note: 'Recommendation and confidence.' },
      { name: 'Action line', note: 'The move, named.' },
      { name: 'Confirm', note: 'Christy button.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Fill', 'AI surface'],
      ['Corners', '12px'],
      ['Body padding', '12px'],
      ['Why? toggle', '12px medium, AI ink, 12px arrow'],
      ['Reasons', '12px list, 4px apart, 20px indent'],
      ['Footer', 'Lavender gradient, 12px padding'],
      ['Footer, hold', 'Danger pill red'],
      ['Footer, quiet', 'Muted grey'],
      ['Buttons', '32px'],
    ] }],
  },
}
