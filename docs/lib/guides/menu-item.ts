import type { ComponentDocs } from '../component-guides'

// MenuItem / MenuItemRadio / MenuSeparator: 0 portal uses (Dec 2026). Looks: default (lead + title +
// description) and option (check column). Radio check is iris #59349c.
export const menuItem: ComponentDocs = {
  guide: {
    useFor: ['Rows in a menu: a profile menu, a row’s “more” menu, a pick-one list in a Popover.'],
    avoid: [
      { when: 'A form choice', use: 'Select', slug: 'select', source: 'proposed' },
      { when: 'Links in the side bar', use: 'Side Nav', slug: 'side-nav', source: 'proposed' },
    ],
    options: [{ title: 'Look', rows: [
      { value: 'default', when: 'Actions with an icon or avatar.', source: 'code' },
      { value: 'option', when: 'Pick one; check column on the left.', source: 'code' },
    ] }],
    rules: [
      { text: 'Put rows in a `role="menu"` container, like a Popover.', source: 'code' },
      { text: 'Pick-one rows use `MenuItemRadio`.', source: 'code' },
      { text: 'Titles start with a verb for actions: “Duplicate”.', source: 'proposed' },
      { text: 'Group with `MenuSeparator`; risky actions last.', source: 'proposed' },
    ],
    doDont: [{ do: 'Short verbs, risky last.', dont: 'Delete first.' }],
    debt: ['No arrow keys between rows; Tab only.'],
    related: ['popover', 'select', 'side-nav'],
  },
  a11y: {
    builtIn: ['Rows are menu items; radio rows say checked.', 'The check is shown, not only colour.'],
    yourJob: ['Wrap rows in `role="menu"` with a name.', 'Add arrow keys if the menu is long.'],
    specs: [
      { item: 'Title', spec: '14px' },
      { item: 'Description', spec: '12px medium' },
      { item: 'Row', spec: '6 × 8px padding, 6px corners' },
      { item: 'Check', spec: 'Iris' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves row to row.' }, { key: 'Enter / Space', does: 'Runs it.' }],
    screenReader: [
      { when: 'Action row', reads: '“Duplicate, menu item”', ok: true },
      { when: 'Radio row', reads: '“Week, menu item radio, checked”', ok: true },
    ],
    doDont: [{ do: 'Check shows the pick.', dont: 'Colour shows the pick.' }],
    gaps: ['No arrow keys between rows.'],
    check: ['Tab through the menu; Enter runs a row.', 'Screen reader on: radio rows say checked.'],
    forClaude: ['`<div role="menu" aria-label="Row actions"><MenuItem title="Duplicate" onClick={…} /><MenuSeparator /><MenuItem title="Delete" /></div>`.'],
  },
  anatomy: {
    diagrams: [{ title: 'Menu Item', parts: [
      { name: 'Lead', note: '16px icon or an avatar.' },
      { name: 'Title', note: '14px.' },
      { name: 'Description', note: '12px, 500.' },
    ] }],
    specs: [{ title: 'Looks', columns: ['Look', 'Padding', 'Gap', 'Hover'], rows: [['default', '6 × 8px', '10px', '`--sidebar-hover-bg`'], ['option', '6 × 10px', '8px', '`--surface-hover`']] }],
  },
}
