import type { ComponentDocs } from '../component-guides'

// Not used in portals yet (Dec 2026); 4 portals hand-build tiles. Name 13/600, figure 24/600 tabular
// coloured by tone, 12px foot, bordered tile, 16px padding. With onOpen it's a role=button named
// "label: value" (foot not read), 2px focus outline. Positive falls back to #10b981 (2.5:1).
export const kpiFigureTile: ComponentDocs = {
  guide: {
    useFor: ['A row of figures inside a panel or card: spend, savings, open lines.'],
    avoid: [
      { when: 'Headline numbers at the top of a page', use: 'KPI', slug: 'kpi', source: 'proposed' },
    ],
    options: [{ title: 'Tone', rows: [
      { value: 'neutral', when: 'The default.', source: 'code' },
      { value: 'positive', when: 'Good figures.', source: 'code' },
      { value: 'warning', when: 'Watch.', source: 'code' },
      { value: 'critical', when: 'Bad figures.', source: 'code' },
    ] }],
    rules: [
      { text: 'Name is 1–3 words.', source: 'proposed' },
      { text: 'Foot says what the figure is compared to.', source: 'proposed' },
      { text: 'Only one lead tile (`isLead`) per row.', source: 'proposed' },
      { text: 'Tone must match the words in the foot.', source: 'proposed' },
    ],
    doDont: [{ do: 'Foot gives context.', dont: 'Foot repeats the name.' }],
    debt: ['Positive figures are 2.5 : 1 on white.', 'A clickable tile doesn’t read its foot.'],
    replaces: [
      { portal: 'Allison · /opportunities, /purchase-requisitions', built: 'MercerSummaryCard tiles', fix: '`KpiFigureTile`.', source: 'code' },
      { portal: 'W&B · /floorplan/curtailments, /floorplan', built: 'KpiTiles', fix: '`KpiFigureTile`.', source: 'code' },
    ],
    related: ['kpi', 'card', 'spec-card'],
  },
  a11y: {
    builtIn: ['Clickable tiles are buttons named “Spend: $1.2M”.', 'Enter and Space open them.', '2px focus outline.', 'Loading is marked busy.'],
    yourJob: ['Say good or bad in the foot, not only by colour.', 'Until fixed, avoid `positive` on white or pass a darker colour.'],
    specs: [
      { item: 'Name', spec: '13px semibold' },
      { item: 'Figure', spec: '24px semibold' },
      { item: 'Foot', spec: '12px grey. 7.6 : 1' },
      { item: 'Positive', spec: '#10b981. 2.5 : 1. Needs 3 : 1' },
      { item: 'Critical', spec: '#dc2626. 4.8 : 1' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches clickable tiles.' }, { key: 'Enter / Space', does: 'Opens it.' }],
    screenReader: [
      { when: 'Clickable tile', reads: '“Savings: $84k, button”. Foot not read', ok: false },
      { when: 'Plain tile', reads: '“Savings, $84k, vs plan”', ok: true },
    ],
    doDont: [{ do: 'Foot says better or worse.', dont: 'Colour alone.' }],
    gaps: ['Positive tone too light.', 'Foot not read on clickable tiles.'],
    check: ['Tab to a tile: it opens with Enter.', 'Look at a green figure on white: is it clear?'],
    forClaude: ['`<KpiFigureTile label="Savings" value="$84k" foot="+12% vs plan" tone="positive" onOpen={…} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'KPI Figure Tile', parts: [
      { name: 'Name', note: '13px semibold.' },
      { name: 'Figure', note: '24px, coloured by tone.' },
      { name: 'Foot', note: '12px grey.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Padding', '16px'], ['Corners', '12px'], ['Border', '`--input`'], ['Lead', 'Violet border and wash'], ['Focus', '2px outline, 2px gap']] }],
  },
}
