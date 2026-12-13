import type { ComponentDocs } from '../component-guides'

// 32 DetailPanelShells across 5 portals (Dec 2026). Slides in from the right, 16px from the edges,
// 16px corners, 40% backdrop, portalled. No dialog role, no Escape, no focus move; the close button
// has no name; the title is a span, not a heading. URL hooks (Dec 2026): useUrlPanel (?panel=<id>; open
// pushes a history entry, paging replaces it, close pops it), useUrlPanelByKind (?panel=<kind>&<kind>=<id>),
// useTabParam (?tab=, replace, default tab left out). Plain history + popstate, no router import.
export const detailPanel: ComponentDocs = {
  guide: {
    useFor: ['Details of one row, opened from a list or table, without leaving the page.'],
    avoid: [
      { when: 'A decision that blocks the page', use: 'Dialog', slug: 'dialog', source: 'proposed' },
      { when: 'A list beside its details, always shown', use: 'Two Pane Layout', slug: 'two-pane-layout', source: 'proposed' },
    ],
    options: [{ title: 'Open from the address', rows: [
      { value: 'useUrlPanel()', when: 'The open record lives in “?panel=PO-4502”. A link or a reload opens it; Back closes it.', source: 'code' },
      { value: 'useUrlPanelByKind(kinds)', when: 'Several kinds share one panel: “?panel=order&order=PO-4502”.', source: 'code' },
      { value: 'useTabParam(defaultTab)', when: 'The panel’s or page’s tab lives in “?tab=history”. The default tab leaves it out.', source: 'code' },
    ] }],
    rules: [
      { text: 'Title is the record’s name; subtitle its id or status.', source: 'proposed' },
      { text: 'Main actions go in the footer.', source: 'code' },
      { text: 'Status goes in `statusRow`, under the title.', source: 'code' },
      { text: 'One panel at a time.', source: 'proposed' },
      { text: 'Lists that open records keep the open one in the address, so it can be shared.', source: 'proposed' },
      { text: 'Pass the panel’s tab parameter to `clearOnClose`, so closing clears it.', source: 'code' },
    ],
    doDont: [{ do: 'Name and status on top.', dont: 'Actions spread through the body.' }],
    debt: ['A router link to “?panel=” on the same page opens the panel only in browsers with the Navigation API. Use `open`.', 'Not a dialog for screen readers.', 'Escape doesn’t close it.', 'Focus doesn’t move into it.', 'The close button has no name.', 'The title isn’t a heading.'],
    replaces: [{ portal: 'Shaw dealer · every page', built: 'SideDrawer (cart, chat history)', fix: '`DetailPanelShell`.', source: 'code' }],
    related: ['dialog', 'two-pane-layout', 'record-page', 'panel-info-grid'],
  },
  a11y: {
    builtIn: ['Body scrolls; header and footer stay.', 'A link to the full page, when `externalHref` is set.'],
    yourJob: ['Move focus in on open and back on close.', 'Close on Escape.', 'Until fixed, know the close button is read as just “button”.'],
    specs: [
      { item: 'Width', spec: '400px (`width`)' },
      { item: 'Gap', spec: '16px top and bottom, 24px right' },
      { item: 'Corners', spec: '16px' },
      { item: 'Backdrop', spec: 'Black, 40%' },
      { item: 'Motion', spec: 'Slides in 250ms' },
    ],
    keyboard: [{ key: 'Tab', does: 'Today: may go behind the panel.' }, { key: 'Escape', does: 'Today: nothing.' }],
    screenReader: [
      { when: 'Opened', reads: 'Nothing. Focus stays in the list', ok: false },
      { when: 'Close', reads: '“button”. No name', ok: false },
    ],
    doDont: [{ do: 'Actions in the footer.', dont: 'Actions mixed into the body.' }],
    gaps: ['No dialog role or name.', 'No Escape, no focus move.', 'Close button has no name.', 'Slide ignores reduced motion.'],
    check: ['Open it from the keyboard: focus should be inside.', 'Escape should close it.'],
    forClaude: [
      '`<DetailPanelShell open={o} onClose={close} title="PO 4502" subtitle="Globex" footer={…}>…</DetailPanelShell>`.',
      'Until fixed: focus the panel heading on open.',
      'From the address: `const panel = useUrlPanel({ clearOnClose: ["tab"] })`, `const [tab, setTab] = useTabParam("summary")`, then `<DetailPanelShell open={panel.isOpen} onClose={panel.close} title={lastOpenId}>` (keep the last `panel.id`: it is null while the panel slides out) and `panel.open(row.id)` from the list. No `next/*` needed; the hooks’ writes reach Next.js `useSearchParams`.',
      'Open panels with `panel.open(id)`. A router link to `?panel=` on the same page is only picked up where the browser has the Navigation API.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Detail Panel', parts: [
      { name: 'Header', note: 'Title, subtitle, actions, close.' },
      { name: 'Body', note: 'Scrolls.' },
      { name: 'Footer', note: 'Sticky actions.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Width', '400px default'], ['Inset', '16px top/bottom, 24px right'], ['Corners', '16px'], ['Shadow', '`--shadow-sm`']] }],
  },
}
