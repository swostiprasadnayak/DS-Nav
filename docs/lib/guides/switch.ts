import type { ComponentDocs } from '../component-guides'

// 45 Switches across 6 portals (Dec 2026); `label` set on 43, `aria-label` on 31.
// On = --switch-on #0087ce (3.9 : 1). Off track rgba(60,60,67,.3) ≈ #c4c4c7 (1.7 : 1 on white).
export const switchDocs: ComponentDocs = {
  guide: {
    useFor: ['A setting that takes effect right away: “Approve automatically”.'],
    avoid: [
      { when: 'A choice saved with a button', use: 'Checkbox', slug: 'checkbox', source: 'code' },
      { when: 'Picking between two named views', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
    ],
    rules: [
      { text: 'Flipping it acts at once. No Save button after it.', source: 'code' },
      { text: 'Label names the setting, not the state: “Auto-approve”, not “On”.', source: 'proposed' },
      { text: 'Label on the left, switch on the right, in settings lists.', source: 'proposed', decide: true },
      { text: 'Risky setting? Confirm before it turns on.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Label names the setting.', dont: 'Label says “On”.' },
      { do: 'Acts at once.', dont: 'Followed by a Save button.' },
    ],
    debt: ['The off track is 1.7 : 1 on white. WCAG asks 3 : 1.', 'Disabled fades to 50%, which can be hard to read.'],
    related: ['checkbox', 'segmented-control', 'settings-card'],
  },
  a11y: {
    builtIn: ['Read as a switch, with on or off.', 'Space and Enter flip it.', 'Help and error text are read with it.'],
    yourJob: ['Always give it a name, even when the label sits elsewhere.', 'Tell people what changed if it affects other screens.'],
    specs: [
      { item: 'Track', spec: '44 × 20px' },
      { item: 'On', spec: 'Blue, 3.9 : 1' },
      { item: 'Off', spec: 'Grey, 1.7 : 1 today. Needs 3 : 1' },
      { item: 'Knob', spec: '26 × 16px, white' },
      { item: 'Focus ring', spec: '2px, 2px gap' },
      { item: 'Motion', spec: 'Knob slides in 200ms' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to the switch.' }, { key: 'Space', does: 'Flips it.' }, { key: 'Enter', does: 'Flips it.' }],
    screenReader: [
      { when: 'Named', reads: '“Auto-approve, switch, on”', ok: true },
      { when: 'No name', reads: '“switch, on”', ok: false },
    ],
    doDont: [{ do: 'Named, with the label beside it.', dont: 'A bare switch.' }],
    gaps: ['The off track is 1.7 : 1 on white.', 'The slide ignores the reduced-motion setting.'],
    check: ['Tab to it and press Space: it flips.', 'Screen reader on: you hear its name and on or off.', 'Greyscale: on and off still look different.'],
    forClaude: ['`<Switch label="Auto-approve" />`, or `aria-label` when the label is elsewhere.', 'Controlled: `checked` + `onCheckedChange`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Switch', parts: [
      { name: 'Track', note: '44 × 20px, fully round. Blue on, grey off.' },
      { name: 'Knob', note: '26 × 16px, white, 2px inset.' },
      { name: 'Label', note: '14px medium.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [
      ['Track', '44 × 20px, 2px padding'], ['Knob', '26 × 16px'], ['On', '`--switch-on`. #0087ce'], ['Off', '`--switch-off`. Light: rgba(60, 60, 67, 0.3)'], ['Slide', '200ms'], ['Disabled', '50% opacity'],
    ] }],
  },
}
