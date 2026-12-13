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
    `--ai-border` edge (inset ring on the default card, the border on the compact card). On a card that opens,
    the star ("AI") is part of the card's description too.
- Fix: the info icon with a tooltip string is now a `<button>` (24px target) named "About <title>" and described by
  the tooltip text, so Tab reaches it, focus shows the tooltip and a screen reader reads it. Its clicks and
  Enter/Space stop at the icon, so they never open a clickable card around it. Applies to `KpiProgressCard` too.
- New type `KpiInfoPlacement` exported.
- Files: `packages/design-system/src/components/KPI.tsx`, `packages/design-system/src/styles.css`
  (`.ds-kpi-card__open`, `.ds-kpi-card--openable`), `packages/design-system/src/index.ts`,
  `storybook/stories/KpiStatCard.stories.tsx`, `storybook/stories/KpiBreakdownCard.stories.tsx`,
  `docs/lib/guides/kpi.ts` (options, rules, debt and gap removed, a11y), `docs/app/components/demos/kpi.tsx`,
  `docs/app/(docs)/components/[slug]/demos/kpi-demo.tsx`, `docs/lib/component-registry.ts`.

### Donut chart (`ChartDonut`), new in the chart set

**Suggestion:** The agent portal hand-builds a part-to-whole ring (`DonutChart` with `LegendRow`; the supply-chain
console carries the same file), and the chart set (`/charts`) had bars and lines but no donut.

- New `ChartDonut` in `@navanta-ai/design-system/charts`, on recharts `PieChart` like the other charts:
  slices clockwise from twelve o'clock, 2° apart with round ends; a centre figure (the whole by default,
  `centerValue` / `centerLabel`); a legend that shows each part's value (`legendValue`: value, share or "18/40")
  under the ring or beside it (`legendPosition`); `total` above the sum draws the rest as a `--chart-grid` track;
  `arc` opens the ring (the agent portal's three-quarter look is `arc={0.75}`); `isLoading`, `isAnimated`
  (reduced motion respected), `size`, `thickness`. Empty data draws a grey ring and 0; negative values count as 0.
- Accessible: the ring is one `role="img"` named "<title>. <centre figure> <centre label>"; the legend is an HTML
  list with the values; `showLegend={false}` keeps that list visually hidden. No tab stop, no tooltip.
- `ChartLegend` (opt-in, backward compatible): `ChartLegendItem.value` (a figure after the label),
  `direction: ChartLegendDirection.Column` (one per line, value at the end), and a `ChartLegendShape.Dot` swatch.
- `chart-layers.tsx`: `VISUALLY_HIDDEN` is now exported for the chart files.
- Files: `packages/design-system/src/charts/ChartDonut.tsx`, `charts/ChartLegend.tsx`, `charts/chart-layers.tsx`,
  `charts/index.ts`, `storybook/stories/ChartDonut.stories.tsx`, `storybook/stories/ChartLegend.stories.tsx`,
  `docs/lib/guides/donut-chart.ts`, `docs/lib/guides/index.ts`, `docs/app/components/demos/donut-chart.tsx`,
  `docs/app/components/demos/index.ts`, `docs/app/(docs)/components/[slug]/demos/donut-chart-demo.tsx`,
  `docs/app/(docs)/components/[slug]/page.tsx` (demoMap), `docs/lib/component-registry.ts`,
  `docs/app/components/sidebar.tsx` (icon).
- Docs: `ComponentMeta.importPath` (optional) so the AI files (`docs/lib/llms.ts`) print
  `import { ChartDonut } from '@navanta-ai/design-system/charts'` instead of the main entry.

COMPONENTS.md: **Donut Chart** — `import { ChartDonut } from '@navanta-ai/design-system/charts'` (needs recharts).
A part-to-whole ring: `slices` (key, label, value, fill) clockwise from twelve o'clock, a centre figure (the whole,
or `centerValue`, with an optional `centerLabel`) and a legend that gives each part's value (`legendValue`
'value' | 'share' | 'of-total'; `legendPosition` 'bottom' | 'right' | 'left'; `showLegend`). `total` above the sum
greys the rest of the ring; `arc` (0.25–1) opens it at the upper left; `size` / `thickness` default 168 / 18;
`isLoading`, `isAnimated`. The ring is one image named by `title` and the centre figure; the legend is a list, kept
for screen readers when hidden.
