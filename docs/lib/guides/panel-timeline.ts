import type { ComponentDocs } from '../component-guides'

// 46 PanelTimelines in 5 portals (Dec 2026). Milestones with 20px icons: green check (done), blue dot
// (active), grey ring (pending), orange / red dot (warning / critical). Icons have no text, so the
// status isn't read. Warning text #E87000 is 3.1:1; red #DE1010 is 5:1. Not a list.
export const panelTimeline: ComponentDocs = {
  guide: {
    useFor: ['How a delivery or order moved through its steps, with dates and issues.'],
    avoid: [
      { when: 'Where a process is now, as a card', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
      { when: 'Facts, not events', use: 'Panel Info Grid', slug: 'panel-info-grid', source: 'proposed' },
    ],
    rules: [
      { text: 'Milestones in time order, oldest at the top.', source: 'proposed' },
      { text: 'Labels are 1–3 words: “Shipped”.', source: 'proposed' },
      { text: 'Give every issue a `note`.', source: 'proposed' },
      { text: 'Set a `title`; the default is “Delivery Status”.', source: 'code' },
    ],
    doDont: [{ do: 'Short labels with dates.', dont: 'No dates.' }],
    debt: ['Status is shown by icon only.', 'Orange text is 3.1 : 1.', 'Not a list.'],
    replaces: [
      { portal: 'Supply chain demo · /buying/orders, /logistics', built: 'ActivityHistory', fix: '`PanelTimeline`.', source: 'code' },
      { portal: 'W&B · /buying, /planning', built: 'ChangeTimeline', fix: '`PanelTimeline`.', source: 'code' },
    ],
    related: ['status-stepper', 'panel-info-grid', 'detail-panel'],
  },
  a11y: {
    builtIn: ['Labels, dates and notes are text.'],
    yourJob: ['Put the status in words in the note: “Late 2 days”.', 'Until fixed, know the icons aren’t read.'],
    specs: [
      { item: 'Icon', spec: '20px' },
      { item: 'Label', spec: '13px medium' },
      { item: 'Date', spec: '12px grey' },
      { item: 'Warning text', spec: '#E87000. 3.1 : 1. Needs 4.5' },
      { item: 'Critical text', spec: '#DE1010. 5 : 1' },
    ],
    keyboard: [{ key: '—', does: 'Nothing to focus.' }],
    screenReader: [{ when: 'A milestone', reads: '“Shipped, 12 Mar”. No status', ok: false }],
    doDont: [{ do: 'Status in words too.', dont: 'Colour dot alone.' }],
    gaps: ['Status icons not read.', 'Warning text too light.', 'No list.'],
    check: ['Read it aloud: can you tell what’s done and what’s late?'],
    forClaude: ['`<PanelTimeline title="Delivery" milestones={[{ id: "s", label: "Shipped", status: "completed", date: "12 Mar", events: [] }]} />`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Panel Timeline', parts: [
      { name: 'Done', note: 'Green check.' },
      { name: 'Active', note: 'Blue dot.' },
      { name: 'Pending', note: 'Grey ring.' },
      { name: 'Line', note: 'Solid when done.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Icon', '20px'], ['Gap', '12px icon to text'], ['Row spacing', '16px'], ['Warning', '#E87000'], ['Critical', '#DE1010']] }],
  },
}
