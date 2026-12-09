import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); hand-built copies in the supply chain demo (AgentSummary, AgentBand). Lavender
// panel (#f5efff, 12px corners): heading (span, 14px) with the agent's mark, summary paragraph 14px, facts,
// then a gradient footer: caption 12px #59349c (7.8:1) "Recommended action · Confidence 82%", the action
// line, Override (outline) and confirm (christy) buttons. Opening Override replaces the footer.
export const aiRecommendationBand: ComponentDocs = {
  guide: {
    useFor: ['An agent’s finding and the one move it suggests, at the top of a page or panel.'],
    avoid: [
      { when: 'Several options to pick from', use: 'Christy Suggestions', slug: 'christy-suggestions', source: 'proposed' },
      { when: 'A plain warning', use: 'Panel Alert', slug: 'panel-alert', source: 'proposed' },
    ],
    rules: [
      { text: 'Summary is one short paragraph in plain words.', source: 'proposed' },
      { text: 'Name the move: “Commit 40 days”, not “Apply”.', source: 'code' },
      { text: 'Show the confidence (`confidencePercent`).', source: 'proposed' },
      { text: 'After it’s done, set `isDecided`: the caption drops “Recommended”.', source: 'code' },
      { text: 'Two to four facts at most.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short finding, named move.', dont: 'Long text, “Apply”.' }],
    debt: ['The heading isn’t a heading.', 'Opening Override removes the button, so focus is lost.'],
    replaces: [
      { portal: 'Supply chain demo · /executive/cost-to-serve, /executive/siop', built: 'AgentSummary', fix: '`AiRecommendationBand`.', source: 'code' },
      { portal: 'Supply chain demo · /planning/demand, /planning/dome-demand', built: 'AgentBand', fix: '`AiRecommendationBand`.', source: 'code' },
    ],
    related: ['christy-suggestions', 'panel-alert', 'kpi-figure-tile'],
  },
  a11y: {
    builtIn: ['Buttons are real buttons with text.', 'Caption is 7.8 : 1 on the lavender.'],
    yourJob: ['Move focus into the override panel when it opens.', 'Put a heading above, or know the title is plain text.'],
    specs: [
      { item: 'Title', spec: '14px' },
      { item: 'Summary', spec: '14px' },
      { item: 'Caption', spec: '12px, #59349c. 7.8 : 1' },
      { item: 'Buttons', spec: '32px' },
      { item: 'Corners', spec: '12px' },
    ],
    keyboard: [{ key: 'Tab', does: 'Aside link, Override, other actions, confirm.' }],
    screenReader: [
      { when: 'Caption', reads: '“Recommended action · Confidence 82%”', ok: true },
      { when: 'Override opened', reads: 'Nothing. Focus is lost', ok: false },
    ],
    doDont: [{ do: 'Button names the move.', dont: '“OK”.' }],
    gaps: ['Heading is plain text.', 'Focus lost when Override opens.'],
    check: ['Open Override by keyboard: where is focus?'],
    forClaude: ['`<AiRecommendationBand title="Christy Summary" summary="Demand is up 12%…" actionLine="Commit 40 days" confidencePercent={82} confirmLabel="Commit" onConfirm={…} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'AI Recommendation Band', parts: [
      { name: 'Title', note: 'Agent mark and name.' },
      { name: 'Summary', note: 'One paragraph.' },
      { name: 'Caption', note: 'Recommendation and confidence.' },
      { name: 'Action line', note: 'The move, named.' },
      { name: 'Confirm', note: 'Christy button.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Fill', '#f5efff'], ['Corners', '12px'], ['Body padding', '12px'], ['Footer', 'Lavender gradient, 12px padding'], ['Buttons', '32px']] }],
  },
}
