### Dialog as a record window

**Suggestion:** gap list row 1 / catalogue row 70. Six products hand-build a record window (supply-chain Modal 81,
lps-pricing ~20, shaw-dealer-health Modal 20, allison ModalShell 10, baladna-ap RecordModal 9 + 3, shaw-mfg 6). Dialog
already had `title` as a node, `headerActions`, `headerContent` and `maxWidth`; it lacked a pager, pills and facts by
the title, a pinned band and a footer note. Copied from baladna-portal `src/v2/components/kit/RecordModal.tsx`.
Row 70 swaps the 520/758/971/1171/1440 width presets for the footer note, so there are no width presets (`maxWidth`).

- New opt-in convenience props: `pager` (`RecordPager`: index, count, onPrevious, onNext, previousLabel, nextLabel,
  formatPosition) with "3 of 7" at the end of the header row, hidden below 2 records; the arrows stay focusable at the
  ends (`aria-disabled`), the position is a polite live region, and with a pager the close moves into the header row
  after a divider (the corner close would sit on the Next arrow). `pills` beside the title, `meta` (13px grey facts
  row), `pinnedTop` (between header and the scrolling body), `footerNote` (left of the buttons; footer grows to fit),
  `scrollKey` (body back to the top; paging does it too). Nothing changes when they are unset.
  (`packages/design-system/src/components/Dialog.tsx`, new shared part `components/RecordPager.tsx`)
- Footer hex `#f9f9f9` / `dark:bg-zinc-950` → new token `--dialog-footer-bg` (light `#f9f9f9`, dark `var(--background)`:
  the same values, so nothing shifts). (`tokens.css`)
- `RecordPager` type exported. (`src/index.ts`)
- Docs: dialog guide (Record window options, rules, a11y, a second anatomy diagram, debt line and the hex spec row
  removed), registry props, a "Record window" overview demo. Stories: RecordWindow, Loading, Empty, Error,
  AtLastRecord, LongText. (`docs/lib/guides/dialog.ts`, `docs/app/components/demos/dialog.tsx`,
  `docs/app/(docs)/components/[slug]/demos/dialog-window-demo.tsx`, `docs/lib/component-registry.ts`,
  `storybook/stories/Dialog.stories.tsx`)

COMPONENTS.md: add Dialog prop rows: `pills` (ReactNode) status pills beside the title · `meta` (ReactNode) facts row
under the title · `pager` (RecordPager) previous / next with "3 of 7", close joins the header row · `pinnedTop`
(ReactNode) pinned between header and body · `footerNote` (ReactNode) one line left of the footer buttons ·
`scrollKey` (string | number) body back to the top when it changes.

### PageHeading: optional subtitle and actions

**Suggestion:** gap list row 2. `subtitle` was required, so every page broke the no-sub-text rule, and portals wrap
the heading to add buttons (baladna PageHead 8, lps-pricing PageTop 8, wb-services HeaderCard 4). Copied from
baladna-portal `src/components/kit/PageHead.tsx`.

- `subtitle` is optional; with none, no `<p>` renders and the lone title centres on the star. New `actions` slot at
  the end of the row; a 280px basis for the heading wraps the buttons under it on phones. Without `actions` the markup
  is exactly as before. `PageHeadingProps` exported. (`components/ui/PageHeading.tsx`, `components/ui/index.ts`)
- AiStar is still forced on every heading: left as is, listed as known debt and as an open decision.
- Docs: guide rewritten for the no-sub-text rule (subtitle only when people act on it), `actions` option and rule,
  anatomy and demos; the overview demo no longer forces a subtitle and has an `actions` knob; registry props.
  Stories: TitleOnly, WithActions, WithDisabledAction, ActionsOnAPhone, LongTextWithActions.
  (`docs/lib/guides/page-heading.ts`, `docs/app/components/demos/page-heading.tsx`,
  `docs/app/(docs)/components/[slug]/demos/page-heading-demo.tsx`, `docs/lib/component-registry.ts`,
  `storybook/stories/PageHeading.stories.tsx`)

COMPONENTS.md: Page Heading props: `subtitle` becomes optional ("Leave it out unless people act on it"); add
`actions` (ReactNode) page buttons at the end of the row, wrapping under the title below 280px.

### Record Page (new)

**Suggestion:** gap list row 6, re-scoped by catalogue row 128 (the old ReviewPage source is dead code). Case and
batch screens in the supply-chain family, shaw-dealer-health and baladna-ap each hand-build a full page for one record.
Copied from baladna-portal `src/v2/components/kit/RecordPanel.tsx` (the page shell only; its document viewer, problem
card, mail and activity lists are product content and stay local).

- `RecordPage`: back link (`<a>` with `href`, else a button) and the shared pager on top; a header `Card` (record id,
  title as the h1, facts line, pills at its end, optional small `progress` such as StepDots under a hairline); the main
  column; side panels in a named `<aside>`, 8/4 (`narrow`) or 7/5 (`wide`) from 1024px, sticky at `stickyTop` and
  scrolling inside when taller than the window. `fillHeightOffset` fills the window instead, each column scrolling on
  its own. `isLoading` shows placeholders and marks the page busy. The portal's Escape-leaves-the-page is not ported.
  (`components/ui/RecordPage.tsx`, `components/ui/index.ts`)
- Docs: registry entry, guide (Guidelines, Accessibility, Anatomy), demos and overview demo; registered in
  `guides/index.ts`, `demos/index.ts` and the `[slug]/page.tsx` demo map. Story with Default, Loading, Empty,
  NeedsAction, AtLastRecord, WithoutPager, LongText, WideSide, FillsTheWindow.
  (`docs/lib/guides/record-page.ts`, `docs/app/components/demos/record-page.tsx`,
  `docs/app/(docs)/components/[slug]/demos/record-page-demo.tsx`, `storybook/stories/RecordPage.stories.tsx`)

COMPONENTS.md: ### Record Page — **Import:** `import { RecordPage } from '@navanta-ai/design-system'` (Layout). A full
page for one record opened from a list: a back link and the pager ("3 of 7", 28px arrows, hidden below 2) on top; a
flat header card (16px padding, 12px corners) with the record id (12px grey), the title (h1, 18px/26px semibold), a
wrapping facts line (13px grey, tabular) and the pills at its end, and an optional small progress bar under a hairline;
the main column under it (12px gaps; a StatusStepper goes first); side panels in an `<aside>` named by `asideLabel`
(default "Details"), 8/4 or 7/5 from 1024px with 16px between, sticky 24px from the top and scrolling inside when
taller than the window. `fillHeightOffset` fills the window less that many px, each column scrolling on its own.
Under 1024px it is one column, side panels last. Props: `title`, `recordId`, `meta`, `pills`, `progress`, `back`
({ label, href?, onClick? }), `pager` (RecordPager), `children`, `aside`, `asideLabel`, `asideWidth`
('narrow' | 'wide'), `stickyTop` (24), `fillHeightOffset`, `isLoading`, `loadingLabel`.

### Open a record panel from the URL

**Suggestion:** gap list row 18 / catalogue row 72. DetailPanelShell is controlled `open` only, so agent-portal
(useUrlPanel 12, useTabParam 10) and shaw-mfg (DrillLink 13) each keep panel state in the address by hand, with
`next/navigation`. Copied from Navanta Agent Portal `src/components/shared/useUrlPanel.ts` and `useTabParam.ts`,
rebuilt on URLSearchParams + history + popstate (no `next/*`).

- `useUrlPanel({ param = 'panel', clearOnClose })` → `{ id, isOpen, open, close }` for `?panel=<id>`. Opening from
  closed pushes a history entry (Back closes the panel); paging to another record replaces it; closing pops the entry
  it pushed, or just removes the parameters for a panel opened from a link. `useUrlPanelByKind(kinds)` → `{ kind, id,
  … }` for the reference's `?panel=<kind>&<kind>=<id>`. `useTabParam(defaultTab, param = 'tab')` → `[tab, setTab]`,
  replacing the entry and leaving the default tab out. One shared store (popstate + an own event), so the hooks see
  each other's writes; SSR reads as closed. A router push on the same page (a Next `<Link href="?panel=…">`) fires no
  popstate: the hooks also listen to the Navigation API's `currententrychange` where the browser has it; elsewhere
  open with `open` (noted as debt in the guide). (`components/ui/panel/useUrlPanel.ts`, `components/ui/panel/index.ts`)
- Docs: an "Open from the address" options table, two rules and a forClaude line in the detail-panel guide; one line
  in the registry description. Story: DetailPanelShell / OpenFromTheAddress (prints the query string).
  (`docs/lib/guides/detail-panel.ts`, `docs/lib/component-registry.ts`, `storybook/stories/DetailPanelShell.stories.tsx`)

COMPONENTS.md: under Detail Panel, add: "Open from the address: `useUrlPanel()` keeps the open record in `?panel=<id>`
(Back closes it), `useUrlPanelByKind(kinds)` uses `?panel=<kind>&<kind>=<id>`, `useTabParam(defaultTab)` keeps the
tab in `?tab=`. Plain history API, no router import."
