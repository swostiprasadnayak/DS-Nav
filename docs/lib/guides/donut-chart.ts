import type { ComponentDocs } from '../component-guides'

// ChartDonut is new (Dec 2026), in the /charts entry (recharts PieChart). Copied from the agent portal's
// DonutChart + LegendRow (VP › Operations › Agents). Fixed size: 168px ring, 18px wide; slices clockwise from
// twelve o'clock, 2° apart, round ends (half the ring width). The rest of `total` is a --chart-grid track.
// The ring is one role=img named "<title>. <centre figure> <centre label>"; the legend is an HTML list with
// values; showLegend={false} keeps that list, visually hidden. No tooltip and no tab stop (accessibilityLayer off).
// Centre figure 24/600 --chart-text-strong (17.7:1 on white); centre label 12px --chart-axis-text (7.7:1).
export const donutChart: ComponentDocs = {
  guide: {
    useFor: ['Parts of one whole that add up: cases by state, spend by category.'],
    avoid: [
      { when: 'Amounts that aren’t parts of one whole', use: 'Bar Chart', slug: 'bar-chart', source: 'proposed' },
      { when: 'A change over time', use: 'Line Chart', slug: 'line-chart', source: 'proposed' },
      { when: 'One number', use: 'KPI', slug: 'kpi', source: 'proposed' },
      { when: 'Progress to one target', use: 'Progress', slug: 'progress', source: 'proposed' },
    ],
    options: [
      { title: 'Legend', rows: [
        { value: 'legendPosition="bottom"', when: 'Default. A wide card.', source: 'code' },
        { value: 'legendPosition="right"', when: 'A narrow column.', source: 'code' },
        { value: 'legendPosition="left"', when: 'Figures first, the ring closes the row.', source: 'code' },
        { value: 'showLegend={false}', when: 'The page lists the parts its own way.', source: 'code' },
      ] },
      { title: 'Legend figure', rows: [
        { value: 'legendValue="value"', when: 'Default. The count.', source: 'code' },
        { value: 'legendValue="share"', when: 'The percent matters more.', source: 'code' },
        { value: 'legendValue="of-total"', when: '“18/40”, when the whole matters.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Only parts that add up to the whole, each item in one part.', source: 'team' },
      { text: 'Two to five parts. More than that, use a bar chart.', source: 'proposed' },
      { text: 'Give each slice its colour (`fill`), and keep a colour’s meaning across cards.', source: 'team' },
      { text: 'Purple only for agent work. Green done, red needs action, grey to come.', source: 'team' },
      { text: 'The centre is the whole, or one rate (`centerValue`), with a 1–2 word `centerLabel`.', source: 'proposed' },
      { text: 'Set `total` when some items are in no part yet: the rest shows grey.', source: 'code' },
    ],
    doDont: [{ do: 'Three parts, values in the legend.', dont: 'Many thin slices, no values.' }],
    replaces: [
      { portal: 'Agent portal · VP › Operations › Agents', built: 'DonutChart and LegendRow', fix: '`ChartDonut` with `legendPosition="left"`.', source: 'code' },
    ],
    related: ['bar-chart', 'kpi', 'progress'],
  },
  a11y: {
    builtIn: [
      'The ring is read as one image, named by the title and the centre figure.',
      'The legend is a list with each part’s value, so colour is never the only key.',
      'With the legend off, the list is still read out.',
      'No tab stop: there is nothing to press.',
      'No animation unless asked, and then it respects reduced motion.',
    ],
    yourJob: [
      'Give a title that says what is counted: “Cases by state”.',
      'Pick slice colours that differ in lightness, not only in hue.',
      'If one part is the point, say it in text: “Most cases are done.”',
    ],
    specs: [
      { item: 'Ring', spec: '168px, 18px wide' },
      { item: 'Centre figure', spec: '24px semibold. 17.7 : 1' },
      { item: 'Centre label', spec: '12px grey. 7.7 : 1' },
      { item: 'Legend', spec: '12px, values semibold' },
      { item: 'Grey rest of the ring', spec: 'Decorative. The legend carries the numbers' },
    ],
    keyboard: [{ key: 'Tab', does: 'Skips the chart. Nothing in it can be pressed.' }],
    screenReader: [
      { when: 'Ring', reads: '“Cases by state. 40 cases, image”', ok: true },
      { when: 'Legend', reads: '“List, 3 items. Done 18. Waiting 12. Returned 10”', ok: true },
      { when: 'Loading', reads: '“Cases by state. Loading…, image”', ok: true },
    ],
    doDont: [{ do: 'Values in the legend.', dont: 'No legend on screen.' }],
    check: ['Cover the ring: can you still read every part from the legend?', 'Screen reader on: is each part read with its value?'],
    forClaude: [
      '`import { ChartDonut, ChartColor } from "@navanta-ai/design-system/charts"` (needs recharts).',
      '`<ChartDonut title="Cases by state" centerLabel="cases" slices={[{ key: "done", label: "Done", value: 18, fill: ChartColor.Blue }, …]} />`.',
      'Ring: `role="img"` with `aria-label="<title>. <centerValue> <centerLabel>"`, `aria-describedby` the description; the legend is a `<ul>`. `showLegend={false}` keeps the `<ul>` visually hidden. `isLoading` sets `aria-busy` and names the ring "<title>. Loading…".',
      '`total` larger than the sum draws the rest in `--chart-grid`; negative and non-finite values count as 0; `arc` (0.25–1) opens the ring at the upper left.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Donut Chart', parts: [
      { name: 'Ring', note: 'Slices clockwise from twelve o’clock, 2° apart, round ends.' },
      { name: 'Centre label', note: 'Optional. 12px grey, one line.' },
      { name: 'Centre figure', note: '24px semibold. The whole, unless set.' },
      { name: 'Legend label', note: '12px, after a dot in the slice colour.' },
      { name: 'Legend value', note: '12px semibold, at the end of the line.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Part', 'Value'], rows: [['Ring', '168px default (`size`)'], ['Ring width', '18px default (`thickness`)'], ['Ring to legend', '16px'], ['Dot', '8px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Slice gap', '2°'], ['Slice ends', 'Rounded, half the ring width'], ['Rest of the whole', '`--chart-grid`'], ['Centre figure', '24px / 600, `--chart-text-strong`'], ['Centre label', '12px, `--chart-axis-text`'], ['Legend gap', '14px in a row, 10px in a column'], ['Legend beside the ring', 'Up to 240px wide']] },
    ],
  },
}
