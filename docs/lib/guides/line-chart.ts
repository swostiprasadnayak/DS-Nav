import type { ComponentDocs } from '../component-guides'

// 9 LineCharts in 2 portals (Dec 2026). Same SVG base as BarChart: role=img, fixed name "Line chart".
// Default line #0ea5e9 (2.8:1 on white), 2px, smooth, points r=4, soft area fill.
export const lineChart: ComponentDocs = {
  guide: {
    useFor: ['How one number changes over time: weekly demand, price by month.'],
    avoid: [
      { when: 'Comparing groups', use: 'Bar Chart', slug: 'bar-chart', source: 'proposed' },
      { when: 'One number now', use: 'KPI', slug: 'kpi', source: 'proposed' },
    ],
    rules: [
      { text: 'Time runs left to right.', source: 'proposed' },
      { text: 'Hide points (`showPoints={false}`) past about 20 values.', source: 'proposed' },
      { text: 'Turn off `smooth` when exact steps matter.', source: 'code' },
      { text: 'Pass a darker `lineColor` on white: the default is light.', source: 'proposed' },
    ],
    doDont: [{ do: 'Time on the bottom, one line.', dont: 'Categories on a line.' }],
    debt: ['The default line is 2.8 : 1 on white. It needs 3 : 1.', 'Always named “Line chart”.'],
    replaces: [{ portal: 'Allison · /pricing', built: 'Sparkline', fix: '`LineChart` with axes off.', source: 'code' }],
    related: ['bar-chart', 'kpi', 'card'],
  },
  a11y: {
    builtIn: ['Read as one image.'],
    yourJob: ['Say the trend in text: “Up 8% since March.”', 'Pass a darker `lineColor`.', 'Name the chart with a card title above it.'],
    specs: [
      { item: 'Line', spec: '2px, #0ea5e9. 2.8 : 1. Needs 3 : 1' },
      { item: 'Points', spec: '8px circles' },
      { item: 'Labels', spec: '11px grey. 7.6 : 1' },
      { item: 'Height', spec: '220px default' },
    ],
    keyboard: [{ key: '—', does: 'Nothing. The chart isn’t focusable.' }],
    screenReader: [{ when: 'Chart', reads: '“Line chart, image”. No data', ok: false }],
    doDont: [{ do: 'Dark line, trend in text.', dont: 'Pale line, no summary.' }],
    gaps: ['Default line colour too light.', 'Fixed name, no values read.'],
    check: ['Look at the line on white: is it clear?', 'Cover the chart: is the trend still in text?'],
    forClaude: ['`<LineChart data={weeks} lineColor="var(--chart-2)" />` with a one-line trend above it.'],
  },
  anatomy: {
    diagrams: [{ title: 'Line Chart', parts: [
      { name: 'Line', note: '2px, smooth.' },
      { name: 'Point', note: '8px, white fill.' },
      { name: 'Area', note: 'Fades to clear.' },
      { name: 'Axis label', note: '11px grey.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Height', '220px'], ['Line', '2px, `--chart-3`'], ['Area', '24% → 2%'], ['Y ticks', '5']] }],
  },
}
