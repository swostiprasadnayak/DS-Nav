import type { ComponentDocs } from '../component-guides'

// Usage counts: 2,641 Buttons across the 7 portals (Dec 2026). outline 47%, ghost 22%, primary 17%,
// christy 10%, secondary 3%; link and destructive 6 each. Sizes: sm 72%, md 15%, icon 11%, lg 4 uses.
export const button: ComponentDocs = {
  guide: {
    useFor: ['An action on this screen: save, send, export, add.', 'An icon-only action in a toolbar or table row.'],
    avoid: [
      { when: 'Going to another page', use: 'a link', source: 'code' },
      { when: 'A record’s name that opens it', use: 'Text Link Button', slug: 'text-link-button', source: 'code' },
      { when: 'Picking one of a few views', use: 'Segmented Control', slug: 'segmented-control', source: 'proposed' },
      { when: 'Actions on selected rows', use: 'Bulk Action Bar', slug: 'bulk-action-bar', source: 'proposed' },
    ],
    options: [
      {
        title: 'Variant',
        rows: [
          { value: 'primary', when: 'The main action. One per view.', source: 'proposed', decide: true },
          { value: 'outline', when: 'Other actions beside it: Cancel, Export. Most used.', source: 'proposed' },
          { value: 'ghost', when: 'Toolbars, table rows, icon-only.', source: 'proposed' },
          { value: 'christy', when: 'Actions Christy (AI) takes.', source: 'code' },
          { value: 'destructive', when: 'Delete or remove, inside the confirm dialog.', source: 'proposed' },
          { value: 'secondary', when: 'Rare. Use outline instead.', source: 'proposed', decide: true },
          { value: 'link', when: 'Don’t. Use Text Link Button.', source: 'proposed', decide: true },
        ],
      },
      {
        title: 'Size',
        rows: [
          { value: 'sm', size: '28px', when: 'Tables, toolbars, panels. Most used.', source: 'proposed' },
          { value: 'md', size: '32px', when: 'Forms and dialogs. The default.', source: 'proposed' },
          { value: 'lg', size: '40px', when: 'Almost never used. Ask first.', source: 'proposed', decide: true },
          { value: 'icon', size: '32px', when: 'Icon-only, beside md buttons.', source: 'code' },
          { value: 'icon-sm', size: '28px', when: 'Icon-only, beside sm buttons.', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'One `primary` per view or dialog. The rest are `outline` or `ghost`.', source: 'proposed', decide: true },
      { text: 'Label: a verb, 1–3 words, sentence case. “Send request”, not “Click here to send”.', source: 'team' },
      { text: '`christy` only for actions Christy takes. A person’s action stays neutral.', source: 'code' },
      { text: 'Icon-only: `size="icon"` or `"icon-sm"`, plus a Tooltip with the same words.', source: 'proposed' },
      { text: 'Match sizes in a row: `icon-sm` beside `sm`, `icon` beside `md`.', source: 'code' },
      { text: 'In a pair, the main action sits on the right.', source: 'proposed', decide: true },
      { text: 'Inside a form, pass `type="button"` unless it submits.', source: 'code' },
      { text: 'Don’t recolour with `className` or `style`. Wrong colour? Fix the theme.', source: 'proposed' },
      { text: 'Disabled? Say why next to it.', source: 'proposed' },
    ],
    doDont: [
      { do: 'One main action.', dont: 'Every action as primary.' },
      { do: 'A short verb.', dont: 'A sentence.' },
      { do: 'Christy for an AI action.', dont: 'Christy for a person’s action.' },
    ],
    debt: [
      'No default `type`, so inside a form every Button submits it.',
      'The focus ring is 1.7 : 1 on white. It needs 3 : 1.',
      '`link` is near-black, not the link colour, and is still a button.',
      'The press shrink ignores the reduced-motion setting.',
    ],
    related: ['text-link-button', 'segmented-control', 'bulk-action-bar'],
  },

  a11y: {
    builtIn: [
      'A real button. Tab reaches it; Enter and Space press it.',
      'The focus ring shows for the keyboard only, not on click.',
      'Disabled buttons are skipped by Tab and read as dimmed.',
    ],
    yourJob: [
      'Icon-only? Give it a name, like “Delete row”, and a tooltip.',
      'Goes to another page? Use a link, not a button.',
      'Disabled? Say why, next to it.',
      'Deletes something? Ask to confirm first.',
    ],
    specs: [
      { item: 'Text contrast', spec: '4.5 : 1 or more. All variants pass' },
      { item: 'Focus ring', spec: '2px ring, 2px gap. Needs 3 : 1' },
      { item: 'Tap target', spec: '24 × 24px or more. Smallest is 28px' },
      { item: 'Icon-only', spec: 'Square: 28px (icon-sm) or 32px (icon)' },
      { item: 'Icon beside text', spec: '14px' },
      { item: 'Disabled', spec: '50% opacity. Say why nearby' },
      { item: 'Motion', spec: 'Press shrinks to 97%' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Moves to the button. Disabled ones are skipped.' },
      { key: 'Enter', does: 'Presses it.' },
      { key: 'Space', does: 'Presses it.' },
    ],
    screenReader: [
      { when: 'Text button', reads: '“Save, button”', ok: true },
      { when: 'Icon-only, no name', reads: '“button”', ok: false },
      { when: 'Icon-only, named', reads: '“Delete row, button”', ok: true },
      { when: 'Disabled', reads: '“Save, dimmed, button”', ok: true },
      { when: 'Opens another page', reads: '“Open report, button”, not link', ok: false },
    ],
    doDont: [
      { do: 'Icon-only: named, with a tooltip.', dont: 'Icon-only with no name.' },
      { do: 'Keyboard focus shows the ring.', dont: 'Ring removed.' },
      { do: 'Disabled, with the reason.', dont: 'Disabled, no reason.' },
    ],
    gaps: [
      'The focus ring is 1.7 : 1 on white. It needs 3 : 1.',
      'The link variant is read as a button, so it can’t open in a new tab.',
      'The press shrink ignores the reduced-motion setting.',
    ],
    check: [
      'Press Tab through the screen: every button shows a ring.',
      'Screen reader on: every icon-only button says what it does.',
      'Press Enter, then Space, on each button: both work.',
    ],
    forClaude: [
      'Icon-only: `aria-label="<action>"`, wrapped in `<Tooltip content="<action>">`.',
      'Inside a `<form>`: `type="button"` unless it submits (Button sets no default type).',
      'Navigation: `<a href>` or Next `<Link>`; to look like a button use `className={buttonVariants({ variant, size })}`.',
      'Disabled with a reason: `aria-describedby` pointing at the reason text.',
    ],
  },

  anatomy: {
    diagrams: [
      {
        title: 'Button',
        parts: [
          { name: 'Container', note: '8px corners. Fill or border by variant.' },
          { name: 'Left icon', note: 'Optional. 14px.' },
          { name: 'Label', note: 'Medium weight. 14px; 12px at sm.' },
          { name: 'Right icon', note: 'Optional. 14px. Often a caret.' },
        ],
      },
      {
        title: 'Icon-only',
        parts: [
          { name: 'Container', note: 'Square. 28px (icon-sm) or 32px (icon).' },
          { name: 'Icon', note: 'Needs a name and a tooltip.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Sizes',
        code: true,
        columns: ['Size', 'Height', 'Side padding', 'Label'],
        rows: [
          ['sm', '28px', '12px', '12px'],
          ['md', '32px', '16px', '14px'],
          ['lg', '40px', '20px', '14px'],
          ['icon', '32 × 32px', '—', '—'],
          ['icon-sm', '28 × 28px', '—', '—'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Corners', '8px'],
          ['Icon to label', '6px'],
          ['Label weight', 'Medium (500)'],
          ['Shadow', 'Small, on primary, destructive and christy'],
          ['Focus ring', '2px, with a 2px gap'],
          ['Disabled', '50% opacity'],
          ['Pressed', 'Shrinks to 97%'],
        ],
      },
    ],
  },
}
