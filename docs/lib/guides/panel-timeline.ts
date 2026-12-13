import type { ComponentDocs } from '../component-guides'

// 46 PanelTimelines in 5 portals (Dec 2026). Milestones with 20px icons: green check (done), blue dot
// (active), grey ring (pending), orange / red dot (warning / critical). Icons have no text, so the
// status isn't read. Warning text #E87000 is 3.1:1; red #DE1010 is 5:1. Milestones are not a list.
// Colours are the --timeline-* tokens (same light values, lifted in dark). Connectors run into the
// circles (-2px margins), the value the supply-chain demo's override already set.
// `activity` (opt-in) draws an activity log instead: the row AgentRunCard's stage list uses (20px
// actor ring: person, AI star, gear), an <ol> named by the title, day groups as labelled groups.
export const panelTimeline: ComponentDocs = {
  guide: {
    useFor: [
      'How a delivery or order moved through its steps, with dates and issues.',
      'Who did what to a record, and when: people, agents and the system.',
    ],
    avoid: [
      { when: 'Where a process is now, as a card', use: 'Status Stepper', slug: 'status-stepper', source: 'proposed' },
      { when: 'Facts, not events', use: 'Panel Info Grid', slug: 'panel-info-grid', source: 'proposed' },
      { when: 'Emails, calls and notes', use: 'Message Thread', slug: 'message-thread', source: 'proposed' },
    ],
    options: [
      { title: 'Content', rows: [
        { value: 'milestones', when: 'Steps with a status: done, active, to come.', source: 'code' },
        { value: 'activity', when: 'An activity log: actor, time, what happened.', source: 'code' },
      ] },
      { title: 'Activity row', rows: [
        { value: 'actorKind', when: 'person, agent or system. Sets the ring.', source: 'code' },
        { value: 'isYou', when: 'The viewer’s own row reads “You”.', source: 'code' },
        { value: 'note', when: 'A grey line under the row: the reason.', source: 'code' },
        { value: 'ref', when: 'The record it touched.', source: 'code' },
        { value: 'tag', when: 'A short grey tag on the row.', source: 'code' },
        { value: 'day', when: 'Groups rows under a day heading.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'Oldest at the top. Set `newestFirst` for a long log.', source: 'proposed' },
      { text: 'Milestone labels are 1–3 words: “Shipped”.', source: 'proposed' },
      { text: 'Activity: say what happened in a few words: “Approved the order”.', source: 'proposed' },
      { text: 'Give every issue a `note`.', source: 'proposed' },
      { text: 'A row’s `note` shows on any row, not only on issues.', source: 'code' },
      { text: 'Group by day once a log runs past one day.', source: 'proposed' },
      { text: 'Set a `title`; the default is “Delivery Status”.', source: 'code' },
    ],
    doDont: [
      { do: 'Short labels with dates.', dont: 'No dates.' },
      { do: 'Who acted, and a short note.', dont: 'The reason folded into the date.' },
    ],
    debt: ['Milestone status is shown by icon only.', 'Orange text is 3.1 : 1.', 'Milestones are not a list.'],
    replaces: [
      { portal: 'Supply chain demo · /buying/orders, /logistics', built: 'ActivityHistory', fix: '`PanelTimeline` with `activity`.', source: 'code' },
      { portal: 'W&B · /buying, /planning', built: 'ChangeTimeline', fix: '`PanelTimeline` with `activity`.', source: 'code' },
      { portal: 'Allison · /opportunities, /tracking', built: 'ChangeTimeline (CSS over the icons)', fix: '`PanelTimeline` with `activity`; drop the CSS.', source: 'code' },
      { portal: 'Shaw dealer health · /requisitions/buying, /requisitions/review', built: 'ActivityTimeline', fix: '`PanelTimeline` with `activity` and `isYou`.', source: 'code' },
    ],
    related: ['status-stepper', 'message-thread', 'panel-info-grid', 'detail-panel'],
  },
  a11y: {
    builtIn: [
      'Labels, dates and notes are text.',
      'An activity log is a list, named by the title.',
      'Each day group is named by its day.',
      'The actor’s name is text; the ring is hidden.',
    ],
    yourJob: ['Put the status in words in the note: “Late 2 days”.', 'Until fixed, know the milestone icons aren’t read.'],
    specs: [
      { item: 'Icon / ring', spec: '20px' },
      { item: 'Label', spec: '13px medium' },
      { item: 'Date, time, note', spec: '12px grey. 7.6 : 1' },
      { item: 'Warning text', spec: '#E87000. 3.1 : 1. Needs 4.5' },
      { item: 'Critical text', spec: '#DE1010. 5 : 1' },
      { item: 'Agent name', spec: 'Purple. 11 : 1' },
    ],
    keyboard: [{ key: '—', does: 'Nothing to focus.' }],
    screenReader: [
      { when: 'A milestone', reads: '“Shipped, 12 Mar”. No status', ok: false },
      { when: 'An activity row', reads: '“You, 09:40, PO-1001, Approved the order, Within budget”', ok: true },
      { when: 'A day group', reads: 'The day, then its rows as a list', ok: true },
    ],
    doDont: [
      { do: 'Status in words too.', dont: 'Colour dot alone.' },
      { do: 'The actor named in words.', dont: 'No one named.' },
    ],
    gaps: ['Milestone icons not read.', 'Warning text too light.', 'Milestones are not a list.'],
    check: ['Read it aloud: can you tell what’s done and what’s late?', 'Activity: each row says who, when and what.'],
    forClaude: [
      '`<PanelTimeline title="Delivery" milestones={[{ id: "s", label: "Shipped", status: "completed", date: "12 Mar", note: "Two boxes", events: [] }]} />`.',
      '`<PanelTimeline title="Activity" newestFirst activity={[{ id: "1", day: "Today", at: "09:40", actor: "Alex Kim", actorKind: "person", isYou: true, what: "Approved the order", note: "Within budget", ref: "PO-1001", tag: "Auto" }]} />`.',
      'Activity renders an <ol aria-label={title}>; with `day` fields each day is role="group" aria-labelledby its heading. `limit` caps rows; `emptyText` (default “No activity yet.”) shows for an empty array.',
      'The row is exported as `TimelineActivityRow` / `TimelineActivityList`; AgentRunCard `stages` use the same row (its `detail` is the note).',
    ],
  },
  anatomy: {
    diagrams: [
      { title: 'Milestones', parts: [
        { name: 'Done', note: 'Green check.' },
        { name: 'Active', note: 'Blue dot.' },
        { name: 'Pending', note: 'Grey ring.' },
        { name: 'Line', note: 'Solid when done. Runs into the circles.' },
      ] },
      { title: 'Activity', parts: [
        { name: 'Day', note: 'Heading over each day’s rows.' },
        { name: 'Actor ring', note: 'Person, AI star or gear.' },
        { name: 'Who and when', note: 'Name or “You”, time, record.' },
        { name: 'Tag', note: 'Optional, grey.' },
        { name: 'Note', note: '12px grey.' },
      ] },
    ],
    specs: [
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Icon', '20px'], ['Gap', '12px icon to text'], ['Row spacing', '16px'], ['Line', '1.5px, -2px into each circle'], ['Warning', '#E87000'], ['Critical', '#DE1010']] },
      { title: 'Activity', columns: ['Part', 'Value'], rows: [['Ring', '20px, 1px border'], ['Gap', '10px ring to text'], ['Line', '1px, 2px off the ring'], ['Row spacing', '12px'], ['Day groups', '12px apart, 8px under the heading'], ['Tag', '20px high, 12px']] },
      { title: 'Colours', columns: ['Token', 'Light', 'Dark'], rows: [['--timeline-done', '#059669 → #10b981', '#10b981 → #34d399'], ['--timeline-active', '#3b82f6', '#60a5fa'], ['--timeline-warning', '#e87000', '#fb923c'], ['--timeline-critical', '#ef4444 (text #de1010)', '#f87171 (text #fca5a5)'], ['--timeline-line', '#cbd5e1', '#52525b']] },
    ],
  },
}
