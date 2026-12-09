import type { ComponentDocs } from '../component-guides'

// Toast: info / success / error / warning, 5s by default, max 420px. Every type is role="alert"
// (assertive). It doesn't pause on hover or focus.
export const toast: ComponentDocs = {
  guide: {
    useFor: ['Saying something finished: “PO 4502 approved”.', 'A short failure people can retry.'],
    avoid: [
      { when: 'Something people must answer', use: 'Dialog', slug: 'dialog', source: 'proposed' },
      { when: 'A problem that stays until fixed', use: 'Panel Alert', slug: 'panel-alert', source: 'proposed' },
    ],
    options: [{ title: 'Type', rows: [
      { value: 'success', when: 'It worked.', source: 'code' },
      { value: 'error', when: 'It failed. Say how to fix it.', source: 'code' },
      { value: 'warning', when: 'It worked, with a catch.', source: 'code' },
      { value: 'info', when: 'Neutral news. The default.', source: 'code' },
    ] }],
    rules: [
      { text: 'One line. Name the thing: “PO 4502 approved”, not “Success!”.', source: 'proposed' },
      { text: 'Errors stay until closed, or long enough to read.', source: 'proposed', decide: true },
      { text: 'Don’t put the only copy of key info in a toast.', source: 'proposed' },
    ],
    doDont: [{ do: 'Names what happened.', dont: '“Success!”' }],
    debt: ['Every toast interrupts screen readers, even success.', 'It doesn’t pause on hover or focus.', 'Colours are Tailwind defaults, not tokens.'],
    related: ['panel-alert', 'dialog', 'empty-state'],
  },
  a11y: {
    builtIn: ['Read out when it appears.', 'A named “Dismiss toast” button.', 'Icon and colour match the type.'],
    yourJob: ['Keep it short: it’s read out in full.', 'Give errors time, or no timer.', 'Repeat key info on the page.'],
    specs: [
      { item: 'Width', spec: 'Up to 420px' },
      { item: 'Text', spec: 'Dark on a pale tint, 7 : 1 or more' },
      { item: 'Icon', spec: '20px' },
      { item: 'Timer', spec: '5 seconds. No pause' },
      { item: 'Dismiss', spec: '24px, 60% until hover' },
    ],
    keyboard: [{ key: 'Tab', does: 'Reaches Dismiss, if it’s still there.' }],
    screenReader: [
      { when: 'Any type', reads: 'Interrupts: “PO 4502 approved”', ok: true },
      { when: 'Many at once', reads: 'Each cuts off the last', ok: false },
    ],
    doDont: [{ do: 'Short, names the thing.', dont: 'A paragraph in a toast.' }],
    gaps: ['Doesn’t pause on hover or focus.', 'Success and info interrupt too.'],
    check: ['Screen reader on: the message is read once.', 'Hover it: today it still goes after 5s.'],
    forClaude: ['`const { addToast } = useToast(); addToast({ type: "success", title: "PO 4502 approved" })`.', 'Errors: a longer `duration`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Toast', parts: [
      { name: 'Icon', note: '20px, by type.' },
      { name: 'Title', note: 'One line.' },
      { name: 'Message', note: 'Optional.' },
      { name: 'Dismiss', note: 'X, top right.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Width', 'Up to 420px'], ['Padding', '16px'], ['Corners', '8px'], ['Timer', '5s (`duration`)'], ['Stack gap', '8px']] }],
  },
}
