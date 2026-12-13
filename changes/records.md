# ds-nav/records

### Copy button

**Suggestion:** gap list row 7. Four portals hand-build a copy icon (W&B `CopyIcon` ×8, supply-chain `CopyValue`,
dealer-health and Baladna record cards). The DS had one, private, inside the compound `Table` id cell, named only
"Copy", with a 1.2 s tick, no focus ring, a timer left running on unmount, and clicks that reached the row.

- New `CopyButton` (`value`, `label?`, `size?: 'sm' | 'md'`, `onCopy?`, plus button attributes). Named after what it
  copies ("Copy order number", then "Order number copied"; the value itself when no `label`). Tick for 1.5 s, only
  after the clipboard write succeeds. `stopPropagation`, timer cleared on unmount, 2px focus ring, polite
  `role="status"` region for the "copied" read-out, colour fade off under reduced motion. Core tokens only
  (`text-muted-foreground`, `text-foreground`, `--success`). 20px hit area with `-mx-1`, so the id cell keeps its width.
  (`packages/design-system/src/components/CopyButton.tsx`, export in `src/index.ts`)
- The compound `Table` id cell now uses it; its private copy is gone. (`packages/design-system/src/components/Table.tsx`)
- Story `storybook/stories/CopyButton.stories.tsx`; docs guide `docs/lib/guides/copy-button.ts`, demos
  `docs/app/components/demos/copy-button.tsx`, overview `docs/app/(docs)/components/[slug]/demos/copy-button-demo.tsx`,
  registry entry, both index files and the page's demo map.

COMPONENTS.md: ### Copy Button — `import { CopyButton } from '@navanta-ai/design-system'` (Data Display). A small icon
button that copies `value` and shows a green tick for 1.5 s. Named "Copy <label>" (or "Copy <value>"), then
"<Label> copied", read out by a polite status region. A click does not reach the row around it. Props: `value`
(string), `label?` (what the value is, in a few words), `size?` (`'sm'` 12px icon, default; `'md'` 14px), `onCopy?`
(after the write succeeds), and button attributes.

### Record fact rows (PanelInfoGrid `layout="stacked"`)

**Suggestion:** gap list row 4. The supply-chain family (RecordCard `Field`, 15 importers), dealer health and shaw-mfg
(`DetailGrid`) and Baladna (RecordCard `Field`) all hand-build label-over-value fact grids with a copy button, a source
line, a link and a danger tone. The DS `InfoRow` was only a type, value beside label, so "use InfoRow" had no drop-in.
Built on `PanelInfoGrid` (reuse first: `InfoRow` already had icon, link and href; `SpecList`'s tuple rows can't take
per-row options without a breaking type change).

- `PanelInfoGrid` takes `layout?: 'inline' | 'stacked'` (default `inline`, unchanged DOM) and `columns?: 1 | 2 | 3 | 4`
  (stacked only, default 2). Stacked is a `<dl>` grid on the same raised box: label 13px grey with its icon, value 14px
  medium that wraps in its column, 24px across / 16px down, 16px padding.
- `InfoRow` gains `copyValue?` (a `CopyButton` md after the value, named after the label: "Copy order number"),
  `source?` (one 12px grey truncated line under the value), `tone?: 'default' | 'danger'` (`--pill-danger-fg`) and
  `onSelect?` (the value becomes a `TextLinkButton`). They work in both layouts; a side-by-side row without them renders
  exactly as before. Stacked links use `--text-link`; side-by-side keeps its existing accent colour.
- New type exports: `PanelInfoGridProps`, `InfoGridLayout`, `InfoGridColumns`, `InfoRowTone`.
  (`packages/design-system/src/components/ui/panel/PanelInfoGrid.tsx`, `ui/panel/index.ts`)
- Stories `Stacked`, `StackedFourColumns`, `StackedLongText`, `InlineWithCopyAndSource`
  (`storybook/stories/PanelInfoGrid.stories.tsx`). Guide: layout options, four rules, a second Do/Don't, a Stacked
  anatomy diagram and table, a11y rows; the "not a list" debt line now names the side-by-side layout only; replaces
  rows for the supply-chain demo, shaw-mfg and Baladna. Registry props, overview demo.
  (`docs/lib/guides/panel-info-grid.ts`, `docs/app/components/demos/panel-info-grid.tsx`,
  `docs/app/(docs)/components/[slug]/demos/panel-info-grid-demo.tsx`, `docs/lib/component-registry.ts`)

COMPONENTS.md: under ### Panel Info Grid, add to the description: "`layout="stacked"` puts each label over its value in a
`<dl>` grid of `columns` (1–4, default 2); rows may take `copyValue` (a copy button named after the label), `source` (a
12px grey line under the value), `tone: 'danger'` and `onSelect` (the value opens where the fact is detailed)", and
add prop rows: `layout` (`'inline' | 'stacked'`, `'inline'`), `columns` (`1 | 2 | 3 | 4`, `2`, stacked only).

### Pagination range label

**Suggestion:** gap list row 25. The supply-chain family hand-builds `PagerRange` (8 uses) because `Pagination` has no
"1–10 of 15". `TableShell` already printed one in its footer, from its own inline maths.

- `Pagination` takes `showRange?: boolean` (default false): "21–40 of 312" on the left (14px, 16px at `lg`, tabular
  figures, `text-foreground`), pages on the right, in an `aria-live="polite"` span inside the nav. Like the pages, it
  hides when everything fits on one page. (`packages/design-system/src/components/Pagination.tsx`)
- New helpers `getPageRange(page, pageSize, total)` and `formatPageRange(...)`, exported from `src/index.ts`.
  `TableShell`'s footer now calls `formatPageRange`; its text is unchanged.
  (`packages/design-system/src/components/ui/TableShell.tsx`: 1 import, 2 lines removed, 1 line changed)
- Stories `WithRange`, `WithRangeLastPage`, `WithRangeSmall`, `WithRangeLargeTotal`, `WithRangeOnePage`. Guide: the
  "show the range" and "hide at one page" rules are now `code`, PagerRange replace row points at `showRange`, a
  Range anatomy part and column, a11y read-out rows; the demos use the prop instead of a hand-built range. Registry
  prop and knob; the overview demo takes the knob.
  (`storybook/stories/Pagination.stories.tsx`, `docs/lib/guides/pagination.ts`, `docs/app/components/demos/pagination.tsx`,
  `docs/app/(docs)/components/[slug]/demos/pagination-demo.tsx`, `docs/lib/component-registry.ts`)

COMPONENTS.md: under ### Pagination, add a prop row `showRange` (`boolean`, `false`): "21–40 of 312" on the left,
pages on the right, read out on page change; and a line: `formatPageRange(page, pageSize, total)` gives the same text
(TableShell's footer uses it).

### Avatar tone from a name

**Suggestion:** gap list row 24. The supply-chain family's `PartyAvatar` (29 uses) hashes a company name into one of
ten hand-typed hex pairs and forces them onto `Avatar` with a CSS override. `Avatar` already takes `tone`, but the DS had
no tone set and no way to pick one from a name.

- New tokens, light and dark: `--avatar-tone-{blue,sky,cyan,teal,green,amber,orange,slate}-bg` / `-fg` (100 fill /
  800 ink; 900-950 fill / 200 ink in dark). No purple (brand = AI only) and no red (red = needs action).
  (`packages/design-system/src/tokens.css`)
- The contrast check now covers the eight pairs; all pass 4.5:1 in both modes. (`scripts/check-token-contrast.mjs`,
  outside this branch's list: 8 lines added to `PAIRS`)
- New `avatarToneFromName(name)`: trims and lowercases the name, hashes it (FNV-1a with a final mix, so the eight tones
  spread evenly) and returns an `AvatarTone` of token `var()`s. Also `avatarTones` (the set) and `AVATAR_TONE_NAMES` /
  `AvatarToneName`. No "·" split: callers pass the company part. (`packages/design-system/src/components/Avatar.tsx`,
  exports in `src/index.ts`)
- Stories `ToneFromName`, `ToneSet`, `ToneFromLongName` (`storybook/stories/Avatar.stories.tsx`). Avatar guide (inline in
  `docs/lib/component-guides.ts`): a `tone={avatarToneFromName(name)}` option and rule, PartyAvatar replace row,
  `forClaude` line, anatomy detail. Registry row; a "Tone from a name" section in the overview demo
  (`docs/app/(docs)/components/[slug]/demos/avatar-demo.tsx`).

COMPONENTS.md: under ### Avatar, add: "`tone={avatarToneFromName(name)}` gives a name the same colour everywhere, from
eight token pairs (`--avatar-tone-<hue>-bg` / `-fg`, light and dark): blue, sky, cyan, teal, green, amber, orange,
slate. `avatarTones` holds the set."

### Money

**Suggestion:** gap list row 26. Baladna AP hand-builds `Money` (6 + 2 uses): lists there mix currencies whose amounts
differ by 25×, so the code needs its own shape to read as the currency, not part of the number.

- New `Money` (`amount: number | string | null`, `currency?`, `fractionDigits?`, `locale?` default `'en-US'`,
  `size?: 'sm' | 'md' | 'lg'` 12/14/16px, `weight?: 'regular' | 'medium' | 'semibold'`, `isLoading?`, `emptyLabel?`,
  `loadingLabel?`). The figure in tabular numerals, then the ISO code in an outlined 11px/600 grey tag (18px tall, 16
  at `sm`), 6px apart. A string amount may carry its code first or last ("EUR 4,980.50"). Empty shows a grey dash read
  as "No amount"; loading a pulsing bar (`motion-safe`) read as "Loading amount". Colour is inherited; the tag stays
  grey. Core tokens only (`border-border`, `text-muted-foreground`, `bg-muted`).
  (`packages/design-system/src/components/Money.tsx`, export in `src/index.ts`)
- Not shared with `KPI.tsx`: its split raises a leading symbol ($ € £ ₹) at 15px on a hero figure; Money splits an ISO
  code into a tag. `KPI.tsx` is also another builder's file. `MoneyText` (an amount inside a sentence) stays in Baladna.
- Story `storybook/stories/Money.stories.tsx`; guide `docs/lib/guides/money.ts`, demos `docs/app/components/demos/money.tsx`,
  overview `docs/app/(docs)/components/[slug]/demos/money-demo.tsx`, registry entry, both index files, page demo map.

COMPONENTS.md: ### Money — `import { Money } from '@navanta-ai/design-system'` (Data Display). An amount as tables and
records show it: the figure in tabular numerals, then the ISO currency code in a small outlined grey tag. Props: `amount`
(number, or a formatted string that may carry its code: "EUR 4,980.50"; `null` / `''` shows a dash read as "No amount"),
`currency?` (the code), `fractionDigits?` (default 0 for whole numbers, else 2; set it in a column), `locale?`
(`'en-US'`), `size?` (`'sm'` 12px, `'md'` 14px default, `'lg'` 16px), `weight?` (`'regular'` default, `'medium'`,
`'semibold'`), `isLoading?`, `emptyLabel?`, `loadingLabel?`. Colour comes from the parent; the tag stays grey.

### Product cell

**Suggestion:** gap list row 23. The supply-chain family's `ProductCell` (14 uses) is the agreed item column: thumbnail,
the code as the link, the name under it. The DS had only `TwoLineCell` (title and subtitle, no picture or link).

- New `ProductCell` (`code`, `name?`, `thumbnail?`, `imageSrc?`, `href?`, `onOpen?`, `isLoading?`, `loadingLabel?`), built
  on `TwoLineCell` (truncated) and the `TextLinkButton` link style. 32px thumbnail with 8px corners and 10px gap: your
  own mark (`thumbnail`, e.g. the portal's drawn swatch, which stays local), or a photo (`imageSrc`, `alt=""`) that falls
  back to a package icon if it fails, also when it failed before hydration. `href` alone is a plain `<a>` (no
  `next/link`); `onOpen` alone is a `TextLinkButton`; both: a click opens in place and a cmd/ctrl/shift/alt-click follows
  the link. Clicks on the code stop propagation. Loading draws placeholder blocks (`motion-safe` pulse) with
  `aria-busy` and "Loading item".
  (`packages/design-system/src/components/ProductCell.tsx`, export in `src/index.ts`)
- Story `storybook/stories/ProductCell.stories.tsx` (default, photo, photo fails, link only, not a link, code only,
  loading, long text, inside a clickable row); guide `docs/lib/guides/product-cell.ts`, demos
  `docs/app/components/demos/product-cell.tsx`, overview `docs/app/(docs)/components/[slug]/demos/product-cell-demo.tsx`,
  registry entry, both index files, page demo map.

COMPONENTS.md: ### Product Cell — `import { ProductCell } from '@navanta-ai/design-system'` (Data Display). An item as a
table draws it: a 32px thumbnail, the code (14/500, tabular) as the link and the name under it (12px grey), both cut
with "…". Props: `code`, `name?`, `thumbnail?` (your own 32px mark; wins), `imageSrc?` (a photo; a package icon if it
fails), `href?` (plain `<a>`), `onOpen?` (opens in place; with `href`, modifier-clicks follow the link), `isLoading?`,
`loadingLabel?`. Clicks on the code don't reach the row.
