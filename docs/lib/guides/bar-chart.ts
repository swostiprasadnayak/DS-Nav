import type { ComponentDocs } from '../component-guides'

// 31 BarCharts across 4 portals (Dec 2026); only height and color are ever set. The SVG is role=img with
// a fixed name "Bar chart", so the bars and labels are hidden from screen readers. No hover or keys.
// Default bar #3b82f6 (3.7:1 on white). accessibilityMode="colorblind-safe" adds stripe patterns.
export const barChart: ComponentDocs = {
  guide: {
    useFor: ['Comparing a few amounts side by side: units by store, spend by supplier.'],
    avoid: [
      { when: 'A change over time', use: 'Line Chart', slug: 'line-chart', source: 'proposed' },
      { when: 'One number', use: 'KPI', slug: 'kpi', source: 'proposed' },
      { when: 'People need exact values', use: 'Data Table', slug: 'data-table', source: 'proposed' },
    ],
    rules: [
      { text: 'Two to twelve bars. More than that, use a table.', source: 'proposed' },
      { text: 'Short labels under each bar: store codes, months.', source: 'proposed' },
      { text: 'Turn on `showValueLabels` when the exact number matters.', source: 'code' },
      { text: 'Use one colour. Colour isn’t a category.', source: 'proposed' },
      { text: 'Use `formatValue` for units: “1.2k”, “$40k”.', source: 'code' },
    ],
    doDont: [{ do: 'Few bars, short labels.', dont: 'Many bars, long labels.' }],
    debt: ['The chart is always named “Bar chart”. You can’t give it a real name.', 'Bars can’t be reached by keyboard or hover.'],
    replaces: [{ portal: 'Supply chain demo · /planning/demand, /planning/dome-policy', built: 'Bar chart in DemandBuildUp', fix: '`BarChart` with `formatValue`.', source: 'code' }],
    related: ['line-chart', 'kpi', 'card'],
  },
  a11y: {
    builtIn: ['Read as one image.', 'A stripes mode (`accessibilityMode="colorblind-safe"`).'],
    yourJob: ['Put the main point in text beside the chart: “Rincon sells most.”', 'Give the numbers in a table when people need them.', 'Name the chart with a card title above it.'],
    specs: [
      { item: 'Bar colour', spec: '#3b82f6. 3.7 : 1' },
      { item: 'Grid lines', spec: '`--border`. 1.3 : 1' },
      { item: 'Labels', spec: '11px grey. 7.6 : 1' },
      { item: 'Height', spec: '220px default' },
    ],
    keyboard: [{ key: '—', does: 'Nothing. The chart isn’t focusable.' }],
    screenReader: [{ when: 'Chart', reads: '“Bar chart, image”. No data', ok: false }],
    doDont: [{ do: 'Main point in text beside it.', dont: 'The chart is the only source.' }],
    gaps: ['Fixed name “Bar chart”.', 'Values not read.', 'Labels are 11px.'],
    check: ['Cover the chart: can people still get the main point from the text?'],
    forClaude: ['`<BarChart data={[{ label: "RIN", value: 1240 }]} formatValue={(v) => `${v}`} showValueLabels />` under a `CardTitle`, plus a one-line summary.'],
  },
  anatomy: {
    diagrams: [{ title: 'Bar Chart', parts: [
      { name: 'Bar', note: '6px top corners.' },
      { name: 'Value label', note: 'Optional, 11px.' },
      { name: 'Axis label', note: '11px grey.' },
      { name: 'Grid line', note: '1px, `--border`.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Height', '220px'], ['Bar width', '62% of each slot'], ['Y ticks', '5'], ['Colour', '`--chart-2`']] }],
  },
}
