import type { ComponentDocs } from '../component-guides'

// 155 Segmented Controls across the 7 portals (Dec 2026). size: sm 92, md 53, lg 4.
// radius: md set 84 times, default (lg) 62. Radiogroup with roving focus; honours reduced motion.
export const segmentedControl: ComponentDocs = {
  guide: {
    useFor: ['Switch the view of one thing: Week / Month, Units / Value.', 'Pick one of 2–4 short options that change what’s shown.'],
    avoid: [
      { when: 'More than 4 options, or long labels', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'Moving between pages or sections', use: 'Tabs', slug: 'tabs', source: 'proposed' },
      { when: 'A setting that’s on or off', use: 'Switch', slug: 'switch', source: 'proposed' },
      { when: 'A form answer people compare', use: 'Radio', slug: 'radio', source: 'proposed' },
    ],
    options: [
      { title: 'Size', rows: [
        { value: 'sm', size: '24px', when: 'Toolbars and card headers. Most used.', source: 'code' },
        { value: 'md', size: '28px', when: 'The default. Page-level views.', source: 'code' },
        { value: 'lg', size: '36px', when: 'Almost never used. Ask first.', source: 'proposed' },
      ] },
      { title: 'Corners', rows: [
        { value: 'md', when: 'Set in most portals (54%).', source: 'code' },
        { value: 'lg', when: 'The default today.', source: 'code' },
        { value: 'full', when: 'Pill-shaped, next to Pills or Chips.', source: 'proposed' },
      ], decide: true },
    ],
    rules: [
      { text: '2–4 options, one or two words each.', source: 'proposed' },
      { text: 'One is always picked. No “none” state.', source: 'code' },
      { text: 'It changes the view right away. No Apply button.', source: 'proposed' },
      { text: 'Give it an `aria-label`: what it switches. “Time range”.', source: 'proposed' },
      { text: 'Match its size to the buttons beside it.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Two to four short options.', dont: 'Six options, long labels.' },
      { do: 'Switches the view.', dont: 'Used to move between pages.' },
    ],
    debt: ['The focus ring is 2px at about 1.3 : 1. It needs 3 : 1.', 'No name unless you pass `aria-label`.'],
    related: ['tabs', 'select', 'radio'],
  },
  a11y: {
    builtIn: ['Read as a radio group: one picked, “2 of 3”.', 'Tab lands on the picked option only.', 'Arrows move and pick. Home and End jump to the ends.', 'The slide stops when reduced motion is on.'],
    yourJob: ['Name the group with `aria-label`.', 'Icon-only options need a text name each.'],
    specs: [
      { item: 'Height', spec: '24, 28 or 36px' },
      { item: 'Picked', spec: 'White lift on grey track' },
      { item: 'Text', spec: '12px, 14px at lg' },
      { item: 'Focus ring', spec: '2px at about 1.3 : 1. Needs 3 : 1' },
      { item: 'Motion', spec: 'Slides in 200ms. Off with reduced motion' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the picked option.' },
      { key: '← →', does: 'Moves to and picks the next option.' },
      { key: 'Home / End', does: 'Picks the first or last option.' },
    ],
    screenReader: [
      { when: 'Named', reads: '“Time range, radio group … Week, radio button, checked, 1 of 2”', ok: true },
      { when: 'No `aria-label`', reads: '“radio group … Week, checked”. Range of what?', ok: false },
    ],
    doDont: [{ do: 'Text on each option.', dont: 'Icons with no names.' }],
    gaps: ['The focus ring is about 1.3 : 1 on white.'],
    check: ['Tab to it, then use the arrows: the pick moves and the view changes.', 'Screen reader on: you hear the group’s name.', 'Reduced motion on: the pick jumps, no slide.'],
    forClaude: ['`<SegmentedControl aria-label="Time range" options={[{ value, label }]} />`.', 'Icon-only option: `label={<Icon aria-label="Grid" />}` or wrap text in `sr-only`.', 'Use `size="sm"` beside `sm` Buttons.'],
  },
  anatomy: {
    diagrams: [{ title: 'Segmented Control', parts: [
      { name: 'Track', note: 'Grey, 4px padding at md.' },
      { name: 'Picked option', note: 'White lift with a soft shadow. Slides between options.' },
      { name: 'Option', note: '12px medium, grey until picked.' },
    ] }],
    specs: [
      { title: 'Sizes', columns: ['Size', 'Height', 'Padding', 'Text'], rows: [['sm', '24px', '10px', '12px'], ['md', '28px', '12px', '12px'], ['lg', '36px', '16px', '14px']] },
      { title: 'Details', columns: ['Part', 'Value'], rows: [['Track padding', '2px at sm, 4px at md and lg'], ['Corners (lg)', 'Track 12px, option 8px'], ['Corners (md)', 'Track 8px, option 5px'], ['Slide', '200ms'], ['Disabled', '50% opacity']] },
    ],
  },
}
