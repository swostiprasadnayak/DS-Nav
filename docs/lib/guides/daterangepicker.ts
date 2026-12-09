import type { ComponentDocs } from '../component-guides'

// 2 Date Range Pickers, both W&B (Dec 2026). Two 26px segments in a 32px field, two months side by side,
// nothing commits until Done. Escape closes. Days: Tab only, no arrows.
export const daterangepicker: ComponentDocs = {
  guide: {
    useFor: ['A start and an end date: a promo window, a report range.', 'Moving only the end of a range that’s already started (`startLocked`).'],
    avoid: [
      { when: 'One date', use: 'Date Picker', slug: 'datepicker', source: 'code' },
      { when: 'A fixed period: this week, this month', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
    ],
    rules: [
      { text: 'Nothing changes until Done. Cancel puts it back.', source: 'code' },
      { text: 'Lock the start (`startLocked`) once it has passed.', source: 'code' },
      { text: 'Set `minDate` when dates before it make no sense.', source: 'proposed' },
      { text: 'Name the range beside it: “Promo window”.', source: 'proposed' },
    ],
    doDont: [{ do: 'A label names the range.', dont: 'Two dates with no name.' }],
    debt: ['Days can’t be reached with the arrow keys; only Tab.', 'No visible label of its own.', 'The border is 1.3 : 1 on white.'],
    replaces: [
      { portal: 'LPS · /pricing-intelligence/reps', built: 'WeekRangePicker', fix: '`DateRangePicker`; weeks start on the picked days.', source: 'code' },
      { portal: 'Supply chain demo · /planning/dome-demand, /planning/promotions', built: 'WeekRangePicker', fix: '`DateRangePicker`.', source: 'code' },
    ],
    related: ['datepicker', 'segmented-control', 'form-field'],
  },
  a11y: {
    builtIn: ['Start and end are separate buttons, each named.', 'Opening moves focus into the calendar; Escape closes it.', 'Picked ends are read as pressed.', 'A locked start is read as unavailable.'],
    yourJob: ['Name the range with a visible label.', 'Say what Done changes if it isn’t obvious.'],
    specs: [
      { item: 'Field', spec: '32px, two 26px segments' },
      { item: 'Calendar', spec: 'Two months side by side' },
      { item: 'Day', spec: '28px tall, 14px text' },
      { item: 'Border', spec: '1.3 : 1 today. Needs 3 : 1' },
    ],
    keyboard: [
      { key: 'Enter / Space', does: 'Opens the calendar on that end.' },
      { key: 'Tab', does: 'Moves through year, arrows, then days.' },
      { key: 'Escape', does: 'Closes without saving.' },
    ],
    screenReader: [
      { when: 'Start segment', reads: '“Start date …, button, has popup dialog”', ok: true },
      { when: 'Locked start', reads: '“Start date …, dimmed”', ok: true },
    ],
    doDont: [{ do: 'A label names the range.', dont: 'Two dates with no name.' }],
    gaps: ['No arrow keys between days.', 'The border is 1.3 : 1 on white.'],
    check: ['Pick both ends with the keyboard, then Done.', 'Press Escape: nothing changes.', 'Screen reader on: you hear “Start date” and “End date”.'],
    forClaude: ['`<DateRangePicker startDate={s} endDate={e} onChange={(s, e) => …} />`; dates are ISO strings.', 'Past start: `startLocked`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Date Range Picker', parts: [
      { name: 'Start', note: '26px segment. Read-only when locked.' },
      { name: 'Arrow', note: 'Between the two ends.' },
      { name: 'End', note: '26px segment.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Field', '32px, 3px padding, 12px corners'], ['Segment', '26px, 6px corners'], ['Day', '28px, 6px corners'], ['Buttons', 'Cancel and Done. Done needs both ends']] }],
  },
}
