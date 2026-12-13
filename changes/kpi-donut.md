### KPI cards: whole card opens, info beside the value, AI-attributed look

**Suggestion:** Portals make the whole KPI card clickable by hand (Shaw mfg spreads `linkProps` on 5+ cards; Allison's
DashboardKpis), put help beside the number, and mark agent figures with a lavender card (W&B KpiCard
`irisAttributed`, 6 uses). The DS cards could only make the value a link, kept the info icon by the title, and the
info icon's tooltip couldn't be opened by keyboard.

- `KpiStatCard` and `KpiBreakdownCard` (both densities) take four new optional props, all off by default
  (`KpiFigureOptions`):
  - `onOpen` — the whole card opens. A full-card `<button>` sits under the content, named "title: value" and
    described by the detail line; pointer, hover shadow, 2px `--foreground` focus ring round the card. Inner
    controls (info icon, `onValueClick`, `headerAside`, `valueSlot`) stay on top with their own clicks. A loading
    card doesn't open.
  - `href` — the same, as a real `<a href>`; `onOpen` runs first so an app can `preventDefault()` and route itself.
  - `infoPlacement: 'title' | 'value'` — the info icon beside the value.
  - `isAiAttributed` — `AiStar` (named "AI") before the title, an `--ai-surface` → `--card` wash and an
    `--ai-border` edge (inset ring on the default card, the border on the compact card).
- Fix: the info icon with a tooltip string is now a `<button>` (24px target) named "About <title>" and described by
  the tooltip text, so Tab reaches it, focus shows the tooltip and a screen reader reads it. Its clicks and
  Enter/Space stop at the icon, so they never open a clickable card around it. Applies to `KpiProgressCard` too.
- New type `KpiInfoPlacement` exported.
- Files: `packages/design-system/src/components/KPI.tsx`, `packages/design-system/src/styles.css`
  (`.ds-kpi-card__open`, `.ds-kpi-card--openable`), `packages/design-system/src/index.ts`,
  `storybook/stories/KpiStatCard.stories.tsx`, `storybook/stories/KpiBreakdownCard.stories.tsx`,
  `docs/lib/guides/kpi.ts` (options, rules, debt and gap removed, a11y), `docs/app/components/demos/kpi.tsx`,
  `docs/app/(docs)/components/[slug]/demos/kpi-demo.tsx`, `docs/lib/component-registry.ts`.
