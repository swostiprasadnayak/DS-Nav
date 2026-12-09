import type { ComponentDocs } from '../component-guides'

// 9 Sliders across 4 portals (Dec 2026). One or two thumbs (`value` is an array). Thumb 16px,
// track 6px. With no `label`, thumbs are named “Slider thumb 1”.
export const slider: ComponentDocs = {
  guide: {
    useFor: ['A rough value in a range, where the exact number matters less: a threshold, a weight.', 'A range with two ends: min and max price.'],
    avoid: [
      { when: 'An exact number', use: 'Number Stepper', slug: 'number-stepper', source: 'proposed' },
      { when: 'Typing a value', use: 'Input', slug: 'input', source: 'proposed' },
    ],
    rules: [
      { text: 'Always set `label`. It names every thumb.', source: 'code' },
      { text: 'Show the value: `showValue`, or a figure beside it.', source: 'proposed' },
      { text: 'Pick a `step` that matches the data: 5%, not 1%, for a rough weight.', source: 'proposed' },
      { text: 'Exact values matter? Add a number field next to it.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Labelled, value shown.', dont: 'No label, no value.' },
    ],
    debt: ['With no `label`, thumbs are read as “Slider thumb 1”.', 'No `aria-valuetext`: “40” is read without its unit.', 'The thumb border is 1.5 : 1 on white.'],
    related: ['number-stepper', 'input', 'segmented-control'],
  },
  a11y: {
    builtIn: ['Each thumb is a slider people can Tab to.', 'Arrows move by one step. Home and End jump to the ends.', 'Disabled thumbs leave the Tab order.'],
    yourJob: ['Always pass `label`.', 'Show the value as text people can read.', 'Two thumbs? Say which end each sets.'],
    specs: [
      { item: 'Track', spec: '6px, grey' },
      { item: 'Thumb', spec: '16px. Border 1.5 : 1' },
      { item: 'Tap target', spec: '16px. Needs 24px' },
      { item: 'Focus ring', spec: '2px' },
      { item: 'Label', spec: '14px medium' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the next thumb.' },
      { key: '← →  ↑ ↓', does: 'Moves by one step.' },
      { key: 'Home / End', does: 'Jumps to the lowest or highest value.' },
    ],
    screenReader: [
      { when: 'With a label', reads: '“Safety stock, slider, 40”', ok: true },
      { when: 'No label', reads: '“Slider thumb 1, slider, 40”', ok: false },
    ],
    doDont: [{ do: 'Label and value as text.', dont: 'A bare track.' }],
    gaps: ['The value is read without its unit.', 'The thumb is 16px. Touch needs 24px.'],
    check: ['Tab to the thumb and use the arrows: it moves one step.', 'Screen reader on: you hear the label and value.', 'Zoom to 200%: the value is still readable.'],
    forClaude: ['`<Slider label="Safety stock" showValue value={[40]} onChange={…} />`.', 'Range: `value={[min, max]}`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Slider', parts: [
      { name: 'Label', note: '14px medium.' },
      { name: 'Value', note: 'Optional, `showValue`. 14px mono, grey.' },
      { name: 'Track', note: '6px, grey, fully round.' },
      { name: 'Filled range', note: 'Dark, from the start or between thumbs.' },
      { name: 'Thumb', note: '16px, white, 1px border.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Track', '6px tall'], ['Thumb', '16px'], ['Dragging', '4px soft ring'], ['Disabled', '50% opacity, no Tab']] }],
  },
}
