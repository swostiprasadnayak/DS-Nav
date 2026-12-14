# Design System — Change Log & Decisions

A running record of changes made to `@navanta-ai/design-system`, paired with the
user guidance / suggestions that drove each one. Newest session at the top.

> Convention: every entry notes **what changed**, **why** (the suggestion), and **where**
> (file). Standards distilled from these are promoted into [CLAUDE.md](./CLAUDE.md).

---

## Unreleased

### AI colour tokens

**Suggestion:** "pull all new components from supply chain demos and other projects". Portals copy the AI lavender
(`#f3ecfe`, `#ebdfff`) and iris ink (`#59349c`) by hand (wb-services ~40 lines, allison-procurement, shaw-dealer-health,
the supply-chain bands). The components coming over next need one name for them.

- New tokens, light and dark: `--ai-surface`, `--ai-surface-strong`, `--ai-ink`, `--ai-border`, and the pill pair
  `--pill-ai-bg` / `--pill-ai-fg`. Use only for agent / AI content. (`packages/design-system/src/tokens.css`)
- The contrast check now also covers the AI pairs. (`scripts/check-token-contrast.mjs`)

### AI hex out of DS parts

**Suggestion:** gap list row 8. The AI tokens are in, but DS parts still drew the AI lavender and iris from hand-copied
hex (band fallbacks, the chat's iris variables, the response cards' token map, the menu's radio check), so they did not
follow the tokens or lift in dark.

- AiRecommendationBand hooks now fall back to tokens: fill `--ai-surface`, footer gradient `--ai-surface` to
  `--ai-surface-strong`, caption `--ai-ink`, heading `--foreground` (was `#181a1b`, unreadable once the fill flips in
  dark). The four `--ai-recommendation-band-*` hooks stay. (`packages/design-system/src/styles.css`)
- The chat's portal variables `--color-iris-100` and `-800` now point at `--ai-surface` and `--ai-ink`, in light and
  dark. The chart-linked ones (50, 300, 500, 600, 700) are unchanged; 200, 400 and 950 keep their portal hex: 200 and
  950 are bright stops in the mascot's swirl that must stay bright in dark, 400 is the focus ring, and no token means
  the same. (`components/ui/agent/agent-chat.css`)
- Response cards' token map: `T.ai` → `--ai-ink`, `T.aiWash` → `--ai-surface`, `T.aiBorder` → `--ai-border`, `T.aiMark`
  keeps the chart iris without a hex fallback; the header comment no longer lists hex.
  (`components/ui/agent/responses/shared.tsx`)
- MenuItemRadio's check: `var(--ai-ink)` (same colour in light, lifts in dark). (`components/MenuItem.tsx`)
- Band doc comment names the tokens, not hex. (`components/AiRecommendationBand.tsx`)
- Knock-on, untouched files: the lead tile's wash (`.ds-kpi-figure-tile--lead`, iris-100) and the chat panel's
  `AI_TEXT` (iris-800) read the remapped variables, so they now follow the AI tokens (agent ink `#492a7e` → `#59349c`
  in light).

### AI band: "Why?" reasons, hold and quiet tones, Undo

**Suggestion:** gap list row 11, catalogue row 79. The portals' agent bands show the reasons behind a toggle
("Why? · N signals"), turn the action band red when it waits on someone else and grey when nothing is asked, and offer
Undo once the move is made. The DS band had none of these.

- AiRecommendationBand, all opt-in: `reasons` (a "Why? · N reasons" toggle after the title, a button with
  `aria-expanded` / `aria-controls`; the list shows under the summary), `reasonsLabel`, `defaultReasonsOpen`;
  `tone` = `ask` (default, unchanged) | `hold` (footer `--pill-danger-bg`, caption `--pill-danger-fg`, 7.2:1) |
  `quiet` (`--muted`, `--muted-foreground`); `onUndo` / `undoLabel` (once `isDecided`, an outline Undo takes the
  confirm's place). New type `AiRecommendationBandTone`.
  (`packages/design-system/src/components/AiRecommendationBand.tsx`, `src/styles.css`, `src/index.ts`)
- "value → next" facts already exist: `KpiBreakdownCard density="compact"` with `valueNext` and
  `valueNextColor="var(--ai-ink)"`. Documented and shown in a story; no new part.
- The caret on "Why?" turns in 150ms and stops under reduced motion.
- Stories: WithReasons, ReasonsOpen, ReasonsWithoutSummary, NextFigures, HoldTone, QuietTone, DecidedWithUndo, LongText;
  the facts' border now uses `--ai-border`. (`storybook/stories/AiRecommendationBand.stories.tsx`)
- Docs: guide gains tone and parts options, three rules, a Do/Don't pair (reasons behind "Why?"), a11y lines for the
  toggle, anatomy parts "Why?" and "Reasons"; registry props and theme-hook line updated (no hex).
  (`docs/lib/guides/ai-recommendation-band.ts`, `docs/app/components/demos/ai-recommendation-band.tsx`,
  `docs/lib/component-registry.ts`)
  `tone ('ask' | 'hold' | 'quiet', default 'ask')` and `onUndo / undoLabel`, and replace the theme-hooks line with:
  "Theme hooks over the AI tokens: `--ai-recommendation-band-background` (`--ai-surface`),
  `--ai-recommendation-band-footer-background` (`--ai-surface` to `--ai-surface-strong`),
  `--ai-recommendation-band-caption-color` (`--ai-ink`), `--ai-recommendation-band-heading-color` (`--foreground`)."

### Pill AI tone

**Suggestion:** gap list row 16. Baladna's StatusPill and the supply-chain tags have an AI tone the DS Pill lacked, and
the agent cards' AgentStatusChip drew its own AI look.

- Pill `variant="ai"`: `--pill-ai-bg` / `--pill-ai-fg` (7.6:1 light, 11:1 dark). For what the agent did or said, never
  a status. (`packages/design-system/src/components/Pill.tsx`)
- AgentStatusChip `tone="ai"` (and `TONE.ai`, so AgentFactCard's AI icon tile) uses the same pair: one AI chip look.
  (`components/ui/agent/responses/shared.tsx`)
- Stories: AI, and AI in AllVariants. (`storybook/stories/Pill.stories.tsx`)
- Docs: variant row, Baladna replace line, "six colours", anatomy part and sixth pill; registry type, description and
  the playground's variant knob; `ai` in the playground's variant groups. (`docs/lib/guides/pill.ts`,
  `docs/app/components/demos/pill.tsx`, `docs/lib/component-registry.ts`,
  `docs/app/(docs)/components/[slug]/demos/pill-demo.tsx`)
  description "Semantic tone — blue / red / amber / grey / green; ai = lavender, for agent content, never a status."

### Overline label style

**Suggestion:** gap list row 21, review finding 5. The portals each define an upper-case section label (SectionLabel,
`.type-overline`); the DS had none, and two agent cards drew their own at different sizes.

- Tokens (theme-free, no colour): `--type-overline: 11px`, `--type-overline-line-height: 16px`,
  `--type-overline-weight: 600`, `--type-overline-tracking: 0.05em`. (`packages/design-system/src/tokens.css`)
- Class `.ds-overline`: the tokens, upper case, `--muted-foreground`. (`src/styles.css`)
- Adopted in AgentArtifactCard's kicker (tracking 0.025em → 0.05em) and AgentCitationChips' "Sources" label
  (10px/500 → 11px/600).
  (`components/ui/agent/responses/AgentArtifactCard.tsx`, `AgentCitationChips.tsx`)
- Story: Foundations/Overline. (`storybook/stories/Overline.stories.tsx`)
- Docs: an Overline row in each Type Scale tab. (`docs/app/(docs)/typography/showcase.tsx`)


### Agent mark and agent name tag

**Suggestion:** gap list row 12 (re-scoped). The portals hand-copy an agent mark (supply-chain AgentMarble 22 uses,
AgentOrb 9; baladna-ap AgentOrb; shaw-dealer-health AgentOrb) and an agent-name tag (totalenergies AgentTag 3), with
the five tints copied between apps. The DS already drew the agent's own mark (logo, mascot face or AI-star orb) in place
of the WebGL marble, but privately inside AgentChatPanel, with hex in the orb. So the mark is exported rather than adding
a tinted disc, and the tag reads the tints already in `AGENT_PROFILES`.

- New **`AgentMark`**: the panel's private `AgentMarble`, exported and keyed by `AgentKey` (`agent` draws
  `<logoBase>/brand/agents/<key>.png`), with sizes `xs` 16 / `sm` 20 / `md` 24 (default) / `lg` 32 / `xl` 48 or px.
  Order: `logoSrc`, `mascot` face, the agent's logo, the orb. A logo that fails to load shows the orb. Hidden from screen
  readers unless `label` is set. The orb's hex gradient and shadow now read `--ai-surface-strong`, `--ai-surface`,
  `--card` and `--ai-ink`, so it follows dark mode. (`components/ui/agent/AgentMark.tsx`)
- AgentChatPanel and AgentRail draw `AgentMark` at the same three sizes (18, 26, 88); the dead `agent`, `state`,
  `sustain`, `speed` and `symbol` arguments at those call sites are gone. (`components/ui/agent/AgentChatPanel.tsx`)
- New **`AgentNameTag`**: the AI star (or the agent's logo, or nothing) and the name. With `agent`, its tint: text is
  the tint's body mixed 55% toward `--foreground`, wash 12% toward `--card` (5.7:1 or more for all five tints, light and
  dark). No agent, or Sawyer (no tint): `--ai-ink` on `--ai-surface`. `appearance="plain"` drops the wash.
  (`components/ui/agent/AgentMark.tsx`)
- The transcript cards' private `AgentNameLine` is now the plain tag with no agent (star and name in `--ai-ink`); it was
  `--color-iris-800` (#492a7e light, #c8abff dark), so the name is a shade lighter in light mode.
  (`components/ui/agent/responses/shared.tsx` re-exports it from `AgentMark.tsx`)
- The panel's own text answers (`AgentBubble`) now name the agent through the same `AgentNameLine`, so a text answer and
  a card in one transcript show the same purple. The panel header and rail names still use `AI_TEXT` (iris-800).
  (`components/ui/agent/AgentChatPanel.tsx`)
- "Don't use it for" lines pointing to the new pages in the chat panel, explain popover and mascot guides.
  (`docs/lib/guides/agent-chat-panel.ts`, `agent-explain-popover.ts`, `agent-mascot.ts`)
- Exports at the end of `components/ui/agent/index.ts`: `AgentMark`, `AgentNameTag`, `AGENT_MARK_SIZES` and types.
- Storybook: `storybook/stories/AgentMark.stories.tsx`, `storybook/stories/AgentNameTag.stories.tsx`.
- Docs: `docs/lib/guides/agent-mark.ts`, `docs/lib/guides/agent-name-tag.ts`, `docs/app/components/demos/agent-mark.tsx`,
  `docs/app/components/demos/agent-name-tag.tsx`, overview `docs/app/(docs)/components/[slug]/demos/agent-mark-demo.tsx`;
  registry entries `agent-mark`, `agent-name-tag`.

Display). `AgentMark` is the agent's mark: its logo by `agent` (served from `logoBase`, default "/"), its mascot face
(`mascot`), or the AI star in an orb; `size` `'xs' | 'sm' | 'md' | 'lg' | 'xl'` (16–48px, default `md`) or px; `label`
names it, otherwise it is hidden from screen readers. A broken logo shows the orb. `AgentNameTag` is the agent's name
with `mark` `'star' | 'logo' | 'none'` (default star) in the agent's colour (`agent`), or the AI ink without one;
`appearance` `'pill'` (default) or `'plain'` (the line over an answer). The animated WebGL marble stays in the portals.

### Ask-the-agent card

**Suggestion:** gap list row 20. The agent portal's ContextualAskPanel (4 uses) and Allison's AskMercerPanel ask the
agent about one record beside it: prompts, a question box, the answer and how far to trust it. The DS had the pieces
(the chat panel's chips and composer, the transcript bubbles, source chips) but only as a docked or floating chat, an ask
bar that hands off to the chat, or a canned Explain answer. Reuse first: a thin card built from those parts, not a second
chat.

- New **`AgentAskCard`**: a compact Card with the agent's mark and "Ask {agentName}", a context line and suggested
  prompts (the panel's 38px chips), then the question, the answer (`AgentMessageBubble`, typing dots while
  `isThinking`), a verification line (`verification`: verified or not, in words and a green or grey sign, plus source
  chips via `AgentCitationChips`), `actions`, and "New question" (`onReset`). `error` + `onRetry` for a failed answer.
  The caller owns the answer (`question`, `answer`, `isThinking`, `onAsk`), as with AgentChatPanel. Paperclip only with
  `onAttach`. Picking a prompt moves focus to the question box; the answer area is a polite live region.
  (`components/ui/agent/AgentAskCard.tsx`)
- The panel's `SuggestionChip` and composer are lifted, unchanged, into a shared internal file, so the panel and the
  card render the same composer. The chip's icon is now optional; the composer gained optional `isDisabled`,
  `canAttach`, `placeholder` and `onFilesAdded` (the panel passes none, so it is unchanged).
  (`components/ui/agent/ChatComposer.tsx`, `components/ui/agent/AgentChatPanel.tsx`)
- Exports at the end of `components/ui/agent/index.ts`: `AgentAskCard`, `AgentAskCardProps`, `AgentAskVerification`.
- Storybook: `storybook/stories/AgentAskCard.stories.tsx` (default, loading, answered, unverified, empty, error,
  disabled, long text, long answer).
- Docs: `docs/lib/guides/agent-ask-card.ts`, `docs/app/components/demos/agent-ask-card.tsx`, overview
  `docs/app/(docs)/components/[slug]/demos/agent-ask-card-demo.tsx`; registry entry `agent-ask-card`.

about one record, in the page: `agentName`, `agent` / `logoSrc` (header mark), `contextLine`, `suggestions`
(`(string | ChatPrompt)[]`), `onAsk`, `question`, `answer` (text or rich content), `isThinking`, `error` / `onRetry`,
`verification` (`{ isVerified, label?, sources? }`), `actions`, `onReset` ("New question"), `onAttach` (shows the
paperclip), `isDisabled`, `placeholder`. Controlled: it never answers by itself. It is built from the chat panel's own
chips and composer and the transcript bubbles, so use AgentChatPanel for a long conversation and this for a question
about the record on screen.


### PanelTimeline: activity log with who did it (gap row 3)

**Suggestion:** Portals hand-build "who did what, when" logs (supply-chain ActivityHistory, dealer-health ActivityTimeline, Allison ChangeTimeline with CSS over the PanelTimeline icons) because PanelTimeline had no actor, showed a note only for warning/critical events, left a 4px gap at each connector end and hard-coded its hex. AgentRunCard already drew the right row privately (StageTimeline).

- `PanelTimeline` gets opt-in `activity?: TimelineActivity[]` (with `newestFirst`, `limit`, `emptyText`): each row has an actor ring (person, AI star for an agent, gear for the system), "You" with `isYou`, time, the record (`ref`), a short grey `tag`, what happened and a `note`; rows with a `day` are grouped under day headings (labelled groups). Renders an `<ol>` named by the title.
- `TimelineMilestone.note` (optional): a grey note on any milestone row. Issue notes from `events` are unchanged.
- Milestone connectors now run into the circles (-2px margins instead of 4px gaps), the value the supply-chain demo already forces with `!important`. Milestone DOM is otherwise unchanged (portal CSS and docs anatomy selectors still match).
- Hex swapped for new tokens `--timeline-line`, `--timeline-done`, `--timeline-done-end`, `--timeline-active`, `--timeline-warning`, `--timeline-critical`, `--timeline-critical-text` (light values = the old hex, so nothing moves in light; dark values added). Active dot centre uses `--card`.
- The row is lifted from AgentRunCard's private StageTimeline into `TimelineActivityRow` / `TimelineActivityList` (exported); AgentRunCard now renders its stages through it (same DOM and colours). `AgentRunStage` extends `TimelineActivity` (adds `system`, `isYou`, `tag`, `day`; keeps `detail` as its note).
- Files: `packages/design-system/src/components/ui/panel/TimelineActivity.tsx` (new), `ui/panel/PanelTimeline.tsx`, `ui/panel/index.ts`, `ui/agent/responses/AgentRunCard.tsx`, `src/tokens.css`, `storybook/stories/PanelTimeline.stories.tsx`, `docs/lib/guides/panel-timeline.ts`, `docs/app/components/demos/panel-timeline.tsx`, `docs/app/(docs)/components/[slug]/demos/panel-timeline-demo.tsx`, `docs/lib/component-registry.ts`.

### MessageThread (new), AgentEmailThread as its wrapper (gap row 19)

**Suggestion:** The supply-chain family (EmailThread, 6 uses) and Baladna (ConversationTimeline) need a thread of emails, calls and notes with a reply or note box. The DS port, AgentEmailThread, had no grouping, no notes and no composer, and the thread is not agent-only.

- New `MessageThread`: emails, calls (outcome, length, folded transcript) and `kind: "note"` entries, newest first. Opt-in `groupBySubject` ("Re:"/"Fwd:" ignored, or an explicit `topic`), `compose` (reply box and add-note box at the top on DS Textarea + Button, each only when its handler is passed; controlled or self-managed `mode`; `isSending`, `error`, `isDisabled`; focus moves into the box, Escape cancels and returns focus), `isLoading` (three skeleton cards, announced), `emptyText`, `tone` (`neutral` default, `agent` for the AI tint). Entry icons are `role="img"` named Sent / Received / Call / Note.
- Compose without `mode`: after a submit the box stays open while `isSending` is true or `error` is set, then closes; a box open on first render does not take focus.
- `AgentEmailThread` is now a thin wrapper (`<MessageThread tone="agent" />`); with no new props it draws the same `<ol aria-label="Thread">` as before. `AgentThreadEntry` extends `MessageThreadEntry`.
- Files: `packages/design-system/src/components/ui/MessageThread.tsx` (new), `ui/index.ts`, `ui/agent/responses/AgentEmailThread.tsx`, `storybook/stories/MessageThread.stories.tsx` (new), `docs/lib/guides/message-thread.ts` (new), `docs/app/components/demos/message-thread.tsx` (new), `docs/app/(docs)/components/[slug]/demos/message-thread-demo.tsx` (new), `docs/lib/guides/index.ts`, `docs/app/components/demos/index.ts`, `docs/app/(docs)/components/[slug]/page.tsx`, `docs/lib/component-registry.ts`.


### PanelAlert: done bars and notes (gap row 5)

**Suggestion:** Done bars with Undo (Allison CommittedBand), decided bars and calm notes are hand-built because PanelAlert required a description, had no action slot, no neutral tone and hard-coded hex (no dark mode).

- `description` is optional (a one-line bar), new `action?: ReactNode` at the end of the bar (an outline sm Button: Undo, Reopen), new `type="neutral"` (grey fill, Info icon).
- Hex swapped for existing tokens: fills `--pill-warning-bg`, `--pill-info-bg`, `--pill-neutral-bg`, `--surface-success-alt`, `--surface-danger-alt`; icons `--warning`, `--info`, `--success`, `--destructive`; text `--text-primary` / `--text-secondary`. Small hue shifts in light (info and success icons, danger fill); it now follows dark mode.
- `PanelAlertProps` and `PanelAlertType` exported.
- Files: `packages/design-system/src/components/ui/panel/PanelAlert.tsx`, `ui/panel/index.ts`, `storybook/stories/PanelAlert.stories.tsx`, `docs/lib/guides/panel-alert.ts`, `docs/app/components/demos/panel-alert.tsx`, `docs/app/(docs)/components/[slug]/demos/panel-alert-demo.tsx`, `docs/lib/component-registry.ts`.

### EmptyState kinds (gap row 27)

**Suggestion:** Dealer health's StateCard/EmptyCard shows empty, loading, error and offline in one layout so a screen is honest about a failed or unreachable source; EmptyState had only the empty case.

- New optional `kind`: `empty` (tray), `loading` (spinner with `motion-safe:animate-spin`, `role="status"` + `aria-live="polite"` + `aria-busy`), `error` (red icon, `--destructive`), `offline` (amber icon, `--pill-warning-fg`). Loading stays grey (purple is AI only). An `icon` you pass wins. Without `kind` the output is unchanged.
- `EmptyStateKind` exported.
- Files: `packages/design-system/src/components/ui/EmptyState.tsx`, `ui/index.ts`, `storybook/stories/EmptyState.stories.tsx`, `docs/lib/guides/empty-state.ts`, `docs/app/components/demos/empty-state.tsx`, `docs/app/(docs)/components/[slug]/demos/empty-state-demo.tsx`, `docs/lib/component-registry.ts`.

### StatusStepper: pending ring token

**Suggestion:** The last hex shared with the timeline connector.

- `pendingRing` `#cbd5e1` → `var(--timeline-line)` (same light value).
- Files: `packages/design-system/src/components/StatusStepper.tsx`.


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

A part-to-whole ring: `slices` (key, label, value, fill) clockwise from twelve o'clock, a centre figure (the whole,
or `centerValue`, with an optional `centerLabel`) and a legend that gives each part's value (`legendValue`
'value' | 'share' | 'of-total'; `legendPosition` 'bottom' | 'right' | 'left'; `showLegend`). `total` above the sum
greys the rest of the ring; `arc` (0.25–1) opens it at the upper left; `size` / `thickness` default 168 / 18;
`isLoading`, `isAnimated`. The ring is one image named by `title` and the centre figure; the legend is a list, kept
for screen readers when hidden.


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

(Back closes it), `useUrlPanelByKind(kinds)` uses `?panel=<kind>&<kind>=<id>`, `useTabParam(defaultTab)` keeps the
tab in `?tab=`. Plain history API, no router import."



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

table draws it: a 32px thumbnail, the code (14/500, tabular) as the link and the name under it (12px grey), both cut
with "…". Props: `code`, `name?`, `thumbnail?` (your own 32px mark; wins), `imageSrc?` (a photo; a package icon if it
fails), `href?` (plain `<a>`), `onOpen?` (opens in place; with `href`, modifier-clicks follow the link), `isLoading?`,
`loadingLabel?`. Clicks on the code don't reach the row.



### Column filter clicks stay in their menu
**Suggestion:** In a sortable column, a press on the funnel, its label or anything in its menu also reached the header cell and sorted the table, because React bubbles clicks from a portal up the component tree. Every supply-chain branch wraps the menu to stop it.
- `ColumnFilterMenu` stops click propagation on its own wrapper, so the label, the funnel and the portalled menu no longer reach a sortable `<th>`. Only the menu's Sort rows sort. Closing on a press outside is unchanged (it listens for native `mousedown`).
- Note: a click on the label next to the funnel no longer sorts the column either, the same as the portals' wrapper.
- Files: `packages/design-system/src/components/data-table/ColumnFilterMenu.tsx`, `storybook/stories/ColumnFilterMenu.stories.tsx` (new `InSortableHeader` story), `docs/lib/component-registry.ts` (data-table `ColumnFilterMenu` row).

### StepDots: a red current step, and a token for its green
**Suggestion:** Portals (StageDots, ProgressDots) colour the current dot red when the user must act, which StepDots couldn't do: every reached step was green. Its green was also a hard-coded `#008234`. The team rule for step bars is green done, red where the user must act, grey to come, never purple.
- New optional `currentTone?: 'success' | 'danger'` (default `'success'`, today's look). `'danger'` fills the dot at `reached` with `--step-dots-danger-color` (default `--destructive`); earlier dots stay green. New type `StepDotsCurrentTone`, exported.
- Reached dots now read `var(--step-dots-reached-color, var(--icon-success))` instead of the hex. Same colour in light mode; in dark mode it is now `#4ade80`.
- New token `--icon-success` in `tokens.css`: light `#008234` (4.95 : 1 on white, 4.5 : 1 on the hover grey), dark `#4ade80`. Not `--success`: `#16a34a` is only 3.0 : 1 on the hover grey.
- No named-step bar: `AgentStepper` already exists, so the step-dots guide now points to it under "don't use for".
- Files: `packages/design-system/src/components/StepDots.tsx`, `packages/design-system/src/index.ts`, `packages/design-system/src/tokens.css`, `storybook/stories/StepDots.stories.tsx` (`CurrentNeedsAction`, `NeedsActionWithCaption`), `docs/lib/guides/step-dots.ts`, `docs/app/components/demos/step-dots.tsx`, `docs/app/(docs)/components/[slug]/demos/step-dots-demo.tsx`, `docs/lib/component-registry.ts`.

### RadioCardGroup: pick one of a few cards
**Suggestion:** Portals build their own pick-one cards (ChoiceSection in 12 files, the plant kit's OptionCards, shaw-mfg Choices). The DS had a `RadioCard` in `components/ui/` that was never exported, had no radio semantics, and hard-coded the christy purple (`#581c87`, `#faf9ff`, `#fff`).
- `RadioCard` is now the card inside a new exported `RadioCardGroup`: `role="radiogroup"` named by a visible 12px label (`isLabelHidden` keeps it for screen readers only), each card a `button role="radio"` with `aria-checked` and a roving tabIndex (the picked card, else the first enabled). Arrow keys move and pick, wrap and skip disabled cards; Home / End go to the ends. `error` adds red edges and, as a string, a message linked by `aria-describedby`.
- Props: `label`, `options` (`value`, `label`, `detail?`, `badge?`, `disabled?`), `value` (null = none), `onChange`, `columns` 1–3 (default 1), `tone` `'neutral' | 'ai'` (default neutral), `disabled`, `error`, `isLabelHidden`. Empty `options` renders nothing.
- Tokens, no hex: neutral pick = `--primary` edge on `--accent` (as `Radio card`); `tone="ai"` = `--ai-ink` edge on `--ai-surface`, only for options from an agent. The circle's hole is `--background`. The old `variant: 'default' | 'christy'` (brand purple / hard-coded purple) is gone; it was never exported.
- Look matches `Radio card`: 12px corners, 12 × 8px padding, 14px medium label, 12px muted detail; 16px circle with a 1.5px ring at 4.8 : 1; 2px focus outline in the text colour.
- Radio guide: the `card` row and a new "don't use for" row point to Radio Card Group.
- Files: `packages/design-system/src/components/ui/RadioCard.tsx`, `packages/design-system/src/components/ui/index.ts`, `storybook/stories/RadioCardGroup.stories.tsx`, `docs/lib/guides/radio-card-group.ts`, `docs/lib/guides/index.ts`, `docs/app/components/demos/radio-card-group.tsx`, `docs/app/components/demos/index.ts`, `docs/app/(docs)/components/[slug]/demos/radio-card-group-demo.tsx`, `docs/app/(docs)/components/[slug]/page.tsx`, `docs/lib/component-registry.ts`, `docs/lib/guides/radio.ts`.
- Open decision: this overlaps the exported `Radio card` (a native-input card radio with no group). Keep both, or move `Radio card` users to the group later.


### ReasonPicker: a reason from a short list, a note for "Other"
**Suggestion:** Reject, park and override steps all ask why with the same field: a short list plus a note for "Other" (LPS ReasonPanel in 9 places, Allison RejectDialog and ParkDialog). The DS had it only inside EditableFigure.
- New `ReasonPicker`: a 12px medium label, an md `Select` of `reasons`, and an md `Input` note once `otherReason` (default "Other") is picked. The field only; the host owns Cancel and Confirm. Controlled: `value` ("" = none), `onChange`, `note`, `onNoteChange`. Optional `label` ("Reason"), `placeholder` ("Choose a reason"), `notePlaceholder` ("Say why"), `noteLabel` ("Note"), `isRequired` (a red `*`, the FormField marker), `error` (red edge on the missing part, the note for "Other" with no note, else the list; a string shows 12px under and is linked by `aria-describedby`), `disabled`.
- `note` can be left out: the field then keeps its own note, readable through `onNoteChange`.
- New helper `getPickedReason(reason, note, otherReason?)`: the trimmed note for "Other", else the reason; "" until complete, so a host can hold its confirm.
- `EditableFigure` now renders its reason with `ReasonPicker` (same element order, same Select and Input props, the label's CSS moved, not rewritten), so it looks and behaves the same; `onApply` still gets the note in place of "Other". The `.ds-editable-figure__reason` and `__reason-label` rules became `.ds-reason-picker` and `__label` (same declarations), plus `__error`. The `ds-editable-figure__reason` class stays on the wrapper as a hook.
- Files: `packages/design-system/src/components/ReasonPicker.tsx`, `packages/design-system/src/components/EditableFigure.tsx`, `packages/design-system/src/styles.css`, `packages/design-system/src/index.ts`, `storybook/stories/ReasonPicker.stories.tsx`, `docs/lib/guides/reason-picker.ts`, `docs/lib/guides/index.ts`, `docs/lib/guides/editable-figure.ts`, `docs/app/components/demos/reason-picker.tsx`, `docs/app/components/demos/index.ts`, `docs/app/(docs)/components/[slug]/demos/reason-picker-demo.tsx`, `docs/app/(docs)/components/[slug]/page.tsx`, `docs/lib/component-registry.ts`.


### Date pickers inside windows, and a week mode
**Suggestion:** DatePicker drew its calendar `absolute` in place and DateRangePicker's Popover wasn't portalled, so in a Dialog (or any scrolling parent) the calendar was cut off; the LPS form lost its Done row, and portals copied their own portalled DateField and two WeekRangePickers to get round it. Weekly data also needs a span of whole weeks.
- **Behaviour change, on by default:** both calendars are now portalled to `<body>` through the DS `Popover`, fixed against the field (DatePicker 4px under the field, DateRangePicker 8px under the whole two-segment field, `align` kept), flipped over the field when only that fits, held 8px inside the window, and following scroll, resize and their own size. Layer z 110, over a Dialog (as EditableFigure's card). No new prop.
- Focus and keys: DatePicker now moves focus to the picked day (else today, else the first open day) on open, keeps Tab inside, and Escape closes it and returns focus to the field (before, Escape did nothing). A pick still closes it in one click and now returns focus to the field. DateRangePicker's Done and Cancel now return focus to the end segment. In both, Escape closes only the calendar, never a Dialog around it.
- Outside presses: a press anywhere outside the calendar, a surrounding Dialog included, now closes it (`dismissExemptSelector` `[role="listbox"]`, so the range picker's year list still works). Before, the range panel stayed open on presses inside a Dialog.
- Look: DatePicker's calendar now takes the Popover's `--shadow-menu` (was Tailwind `shadow-lg`); border, radius (8px), fill (`bg-popover`), width and padding are unchanged. Its entry animation now stops under reduced motion.
- New optional `unit?: 'day' | 'week'` on DateRangePicker (default `'day'`, unchanged). `'week'`: rows start on Monday; a click on any day takes its week; the first click starts the span at that Monday, the second ends it at the other week's Sunday (a week before the first flips them); hover previews whole weeks as one band (`--info-subtle`, ends `--info-strong`, 6px corners at row ends); the footer says "Pick the last week" or "N weeks"; days read "…, week of June 22"; `onChange` gets the first Monday and the last Sunday. With `startLocked`, a click moves only the end, to that week's Sunday. A week cut by `minDate` or `maxDate` stops at that day.
- Week mode snaps the draft to whole weeks on open (a locked start stays put), so Done with no click still gives a Monday and a Sunday.
- A press inside either calendar no longer bubbles (through the portal) to React ancestors such as a clickable row, as EditableFigure's card and the portals' DateField do.
- New internal helper `useAnchoredPanel` / `placeAgainstAnchor` (`src/utils/anchoredPanel.ts`, not exported) for the fixed placement.
- Files: `packages/design-system/src/components/DatePicker.tsx`, `packages/design-system/src/components/DateRangePicker.tsx`, `packages/design-system/src/utils/anchoredPanel.ts` (new), `packages/design-system/src/styles.css` (reduced motion), `storybook/stories/DatePicker.stories.tsx` (`InsideDialog`), `storybook/stories/DateRangePicker.stories.tsx` (`WeekSpan`, `WeekSpanEmpty`, `WeekSpanStartLocked`, `WeekSpanCutByMinAndMax`, `InsideDialog`), `docs/lib/guides/datepicker.ts`, `docs/lib/guides/daterangepicker.ts`, `docs/app/components/demos/daterangepicker.tsx`, `docs/app/(docs)/components/[slug]/demos/daterangepicker-demo.tsx`, `docs/lib/component-registry.ts`.
- Datepicker guide: removed the "Escape doesn't close the calendar" debt and gap lines.

### AI chat experience, ported from the supply-chain portal

**Suggestion:** "don't rebuild from scratch. Port the actual portal code." The agent chat in the supply-chain portal
(Navanta-AI/navanta-supply-chain, `demo` @ `ff3f33c`, 3 Dec) is the approved design: Tova's rail and docked panel, Atlas's
floating panel, ask bar and Explain callout. Its files are copied into the DS with only what a library needs changed.

- **`AgentChatPanel`** + **`AgentRail`** + **`ChatHistoryList`** (from `ChatPanel.tsx`, `ChatHistoryList.tsx`): the
  portal's rail, docked column with its edge resizer, dock left / right, floating frosted card (header drag, edge
  resizers), options menu and history, greeting, prompt chips, bubbles, typing dots, composer and AI line, verbatim.
  Persona / route / company became props; the conversation is the caller's (`messages`, `onSend`); a portal card
  (claims, calls, runs) arrives as `kind: 'card'` with a node. The WebGL `AgentMarble` is replaced by the agent's mark
  (logo, mascot face or AI orb). Escape-to-close added. (`components/ui/agent/AgentChatPanel.tsx`, `ChatHistoryList.tsx`)
- **`AgentChatProvider`** / **`useAgentChat`** (from `ChatPanelContext.tsx`): open, layout, thread title; the claim / task /
  watch / override / build / review flows left in the portal. (`components/ui/agent/AgentChatContext.tsx`)
- **`FloatingAtlas`**, **`AgentAskBar`**, **`AgentExplainPopover`** (from `FloatingAtlas.tsx`): the roaming mascot (walk,
  warp portals, drag, explain-what-it-is-dropped-on, mic via browser speech) verbatim; the ask bar (AgentDock) and the
  callout (AtlasBubble) also exported on their own, with an `inline` / `seat` option added. (`components/ui/agent/FloatingAtlas.tsx`)
- **`AgentMascot`** (from `GlobeMascot.tsx`): the sprite mascot; `assetBase` / `wearsWatch` props (and `AgentMascotAssets`)
  replace the portal's per-company switches. (`components/ui/agent/AgentMascot.tsx`)
- CSS and keyframes copied from the portal's `globals.css`; portal variables point at equal DS tokens, the rest keep the
  portal values (with dark overrides where contrast needs it). (`components/ui/agent/agent-chat.css`, imported by `styles.css`)
- Assets: Atlas (`atlas-v2`, `atlas-v2-nowatch`), Mercer (`mercer-v3`) sprites and the Atlas / Tova / Mercer marks in
  `docs/public`, served to Storybook via `staticDirs`.
- Stories with the portal's sample data (Tova on Logistics, Atlas on the Executive dashboard), docs registry and demos,
  `COMPONENTS.md`. Replaces the hand-built first pass of these components. No version bump.
- **Two versions, V1 primary.** V1 Right side panel (`AgentChatPanel` docked right, from the rail) is the primary and
  default AI chat; V2 Dock chat (`FloatingAtlas` ask bar expanding into a floatable panel) second. Docs registry, docs page
  demo (now Iris on Fossil), Storybook order and `COMPONENTS.md` list V1 first.
- **Every agent and persona.** `AGENT_PROFILES` / `agentProfile` (from `persona.ts`, `AgentOrb.tsx`, `atlasAssets.ts`):
  Atlas, Mercer, Iris, Christy, Tova and Sawyer with role, seat, logo, mascot and tint. Iris and Christy sprites and the
  Iris / Christy / Sawyer marks added to `docs/public`. `FloatingAtlas` takes `assetBase` / `wearsWatch`; the panel's
  mascot passes `mascotAssetBase`; a roaming agent without a mascot keeps its logo in the empty state.
  Stories: **V1 Right side panel (primary)** (Iris on Fossil as the default example, then Tova and the others) and **V2 Dock
  chat** (ask bar + Explain and floating per agent; Atlas with his watch), and **Personas** (59 seats
  across 12 company packs and Baladna's Plant 3 app, each with its real greeting, prompts and written answers, generated
  from the packs' `chat-prompts.ts`). `AgentMascot` stories for Iris and Christy.
- **Agent responses** (`components/ui/agent/responses/`): the transcript cards from the supply-chain, Allison, W&B,
  Baladna AP and Shaw portals, one component per pattern with variants: bubbles, markdown, citation and follow-up chips,
  answer notices, run record, claim flow, call, waterfall, message / draft, email thread, PO state, override / build
  forms, artifact, fact and summary cards, the hand-off to a person (`AgentHandOff`) and the agent-drafted message window
  (`AgentDraftWindow`, from SuggestionModal / ContactModal). Story **AgentResponses** with a real conversation per agent.

---

## 2026-12-01 — v0.7.0 · a loading state for tab counts

**Suggestion:** tab counts vanished (or showed a false 0) while their data loaded; show the design-system circular loader
instead.

- **`TabItem.isBadgeLoading`** — renders an indeterminate `CircularProgress` in the count pill in every variant; it wins over
  `badge`. Not given, nothing changes. The three duplicated pill renders now share one internal `TabBadge`. Story `LoadingCounts`.
  (`components/Tabs.tsx`)

---

## 2026-11-28 — v0.6.1 · a critical figure, and a stepper that settles on leave

**Suggestion:** "use the design-system component or upgrade it, not one made from scratch." The client portal's Re-Allocate
window (Inventory planning) hand-built its figure tiles, to colour Unmet and an over-limit total red, and its quantity stepper,
to snap a typed quantity to whole packs when the planner leaves the field. Both are upgrades here, so the window can use
`KpiFigureTile` and `NumberStepper`.

- **`KpiFigureTile` `tone: 'critical'`** — the figure in the danger red (`--text-danger-vivid`, #dc2626) for a figure that is
  wrong as it stands. New member of the union; the other tones and the default are unchanged. Story `Critical`.
  (`components/KpiFigureTile.tsx`)
- **`NumberStepper` `onFieldBlur`** — called when the field loses focus, so a caller can settle a typed value onto its grid.
  Not given, nothing changes. (`components/NumberStepper.tsx`)
- **`NumberStepper` `isInvalid` draws** — the control's edge turns the danger red while `isInvalid` (it only set
  `aria-invalid` before). The existing `Invalid` story shows it. (`styles.css`, `.ds-number-stepper:has(> input[aria-invalid='true'])`)

---

## 2026-10-31 — v0.6.0 · store planner kit: pickers, editors, windows and bands

### 1. Four new components and three opt-in parameters
**Suggestion:** "use components from the design-system package; if not exists then create; if exists
and can be extended, extend … design must not change." The client portal's store planner hand-builds
its filters window, the line window's store/SKU pickers, the figure editor and the agent band.

- **New, so nothing existing changes:** `PickPopover` (on `Popover`), `EditableFigure` (on `Popover`,
  `NumberStepper`, `Select`, `Input`, `Button`), `FilterBuilderWindow` (on `Select`, `Input`, `Pill`,
  `Button`, `Popover`, `AiStar`; data stays the caller's), `AiRecommendationBand` (on `Button`
  christy/outline). CSS: a new `@layer components` block appended to `styles.css` (`ds-pick-popover*`,
  `ds-editable-figure*`, `ds-filter-builder*`, `ds-ai-band*`) and the `ds-filter-builder-fade-up`
  keyframes. The band's hard-coded portal colours are theme hooks (`--ai-recommendation-band-*`).
- **Parameters, default unchanged:** `Popover` `initialFocus: 'none'`, `borderColor`,
  `dismissExemptSelector` (default = the selector it hard-coded); `NumberStepper` `isSnappedToStep`
  (default false) and `isValueAccepted` (default not given: the buttons disable at a bound as before;
  `EditableFigure` passes it so a value typed past a bound can still be stepped back). With none of them passed, both render and behave exactly as before.
- **Host focus rule:** where the portal's element draws its own focus ring (the pick box), the
  outline reset is `!important`; the window's Select-trigger span rules are `!important` too, so a
  host's unlayered rules for the same span cannot win over the layered DS ones.
- **Proof:** each was mounted in the running portal in place of the portal's element (DS stylesheet
  before the portal's) and pixel-compared: pickers (rest, hover, focus, open, option hover, no match,
  static), band (line window, line window with a trend tried, order review, store window), figure
  editor (rest, hover, open, moved), filters window on Demand build-up and Replenishment (empty,
  quick-chip hover, 1–3 rows with "And", bin hover, saved loaded / edited, Saved menu open, naming):
  0 differing pixels, except noted in the swap recipes.
- Files: `src/components/{PickPopover,EditableFigure,FilterBuilderWindow,AiRecommendationBand}.tsx`,
  `src/components/{NumberStepper,ui/Popover}.tsx`, `src/index.ts`, `src/styles.css`; docs demos +
  `component-registry.ts`, `COMPONENTS.md`.

## 2026-10-31 — v0.6.0 · store planner kit: extensions to existing components

### 1. Parameters that reproduce the portal's store planner look
**Suggestion:** "if exists and can be extended, extend … design must not change." Each parameter
reproduces a piece of the client portal that today patches or copies a DS component; every one
defaults to the component's current look, so W&B and every other consumer is unchanged
(server-rendered markup of 27 default-prop cases is byte-identical to the previous build, apart
from the new `data-side-nav` hooks on SideNav). Each new option was swapped into the running portal
in place of the portal's own element and pixel-compared (zero differing pixels at rest, hover,
focus and open, except where noted in the swap recipes).

- **SelectableListItem** — `hasTabularFigures` (true), `serialNumber`, `details` + `detailsLabel`
  (info button + 300px details popover beside the row). The inset row's focus ring is now
  `!important` so a host's unlayered global `:focus-visible` outline cannot move it outside the row.
- **SelectTrigger** — `appearance: 'heading' | 'quiet'` (default `'field'`) and `leadingIcon`.
- **Pill** — `variant: 'success'`, `shape: 'full'`, `fill: 'light'` (Chip's icon tint gains the
  matching success colour).
- **Popover** — `padding`, `zIndex`, `withinPortal`, `viewportPadding`, `shouldCloseOnScroll`,
  `enterAnimation: 'fade-up'` (reduced-motion safe), `initialFocus: 'panel'`.
- **KPI** — `valueUnit`, `valueNextColor`, `nextCaption`, `headerAside`, `valueSlot`; `KpiGrid
  columns` per breakpoint. Compact-density text now reads `--text-primary` / `--text-secondary`
  (equal to `--foreground` / `--muted-foreground` in the DS; compact density is unreleased).
- **Card** — `radius: 'lg'`, `padding` as a px number.
- **NumberStepper** — `valuePrefix`, `inputWidth`, `height`, `stepGlyphSize`, `decimalPlaces`,
  `decreaseLabel` / `increaseLabel`, `onFieldKeyDown`, `isInvalid`, `autoFocus`,
  `isFittingContainer`. The field's `outline: none` is now `!important` (a host's global
  `:focus-visible` outline drew a second ring inside the control).
- **SideNav** — `railLabels: 'words'`, `SideNavItem.badge` / `railWord`; `data-side-nav` hooks.
- **Avatar** — `appearance: 'plate'`, `tone`.
- **Button** — `size: 'icon-sm'` (28px).
- Not changed: **Input** (the list search field's focus ring, hover border, 10px icon inset,
  placeholder colour and native search cancel button differ; whether to keep the portal's field or
  accept the DS one is an open decision).
- Files: `src/components/{SelectableList,Select,Pill,Chip,KPI,Card,NumberStepper,Avatar,Button}.tsx`,
  `src/components/ui/{Popover,SideNav,index}.ts(x)`, `src/index.ts`, `src/styles.css`; docs demos
  for each + `component-registry.ts`, `COMPONENTS.md`.

## 2026-10-31 — v0.6.0 · store planner kit: new components

### 1. Twelve new components the portal hand-built
**Suggestion:** "use components from the design-system package; if not exists then create … design
must not change." The client portal's store planner screens draw these from local markup and
`portal.css`; they now exist in the DS with the portal's values as their defaults.

- **New, so nothing existing changes:** `ToneIcon`/`ToneIconTile`, `TextLinkButton`, `FormField`,
  `BulkActionBar`, `PickSelect`, `AppliedFilterBar` (`'default'` = TableShell's band, `'pill'` = the
  portal's), `SwapButton`, `TwoPaneLayout` (+ `TwoPaneListBody`, `TwoPaneCard`), `SpecCard`/`SpecList`,
  `KpiFigureTile`, `SettingsCard`/`SettingsRow`/`ValueChip`, `MenuItem`/`MenuItemRadio`/`MenuSeparator`.
  No existing component, token or default was edited; their CSS is a new `@layer components` block
  appended to `styles.css` (classes `ds-tone-icon`, `ds-text-link-button`, `ds-form-field__*`,
  `ds-applied-filter-*`, `ds-swap-button*`, `ds-two-pane*`, `ds-spec-list`, `ds-kpi-figure-tile`,
  `ds-settings-*`, `ds-value-chip`, `ds-menu-*`) and the `ds-swap-button-swirl` keyframes.
- **Colour rule:** text paints with `--text-primary` / `--text-secondary`, so in the portal (whose
  tokens win) it equals its `--ds-text-*`; literal portal constants with no DS token equal in the
  host (the settings card's `#181a1b`/`#f1f3f5`, the disabled swap's `#a1a1ab`) are component theme
  hooks with those defaults.
- **Proof:** each was rendered in the portal page in place of the portal's element (the DS
  stylesheet loaded before the portal's, as the host does) and pixel-compared: 0 differing pixels,
  apart from 1-level anti-aliasing at rounded corners that a portal-vs-portal control shows too.
- Files: `packages/design-system/src/components/{ToneIcon,TextLinkButton,FormField,BulkActionBar,PickSelect,AppliedFilterBar,SwapButton,TwoPaneLayout,SpecCard,KpiFigureTile,SettingsCard,MenuItem}.tsx`,
  `src/styles.css` (appended), `src/index.ts` (appended), docs demos + registry.

## 2026-10-31 — v0.6.0 · store planner kit: DataTable, TableShell, Dialog

### 1. DataTable layout features (table plumbing the portal patched with CSS)
**Suggestion:** the client portal reaches into the DataTable's markup from its stylesheet
(`.dt-table th:first-child`, `.dg-scroll`, `.dg-stick`, `.dt-actions-pin`, `.wk-total`, `.rp-band*`)
and re-implements headings (`ColumnHeading`, `AgentColumnHeader`). Make each an optional parameter,
its values copied from the portal's CSS. **Every default is unchanged**: a table using none of them
renders the same markup as before (feature classes and variables are added only when a feature is on).

- `edgePaddingX` — first/last cell padding in every row (portal: 20px).
- `stickyHeader`, `maxBodyHeight`, `minBodyHeight` — headings stick in the table's own scroll box,
  base surface, bottom line `--input` drawn on the cells; under `columnGroups` they stick below the band row.
- `stickyLeadingColumnCount`, `scrollEdgeShadow` — pinned leading cells at cumulative left offsets
  (held to their px width), hover fill on hover, a 12px `rgba(15,23,42,.08)` edge once scrolled.
- `pinnedActions { width, headerLabel, buttonMaxWidth }` — the `rowActions` cluster in its own trailing
  column stuck to the right edge; the table measures its own scroll (no consumer hook), shows the
  cluster on every row under its "Action" heading once scrolled to the end, and clears the fade there.
- `alwaysShowRowActions` also takes a per-row predicate.
- `isSummaryRow` — `--surface-grey` fill and a `--border` rule (the portal's `wk-total wk-last`).
- `rowHoverTransition: 'none'` — no hover fade on the row or its actions.
- `Column.subLabel` / `headerTooltip` / `headerIcon` — the portal's two-line heading (13/600 over
  11.5px secondary at 16px, 12px arrow pair `#a1a1aa` idle, tooltip title + explanation) and starred
  heading (icon, 4px gap, 13/600/18).
- `GroupConfig.bandAppearance: 'section'`, `isCollapsible`, `isOpen`, `onToggle`, `isHeaderHidden` —
  the portal's 32px row-group band and its accordion button (caret 12px, 150ms turn, none under
  reduced motion).
- New export `DATA_TABLE_PINNED_ACTIONS_SLOT_ID`.
- Files: `src/components/data-table/{DataTable.tsx,ColumnHeading.tsx,sticky-columns.ts,use-horizontal-scroll-position.ts,types.ts,constants.ts,index.ts}`, `src/styles.css`, `src/index.ts`.

### 2. TableShell slots and the exported Customize list
**Suggestion:** the portal portals content into the shell by querying its DOM (`TabsRowSlot`,
`StorePolicyHeadSlot`) and hides or pads parts by selector (`.ts-untitled`, `.ts-no-pager`,
`.dbu-table-flush`). Give the shell real slots. **Defaults unchanged.**

- `isHeadingHidden`, `headingActions` (before Customize, 4px clear), `tabsAccessory` (right end of the
  tabs row), `toolbarPaddingTop`, `isPagerHidden`, `bodyMinHeight` (default 320), `customizeListOptions`.
- `ColumnCustomizeList` moved to its own file and exported, with `headingLabel`, `headingCase`
  (`'sentence'` = the portal's 12px "Columns"), `fixedLabel`, `suggestions` (hidden columns offered
  apart with a reason and an Add button), `suggestionsHeading`, `suggestionsHeadingColor`,
  `suggestionAddLabel`, `children`. Default heading, marker and rows unchanged. `TableColumn` is still
  exported from the same places.
- Files: `src/components/ui/{TableShell,ColumnCustomizeList,index}.tsx`.

### 3. Dialog window parameters
**Suggestion:** the portal's `Modal` (15 windows) differs from the DS Dialog in border, shadow, entry
motion, max height, viewport margins, the docked-agent inset, the hidden-under-another mode, labels and
initial focus. **Defaults unchanged** (default markup is identical).

- `hasBorder`, `shadow: 'modal'`, `animation: 'fade-up'`, `maxHeight`, `viewportMargin`,
  `overlayInsetRight`, `isHidden`, `closeLabel`, `ariaLabel`, `keepInitialFocus`, `headerContent`.
- `headerVariant: 'compact'` (unreleased, made for the portal) now matches it fully: subtitle in
  `--text-secondary` at line-height 1.5, icon in `--text-primary`, no gap between the title block and
  the header actions. The default header is untouched.
- **Behaviour fixes (no visual change):** on first open focus now moves in once the panel has rendered
  (it could run before the panel existed and stay outside); focus no longer jumps back to the first control when a
  parent re-renders with a new `onClose`; focus returns to the opener when the dialog closes (it used
  to wait for the dialog to unmount); the Tab trap skips disabled controls, so a disabled first or
  last button no longer lets focus out. Fixed the `hasDialogBodyChild` type error.
- Files: `src/components/Dialog.tsx`, `src/styles.css`, `src/index.ts`.
- Docs: Data Table (layout features, headings, section bands), Table Shell (slots, Customize list) and
  Dialog (window look, window over a window) demos; registry props; `COMPONENTS.md`.

## 2026-10-31 — v0.6.0 · configurable components (consumer parity)

### 1. Parameters that let a consumer reproduce its own look
**Suggestion:** the consumer-brands portal keeps local copies of Modal, SectionCard/Panel,
FactCards, a raw key/value table, a two-line cell, an "Upload CSV" button and the ProfileMenu
because the DS versions could not be configured to its look. Make the DS components
configurable instead — every new parameter defaulting to today's DS look, so W&B and the
client portal see no change.

- **Dialog** — `maxWidth` (any px), `height` (min(height, 100vh − 48px)), `backdrop`
  (`'default'` | `'light'` = rgba(15,16,35,0.55), no blur), `withinPortal`, `zIndex`,
  `headerVariant` (`'compact'` = 12/24 × 12/16 padding, transparent, 18px icon, 15/18px title
  at 1.44), `headerLeading` / `headerActions` slots and `closeButtonPlacement: 'header'`
  (convenience mode), `bodyPadding`, `footerVariant` (`'compact'` = auto height, 12/24 × 12/16,
  `--surface-sunken`) and `footerAlign: 'between'`. The header/body/footer variants reach the
  compound parts through context.
- **Dialog behaviour fix** — Escape now closes only the topmost of stacked dialogs (an
  open-order stack). A single dialog behaves exactly as before.
- **Card** — `padding` (`'default'` | `'compact'` 16/12 | `'none'`), `shadow: 'none'`,
  `borderTone: 'strong'` (`--input`), `CardContent flush` (edge-to-edge, bleeds over the card's
  vertical padding as first/last section), `CardTitle size` (`'sm'` 15px, `'xs'` 14px),
  `CardDescription size` (`'sm'` 12.5px, `'xs'` 12/18).
- **KPI** — `KpiStatCard` / `KpiBreakdownCard`: `density: 'compact'` (8px padding/radius, no
  min-height, 1px `borderColor` border, no shadow, 12/18 label, 14/22/500 value), `valueNext`
  (value → next, next in `--text-accent`), `onValueClick` (value as a link button). `KpiGrid`:
  any `columns` count, `responsive={false}`, `gap: 'compact'` (8px).
- **Tables** — `DataTable` `showHeader` / `ariaLabel`; compound `Table` `rowHeight`
  (number | `'auto'`, default 56) and `variant: 'borderless'`; `Table.Cell isRowHeader`
  (`<th scope="row">`). New **`TwoLineCell`** (title over subtitle) with `titleWeight`,
  `titleColor`, `align`, `lineGap`, `lineHeight`, `truncate`, `tabularNumbers`; its defaults are
  the DS table cell stack (14/22 over 12/18, no gap).
- **Dropzone** — `variant: 'button'`: an outline small upload Button over the same hidden
  input (same `onFilesAdded`); the input clears after each pick so the same file can be chosen
  again.
- **Popover** — controlled mode (`open` / `onOpenChange`, `trigger` now optional, `anchorRef`
  for an external opener), `viewportPosition` (fixed-position pinning), `width`, `minWidth`,
  `radius`, `shadow: 'dropdown'`.
- Backwards compatible: no default, prop name or export changed (`KpiGrid columns` widened from
  `1 | 2 | 3 | 4` to `number`). Server-rendered markup of 25 default-prop cases is byte-identical
  to v0.5.0, and the docs playgrounds screenshot pixel-identical.
- Files: `src/components/{Dialog,Card,KPI,Table,TwoLineCell,Dropzone}.tsx`,
  `src/components/data-table/DataTable.tsx`, `src/components/ui/{Popover,index}.ts(x)`,
  `src/index.ts`; docs demos (dialog, card, kpi, data-table, dropzone, new popover page) +
  `component-registry.ts`, `COMPONENTS.md`.

## 2026-10-31 — v0.6.0 · portal building blocks

### 1. StepDots, StatusStepper, NumberStepper, SelectableList, DataTable column groups
**Suggestion:** the client portal (chain-work consumer-brands web) hand-builds five pieces the DS
had no equivalent for — `ProgressDots`, `StatusStepper`, `NumberStepper` (+ `.dg-step` CSS), the
master/detail list rows (`<ul><li><button aria-current>` in Store replenishment, Demand build-up,
Stocking policy; `.dbu-item`), and `withColumnBands` (`rp-g*` / `rp-band-*` CSS + `Ico3d`). Build
them in the DS with the portal's current look as the defaults so it can adopt them with no visual
change.

- **StepDots** — `count`, `reached`, `size` (8), `label` (role="img" when given, else aria-hidden).
- **StatusStepper** — same props and drawing as the portal's; steps are now an `<ol>` with per-step
  status text for screen readers and `aria-current="step"` on the active one.
- **NumberStepper** — same props; adds ArrowUp / ArrowDown stepping and `role="spinbutton"` with
  `aria-valuemin/max/now`. Explicit control resets so it renders the same without a preflight.
- **SelectableList / SelectableListItem** — `selectedId`, `onSelect`, `appearance` (`divided` = the
  three screens' rows, `inset` = `.dbu-item`), `maxHeight` (640), `footer`, `shouldDeferSelection`;
  arrow-key / Home / End focus movement.
- **DataTable `columnGroups`** — a real band row (`<th colSpan scope="colgroup">`) over runs of
  columns, tones alternating blue / green, icon in the tone's gradient, start dividers down band,
  heading and cells; ungrouped headings `rowSpan=2`. `headerHeight` is the whole header's height when
  groups are present (so the header is exactly as tall as the portal's single padded row). New
  `DATA_TABLE_SELECTION_SLOT_ID` so a band can cover the checkbox slot. `groups` (row groups) unchanged.
- App-local tokens mapped: `--ds-text-primary/secondary` → `--text-primary/secondary` (the portal
  maps these to the same values); `--ds-border-subtle`, `--color-neutral-200` → `--border`;
  `--color-neutral-50/100` → `--surface-grey` / `--muted`; `#d4d4d8` → `--input`. No DS token holds
  `--ds-icon-success` (#008234), the list's selected tint or the stepper's focus ring, so those are
  component CSS variables with the portal's values as defaults.
- Files: `src/components/{StepDots,StatusStepper,NumberStepper,SelectableList}.tsx`,
  `src/components/data-table/{DataTable.tsx,column-groups.ts,ColumnGroupIcon.tsx,types.ts,constants.ts,index.ts}`,
  `src/styles.css`, `src/index.ts`; docs demos + `component-registry.ts`, `COMPONENTS.md`.

## 2026-10-31 — v0.6.0 · chart family and dialog fixes

### Chart family — `@navanta-ai/design-system/charts`
**Suggestion:** the DS `BarChart` / `LineChart` / `StackedBarChart` are hand-drawn SVG with one
series, no tooltip, no reference lines, no per-bar colour, no grouped bars, no bars + line and no
custom ticks, so the portal drew five charts directly with recharts (week bars, store policy rank
factors, ABC mix, the pilot executive dashboard, the inventory trajectory) — each with its own
copy of the tooltip, swatch, hatch and tick markup.

- New entry point **`@navanta-ai/design-system/charts`** (second tsdown entry + `exports`
  `./charts`); **`recharts` `^3.8.1` is an optional peer dependency**, so apps that never import the
  entry pay nothing. The main entry and the SVG charts are untouched.
- **`ChartBar`** (single, grouped or stacked series), **`ChartLine`**, **`ChartComposed`** (bars +
  lines), sharing one data-driven API: typed `series[]`, per-bar `pointFill`, hatched pattern fills,
  value labels with a formatter, category/value axis options (custom ticks, formatters, domains,
  fixed ticks), reference lines (with labels, render-prop labels, and values printed colour-matched
  in the axis gutter) and reference areas, a light or dark default tooltip with formatters, an entry
  filter and a full `renderContent` render-prop.
- Building blocks: `ChartLegend`, `ChartTooltipCard`, `ChartTwoLineTick`, `ChartReferencePill`,
  `ChartReferenceCaption`; colours as `ChartColor` over new `--chart-series-*` / `--chart-*` chrome
  tokens (light + dark) whose light values are the portal's current chart colours.
- Defaults are the portal look (11px ticks, axis-line baseline, 2px top radius, 40px max bar, no
  entry animation). Pixel-compared against the portal's own recharts code for six of its seven
  charts (the executive ABC mix shares the pilot ABC chart's mechanics), at rest and on hover:
  identical apart from the browser's positional anti-aliasing, which a portal-vs-portal control
  shows equally.
- Accessibility: recharts' accessibility layer stays on, as in the portal today — the SVG is
  focusable (`role="application"`, `tabIndex=0`) and the arrow keys move the tooltip. It is named by
  a visually hidden `title` (required, `aria-labelledby`) and an optional visually hidden
  `description` (`aria-describedby`); no wrapping `role="img"`, which would make the focusable SVG
  presentational. `isAnimated` animates only when the user does not prefer reduced motion.
- Docs: Chart Bar / Chart Line / Chart Composed pages reproduce the portal charts.

---

## 2026-10-31 — v0.5.0 (skeleton loading)

### 1. First-class loading states — Skeleton, DataTable, TableShell, KPI cards
**Suggestion:** consumers (W&B) were hand-rolling loading states — `CardSkeleton`,
`KpiCard isLoading`, `ShimmerBar`, `skeletonRowCountFor`, `emptyStateUnlessLoading` — and
chain-work screens showed "Loading…" as an `EmptyState` title because `TableShell` had no
notion of loading (the empty screen painted while the query was still in flight).

- **Skeleton** pulses via `motion-safe:animate-pulse` (static under reduced motion); blocks
  stay `aria-hidden`. New **`SkeletonGroup`** (`label`, default "Loading…") wraps a loading
  region in `role="status"` + `aria-live="polite"` + `aria-busy` with a visually hidden label.
  Pulse chosen over shimmer; `styles/Skeleton.module.css` stays because the legacy
  `Skeleton.js` still imports it.
- **DataTable** skeleton rows use the primitive, aligned per column (slot cells blank). Default
  row count = rows on screen before loading → enclosing TableShell `pageSize` → 8, so the table
  no longer jumps height. `aria-busy` while loading + an always-mounted sr-only status
  (`loadingLabel`). Mobile card path gets skeleton cards and no longer flashes `mobileEmpty`.
  A custom `loadingRow` is now keyed.
- **TableShell** `isLoading` / `loadingLabel`: suppresses `emptyState`/`noResultsState`, body
  `aria-busy` + status announcement, toolbar untouched, footer count becomes a skeleton (and
  pagination hides) only while the total is unknown. Forwards `isLoading` + `pageSize` to a
  DataTable in `children` via context — pass `isLoading` once, on the shell; a DataTable's own
  prop overrides. The shell announces, so the DataTable stays silent (no double "Loading…").
- **KPI cards** (`KpiStatCard`, `KpiProgressCard`, `KpiBreakdownCard`, `KpiComparisonCard`)
  `isLoading`: chrome, title, info/icon and static labels stay; figures become skeletons at
  their real line-heights. Card is `aria-busy` and reads "Loading…" in place of the value (not
  live — a grid would announce per card). The duplicated hero-value markup was extracted to
  `KpiHeroValue` first.
- Backwards compatible: every prop is optional and off by default. The one default that moved is
  the DataTable skeleton row count (previously always 8).
- Files: `src/components/Skeleton.tsx`, `src/components/table-loading-context.ts`,
  `src/components/data-table/{DataTable.tsx,skeleton-row-count.ts,constants.ts}`,
  `src/components/ui/TableShell.tsx`, `src/components/KPI.tsx`, `src/index.ts`; docs demos +
  `component-registry.ts`, `COMPONENTS.md`.

---

## 2026-09-21 — v0.4.33

### 1. SegmentedControl — sliding active pill + softer default radius
**Suggestion:** "there should be animation like the smooth transition when transitioning from
one tab to another. and keep the border radius to be less. lets have that be part of our
design system."

- The active pill was rendered directly on each button (`transition-colors` only), so it
  *jumped* between segments. Replaced with a single absolutely-positioned indicator that
  **slides** to the active segment: measured from the live DOM (`offsetLeft/Top/Width/Height`
  in a `useLayoutEffect`, re-measured via `ResizeObserver` for container/font/label changes)
  and animated with `transition-[left,top,width,height] duration-200 ease-out`. Honors
  `prefers-reduced-motion` (`motion-reduce:transition-none` → jumps, no slide). Positioned
  before paint so mounting doesn't animate — only selection changes do. Labels sit `z-[1]`
  above the pill; buttons no longer carry their own border/bg/shadow.
- **Default radius softened `full` → `lg`** (track 12px / segment 8px) — a rounded-rect
  instead of a full pill. Pass `radius="full"` for the old pill. Backward-compatible prop,
  default-only change.
- Verified: indicator slid `left 4px → 115px` on selecting Calendar; track radius 12px;
  white pill; transition property `left, top, width, height`.
- Files: `src/components/SegmentedControl.tsx`; docs: `segmented-control-demo.tsx`,
  `component-registry.ts` (radius default + knob → `lg`; description notes the slide).

## 2026-08-18 — v0.4.32

### 1. `TableShell` — the Customize trigger loses its border again
Reported: *"for the Customize button remove the borders, hover is right, above
table flex right of the table heading."*

- v0.4.28 gave this button `variant="outline"` because the original report was
  that the control "wasn't appearing". Seeing it boxed, the answer is that it was
  never a missing box — it was a missing hover affordance and, on the two wb-fe
  screens that hand-roll their own trigger, a transparent no-padding button. A
  bordered box makes a chrome utility compete with the table's real actions.
- Both branches (the `columns`-driven Popover trigger and the bare `onCustomize`
  fallback) are back to `variant="ghost"`: no border, no background, hover tint
  only — which is what makes it discoverable.
- The placement is unchanged and already correct: the heading row is
  `flex items-center justify-between`, so the title sits left and Customize sits
  right, above the table.
- The LABEL is deliberately untouched: `FloorPlanHub` locates this button by
  `textContent === "Customize"` to position its Export button beside it.

**Where:** `packages/design-system/src/components/ui/TableShell.tsx`

---

## 2026-08-17 — v0.4.31

### 1. `Tabs` — stop rebuilding the ResizeObserver every render; don't warn under SSR
Review follow-ups to v0.4.29/30, no behaviour change intended.

- The observer effect depended on the `tabs` ARRAY, which every consumer builds
  inline (`tabs={[{ id: 'all', … }]}`), so it got a new identity each render and
  the effect tore down and re-`observe`d the whole node set every time. Keyed on
  the joined tab IDs instead — the thing that actually decides which nodes to
  watch.
- `useLayoutEffect` in a component a Next.js app server-renders emits React's
  "useLayoutEffect does nothing on the server" warning. Added the standard
  `useIsomorphicLayoutEffect` guard.

- Files: `src/components/Tabs.tsx`.

---

## 2026-08-17 — v0.4.30

### 1. `Tabs` — correct the underline's horizontal offset (fixes v0.4.29)
v0.4.29 moved the measurement off `getBoundingClientRect()` (right call — the rect
is the transformed box) but computed the position as `el.offsetLeft -
list.offsetLeft`. The tablist is itself `position: relative`, so it IS the tabs'
offset parent: `el.offsetLeft` is already list-relative, and subtracting the
list's own offset removed the list's position within ITS parent — a constant
left shift (40px on the campaign modal, whatever the surrounding padding is).

Replaced with an `offsetLeftWithin(el, ancestor)` helper that accumulates
`offsetLeft` up the offset chain and stops at the ancestor. When the ancestor is
the offset parent the loop runs once and yields `el.offsetLeft`; when it is not,
it still lands in the right coordinate space. Transform-independence, which is
what v0.4.29 was after, is preserved.

Caught by measuring the live indicator against its active tab rather than by
eye: width matched to 0.1px, position was off by exactly the list's own offset.

- Files: `src/components/Tabs.tsx`.

---

## 2026-08-17 — v0.4.29

### 1. `Tabs` — the `underline` indicator stops sitting under the wrong tab
**Suggestion:** "in the campaign when we open modal the underline design on the additive
demand is not aligned with the additive demand but after clicking again it get fixed."

Two independent defects stacked up, both in how the sliding indicator was measured.

- **It never re-measured when the tabs themselves changed size.** `updateIndicator` only ran
  on `currentActive` / `variant`, so a tab that grew AFTER mount kept the old geometry. The
  common trigger is a count badge arriving when a fetch resolves: the tabs re-render wider,
  every tab after the first shifts right, and the underline stays where the badge-less
  layout put it — until the next click changed `currentActive` and forced a re-measure,
  which is exactly the "it fixes itself when I click again" symptom. Now a `ResizeObserver`
  watches the tablist and each tab, so real layout changes drive the re-measure instead of a
  guessed list of props.
- **It measured the TRANSFORMED box.** `getBoundingClientRect()` inside a `Dialog` running
  its `scale-95 → scale-100` entrance returns a box ~5% short, and those numbers were written
  back as untransformed CSS px — so the underline settled slightly narrow and slightly left
  even once the animation finished. Switched to `offsetLeft`/`offsetWidth`, which are
  transform-independent and already relative to the positioned tablist.

Also: the measurement moved to `useLayoutEffect`, so the indicator no longer paints one frame
at its unset default (`left:auto; width:0`) before snapping into place; and a tab's ref is now
DELETED on unmount, so the ref map cannot hand back a detached node (a zero-sized measurement)
or leave the observer watching one.

Only the `underline` variant was affected — `underline-pill` draws a per-button `border-b-2`
and measures nothing.

- Files: `src/components/Tabs.tsx`.

## 2026-08-17 — v0.4.28

### 1. `Input` — one clear cross, not two
**Suggestion:** "in search bar we get 2 cross when we insert text into it … only 1 should be
coming and only when there is text in the search box."

- Every search field in the portals is `Input` + `type="search"` + `clearable`. The
  component's own cross was already correct (`showClear = clearable && value.length > 0 &&
  !disabled`, and the trailing magnifier swaps out for it) — the **second** cross was the
  browser's native `::-webkit-search-cancel-button`, which nothing suppressed: the DS ships
  no preflight, and the consuming app's Tailwind preflight resets only
  `::-webkit-search-decoration`. Both crosses appear under the identical condition
  (non-empty value), so they always showed together in Chrome/Safari.
- Fixed with one shared `NATIVE_SEARCH_AFFORDANCE_RESET` class constant applied to **both**
  input render paths (the plain path and the `prefix`/`suffix` affix path), so a
  `type="search"` field is single-crossed however it is composed. Verified in the built
  `dist/styles.css`: `::-webkit-search-cancel-button{display:none}`.
- Lands everywhere at once: `TableShell`'s `FacetSearch` and `FacetMultiSelect` search,
  `Select`'s searchable dropdown, `ColumnFilterMenu`'s option search, and every app-level
  `Input type="search"`.
- Files: `src/components/Input.tsx`.

### 2. `TableShell` — the Customize button gets its box back
**Suggestion:** "Customize Button in table, flex right of the table section heading is not
correct (Box isn't appearing)."

- Both Customize triggers (the `columns`-driven `Popover` trigger and the bare `onCustomize`
  fallback) were hardcoded `variant="ghost"`, which per `buttonVariants` has no border and no
  background — only a hover tint, so the control read as bare text. Changed both to
  `variant="outline"`, the bordered variant.
- The `customizeLabel` text is deliberately unchanged: at least one consumer locates the
  button by `textContent === "Customize"` to position an adjacent action.
- Files: `src/components/ui/TableShell.tsx`.

### 3. `ColumnFilterMenu` — `sortKind` for type-correct sort wording
**Why:** consumers had forked this component to get date/number/severity sort wording, leaving
two divergent funnels in one app — the fork had the wording but no option search, the DS one
had the search but always said "A → Z", so a date column's sort menu read wrong next to a
searchable one that read right.

- New optional `sortKind?: "text" | "date" | "number" | "severity"` (default `"text"`, so
  existing behaviour is unchanged) selects the two Sort rows' labels: A → Z / Z → A,
  Earliest → Latest, Low → High, Most → Least urgent. The DS menu now carries both features,
  so the fork can be deleted and every funnel gets the >7-option search for free.
- `ColumnSortKind` is exported from the package root alongside `ColumnFilterMenuProps`.
- Files: `src/components/data-table/ColumnFilterMenu.tsx`,
  `src/components/data-table/index.ts`, `src/index.ts`.

---

## 2026-08-06 — v0.4.27

### 1. `DateRangePicker` — DS tokens, bounded paging, year jump
**Suggestion:** "Can you create this as ds component in our Design system folder and push the
design system." (Ported from the IRIS campaign-duration field, which had grown past what two
`DatePicker`s could express.)

**Landed on top of v0.4.26**, which shipped a first port of this component the same day
(`feat/date-range-picker`, published). That version was a direct copy of the app file, so it
carried app-only styling into the package: `--ds-text-primary` / `--ds-text-secondary` /
`--ds-text-placeholder` / `--ds-border-default` / `--ds-border-subtle` / `--ds-surface-grey` and
`--color-info-700` / `--color-info-50` are **not** defined in `src/tokens.css`, and the
`type-body` / `type-body-medium` / `type-caption` classes are **not** in DS `styles.css` — so
outside IRIS the field rendered with inherited type and unresolved colours. This release moves
every value onto real DS tokens with hex fallbacks (`--text-primary`, `--text-secondary`,
`--text-neutral`, `--border-default`, `--border-control`, `--surface-base`, `--surface-grey`,
`--surface-hover`, `--info-strong`, `--info-subtle`) and DS text utilities, per
[CLAUDE.md](./CLAUDE.md), and adds the gaps listed below (`maxDate`, floored/ceilinged month
paging, the year jump, day `aria-label`s, the docs page).

- **Two segments, one popover.** A range is picked as a whole, but the two ends aren't always
  equally editable: a campaign that has already launched can extend its end while its start is
  fixed. Two separate `DatePicker`s can't show that relationship, and a single merged field
  can't show the asymmetry — hence one bracketed control holding a `[Start] ⇄ [End]` pair.
  `startLocked` renders the start as read-only (grey `--surface-grey`, `disabled`, `aria-label`
  "Start date, locked"), points every calendar click at the end, blocks days before the fixed
  start, and opens the panel on the **end's** month so the user doesn't land on two months of
  blocked days.
- **Draft, then commit.** Selection lives in local state and only reaches `onChange` on **Done**;
  Cancel and re-opening restore the committed value, so a half-picked range can't leak out. Done
  stays disabled until both ends exist, with a "Pick an end date" hint beside it rather than a
  dead button that explains nothing.
- **Bounded paging.** `minDate` / `maxDate` mute and block out-of-range days *and* stop the month
  carets at the first/last month holding a selectable day — paging into a fully-greyed month was
  the main gap found in review. A left-aligned year `Select` (`yearsAhead`, default 5) makes a
  window a year out one pick instead of twelve caret clicks; the jump is a destination and the
  carets are a nudge, so they sit at opposite ends of the panel header rather than interleaved.
- **Composed, not re-implemented:** `Popover` (panel, focus trap, Escape, outside-click),
  `Select` (year), `Button` (Cancel / Done). Selection colour is info blue — endpoints
  `--info-strong`, band `--info-subtle` — not the brand accent, which is reserved for product
  voice. Day buttons carry a full `aria-label` ("Monday, August 10, 2026") plus `aria-pressed`,
  since a bare "10" out of two months of context announces nothing.
- Verified in the docs gallery (`/components/daterangepicker`): panel measures 496×343; endpoints
  compute `rgb(0,75,113)` with the band at `rgb(240,249,255)`; Done enables only once both ends
  are set and commits "Aug 10" / "Aug 20" to the segments (year dropped when both ends share one);
  with `minDate` = 1 Jan 2026 the Prev caret disables at January 2026; with `startLocked` the
  start segment is `disabled` on `#fafafa`, the panel opens on August and Aug 1–9 are blocked.
  Package `tsc` clean (no new errors) and `npm run build` clean.
- Files: `packages/design-system/src/components/DateRangePicker.tsx`,
  `docs/lib/component-registry.ts`,
  `docs/app/(docs)/components/[slug]/page.tsx`,
  `docs/app/(docs)/components/[slug]/demos/daterangepicker-demo.tsx` (new).
- Known gaps, deliberately not in this cut: no roving-tabindex keyboard grid (the calendar
  is still ~60 tab stops, arrows don't move between days), no Clear action, and the panel is a
  fixed 496px rather than collapsing to one month on narrow screens.

---

## 2026-07-13 — v0.4.25

### 1. Form controls — proper disabled treatment (grey fill, not a flat fade)
**Suggestion:** "the disabled UI does not look disabled … background color and border needs to
be like this [Figma], even the font color." (Figma W&B-Shareable node 1793-7531.)

- Disabled inputs used `opacity-50`, which just faded the whole field ~half — it didn't read
  as disabled. Replaced across `Input` / `Textarea` / `Select` with a defined treatment from
  Figma: **grey fill `--surface-grey` (#fafafa, new token = Figma Surface/Grey / Neutral-50),
  border stays `--input` (#d4d4d8), text → `--muted-foreground`** (readable muted, ≈ Figma
  Neutral-600), full opacity, `cursor-not-allowed`. Dark mode `--surface-grey` = #18181b.
- Verified computed on the disabled Input: bg `rgb(250,250,250)`, border `rgb(212,212,216)`,
  text `rgb(75,85,99)`, opacity 1.
- Files: `src/tokens.css`, `src/components/{Input,Textarea,Select}.tsx`.

### 2. Input — `prefix` / `suffix` inline text (Figma 1793-7531)
**Suggestion:** "can we have the prefix and suffix part of it? make them part of test examples."

- New `prefix` / `suffix` props (ReactNode) render inline text INSIDE the field — e.g.
  `prefix="$"`, `suffix="kg"`, or `prefix="https://" suffix=".com"`. Distinct from
  `iconLeft`/`iconRight` (absolute icon slots): when set, a **flex box owns the
  border/fill/focus-ring** (via `focus-within`) and the input sits inside it borderless, so
  affixes are true inline segments that shift the input — matching Figma's `$ 54.74` (prefix
  muted `text-muted-foreground` / Neutral-600, value primary). Composes with `clearable` and
  carries the same hover/focus/error/disabled states as the plain input.
- Verified: wrapper border `rgb(212,212,216)`, input `border 0`, focus-within → black border
  + ring; `$`/`kg`/`https://…​.com` all render. Demo gains a "With prefix / suffix" example;
  registry documents prefix/suffix + icons + clearable.
- Files: `src/components/Input.tsx`; docs: `input-demo.tsx`, `component-registry.ts`.

## 2026-07-12 — v0.4.24

### 1. Form-control resting border darkened (`--input`)
**Suggestion:** "the input field border is a bit too light … similarly for the select … and
even the textarea component."

- All form controls resolve their resting border from `--input`, which sat at the lightest
  neutral (`#e4e4e7` = zinc-200, same as `--border`). Bumped **`--input` → `#d4d4d8`**
  (zinc-300) light / **`#27272a` → `#3f3f46`** (zinc-700) dark — one step more defined so
  fields read clearly against the surface, while `--border` (dividers, card/table chrome)
  stays at zinc-200. Progression preserved: resting `#d4d4d8` → Input hover
  `--border-control` (#9f9fa9) → focus black.
- One-token change, so it lands consistently on every `border-input` consumer — Input,
  Textarea, Select (+ TableShell filter triggers), plus Radio / Slider / Button-outline —
  no per-component drift. Verified computed border `rgb(212,212,216)` on Input, Select
  trigger, and Textarea.
- Files: `src/tokens.css`.

### 2. Input — start/end icon usage documented in the demo
**Suggestion:** "make sure we have the option to add icon at the start or end of the input."

- No component change needed — `Input` already supports `iconLeft` / `iconRight` (start-icon
  auto-pads `pl-9`, end-icon `pr-8`, yielding to the clear ✕ when `clearable` has text). The
  capability just wasn't shown, so added a "With icons (start / end)" example to the docs
  demo (search magnifier at the start, envelope at the end). Docs-only.
- Files: `docs/.../demos/input-demo.tsx`.

## 2026-07-12 — v0.4.23

### 1. KPI hero value calmed to 24px
**Suggestion:** "I think the font size of 18 is too big for the overall ui here."

- The hero value stepped down 28px → **24px** (currency symbol 16px → 15px) across all
  three variants — still enough mass to anchor the card (a bump over the original 22px),
  but proportioned to the 14px title instead of shouting. Heights verified unchanged at
  exactly 128px on stat/progress/breakdown. CLAUDE.md standard updated to 24px.
- Files: `src/components/KPI.tsx`.

## 2026-07-12 — v0.4.22

### 1. KPI cards — remove the 320px max-width
**Suggestion:** "do KPI cards have max width? … we need to remove that."

- Every KPI card variant capped at `max-w-[320px]` + `mx-auto` (a hardcoded literal, not a
  token). Removed both from all four variants — cards now fill their `KpiGrid` cell / container
  (`w-full`, computed `max-width: none`). The docs demo's "Card Width" knob still wraps the
  example at a fixed width; that's a playground control, not the component.
- Files: `src/components/KPI.tsx`.

### 2. KPI breakdown card — info icon 2px optical alignment
**Suggestion:** "in the breakdown card the info icon seems to be 2 px above."

- The stat/comparison variants nudge the title-row info icon down `translate-y-[2px]`; the
  shared `KpiInfoIcon` (used only by the breakdown card) lacked the nudge, so it sat ~2px
  high. Added the same `translate-y-[2px]` + `leading-none`. Verified `translate: 0px 2px`
  computed on the icon.
- Files: `src/components/KPI.tsx`.

### 3. KpiProgressCard — recast in the breakdown-card layout (bar kept)
**Suggestion:** "can we have the progress variant look like the breakdown component while
keeping the progress still part of it?"

- `KpiProgressCard` now renders the breakdown card's vertical stack — truncating title +
  the STANDARD `info` icon (new `info?: boolean | string` prop, same contract as
  `KpiBreakdownCard`), the 22px value (currency split), and the single-line detail — inside
  the token-defined frame (`--kpi-card-pad` / `--kpi-card-min-h` / `--kpi-stack-gap`), with
  the **progress bar kept** as the bottom row (detail + bar read as one block, 5px gap;
  `tone` / `progressColor` / `progressGradient` / `showMeta` unchanged).
- **Height is NOT compromised — both cards clamp to EXACTLY `--kpi-card-min-h` (128px):**
  the last block (detail+bar on progress, detail line on breakdown) is pinned to the card's
  bottom with `mt-auto` instead of a fixed third gap. The breakdown card previously
  overshot the token by ~1px (fixed 16px gaps summed to 129), which made the two variants
  visibly jump 1px when toggling; now both measure 128.0px with a stable top edge and the
  last line flush 16px (card pad) from the bottom.
- **Internal rhythm (per follow-up "keep the number close to the heading"):** the value hugs
  the title at `--text-stack-gap` (4px) — the standard body↔label stack spacing — so the top
  reads as ONE cluster, and the freed space flows to the bottom-pinned detail block, giving
  it its own room.
- **HERO value + muted detail (final composition, after a rendered A/B lab at `/kpi-lab`):**
  the breakdown card kept reading as "a lot of white space below" because its lone detail
  line lacks the mass the progress bar gives the other variant — a spacing problem no gap
  permutation could fix. Resolution: the VALUE is the hero — bumped 22px → **28px** on both
  cards (currency symbol 14→16px) so the number absorbs the card's vertical mass, and the
  detail line drops to **`text-muted-foreground`** for a real title → VALUE → detail
  hierarchy. The breakdown's detail sits FLUSH at the bottom (16px pad only — the reserved
  30px "phantom bar zone" is gone); the progress keeps detail + bar bottom-pinned. Verified:
  heights 128.0/128.0, value 28px both, middle gap 20px (breakdown) / 8px (progress), no
  dead band. The stat/comparison variants are untouched.
- Backward compatible: legacy freeform `icon` still renders; `layout` / `compactAt` are
  accepted but `@deprecated` (the card is always the vertical stack now, so the
  ResizeObserver compact switch is gone).
- Demo + registry moved to the `info` prop. Verified: frame matches breakdown (128px min-h,
  16px gap/pad), order title → value → detail+bar, bar fills 78.5%.
- Files: `src/components/KPI.tsx`; docs: `kpi-demo.tsx`, `component-registry.ts`.

### 4. KpiStatCard — same breakdown composition, trend badge intact
**Suggestion:** "can we have the stat ui be like how we have the breakdown but have the up
and down growth icon style intact?"

- `KpiStatCard` now uses the family composition: token frame (`--kpi-card-pad` /
  `--kpi-card-min-h`), truncating title + standard `info` icon (new `info?: boolean | string`
  prop), 28px HERO value at `--text-stack-gap` under the title — and the **`KpiTrendBadge`
  untouched** (same up/down/neutral tonal pill + TrendUp/TrendDown/Minus icon), bottom-pinned
  with `mt-auto` in the same zone the other variants use. The badge's 30px height matches the
  progress card's detail+bar block, so all three variants share identical geometry. Optional
  `subtitle`/`sparkline` render in a muted row under the badge.
- Backward compatible: legacy freeform `icon` still renders; `layout`/`compactAt` accepted but
  `@deprecated` (ResizeObserver compact switch removed — the now-unused `assignRef` /
  `DEFAULT_KPI_COMPACT_AT` helpers were deleted; `KpiCardLayout` stays exported, deprecated).
- Demo + registry moved to the `info` prop (the hand-rolled Tooltip+Info snippet is gone from
  the examples). Verified: 128px height, 28px value, 4px title→value, badge pinned 16px from
  the bottom, up (green + TrendUp) and down (red + TrendDown) states intact.
- **Badge hugs its content** (follow-up): the bottom `flex-col` stretched the badge to the
  full card width by default — added `items-start` so the pill sizes to its text (measured
  151px vs 288px inner width).
- Files: `src/components/KPI.tsx`; docs: `kpi-demo.tsx`, `component-registry.ts`.

## 2026-07-10 — v0.4.21

### 1. Input — hover darkens the border
**Suggestion:** "on hover it should highlight the input borders a bit so you know you are over
the input field."

- `Input` now darkens its border on hover from the resting `--input` (`#e4e4e7`) to
  `--border-control` (`#9f9fa9`) — a mid-neutral that reads as "you're over the field" without
  looking focused. `hover:border-[var(--border-control,#9f9fa9)]`, gated behind `!hasError`
  (invalid inputs keep their destructive border) and beaten by focus/active (`!border-black`).
  `border-color` was already in the transition list, so it eases smoothly.
- Files: `src/components/Input.tsx`.

### 2. Select — multi-select, checkboxes, per-item icons, and searchable
**Suggestion:** a run of requests — "update the select component to have the multi select
feature", "the multi select should have checkbox", "duotone icon on left", "add … search
ability", "user should be able to just enable or remove the search option."

- **`multiple` mode (backward-compatible):** pass `multiple` and `value`/`defaultValue`/
  `onValueChange` become `string[]`. Picking an option TOGGLES it and the menu stays open; the
  trigger summarizes as the single label or "N selected". Single-select behavior is unchanged.
- **Checkboxes in multi mode:** each option renders the DS `Checkbox` in the gutter (display-
  only — the row's click drives the toggle); single-select keeps its checkmark.
- **Per-item `icon`:** `SelectItem` takes an `icon` (Phosphor duotone, sized to the text),
  rendered on the left and mirrored on the trigger when that option is selected.
- **`searchable`:** a search field (composed DS `Input`) pinned atop the dropdown filters
  options by label — auto-enabled for lists > 7 (matching the DS >7 filter-search standard),
  overridable with `searchable` / `searchable={false}`. Empty groups + their labels hide, a
  "No results" row shows when nothing matches, and the query resets on close. The docs Select
  playground exposes a **Searchable** knob to enable/remove it live.
- All verified in the docs preview (toggle counts, checkboxes, icon on trigger, live search
  filtering + group hiding + No-results + query reset). `Select` stays a single component —
  no separate multi/search variant.
- Files: `src/components/Select.tsx`; docs: `select-demo.tsx`, `component-registry.ts`.
- Follow-up (not in this release): point the v0.4.19 inline `multi-select` FilterFacet at this
  fuller `Select` so there's one multi-select implementation.

## 2026-06-14

### 1. TableShell — filter band stacks left-aligned at narrow breakpoints
**Suggestion:** "as breakpoint size reduces … the filters [should] stack [to the] next
line. The filters should align to left side."

- **Bug:** the filter group used `sm:ml-auto` to sit right of the search (Figma desktop
  layout). But `ml-auto` consumes all free space to a flex item's left, so when the group
  *wrapped* to its own line it hugged the **right** edge instead of aligning left.
- **First pass (viewport breakpoint, superseded):** moved the switch to `lg`. This still
  mis-fired at iPad-landscape (1024px = `lg`): `ml-auto` engaged but the filter set didn't
  fit one line in the available band width, so it wrapped right again.
- **Fix (container query):** made the filter band a `@container/tsfilter` and keyed the
  layout off the **band's own width**, not the viewport — `w-full @4xl/tsfilter:w-auto`
  + `@4xl/tsfilter:ml-auto` on the filter group, and `w-full
  @4xl/tsfilter:w-[var(--table-search-width)]` on the search. Below ~896px of band width
  the search is full-width and filters stack left; above it, search is fixed-width and
  filters right-align on one line. Correct regardless of sidebars/consumer width.
- Verified in the full-page playground at band widths above and below the threshold —
  left-aligned stacked when narrow, Figma right-aligned single line when wide.
- Files: `src/components/ui/TableShell.tsx`.

### 2. Table — responsive card layout below `md` (fix overlap)
**Suggestion:** "lets make the table responsive."

- The legacy compound `Table` already had a `max-md:` card layout (header hidden, each
  row → a bordered card, each cell → a label/value flex row keyed off `data-label`), but
  it rendered **broken**: cards overlapped because the body's fixed row height
  (`[&>tr]:h-[56px]`) was never released in card mode, clamping every stacked card to 56px.
- **Fix:**
  - `TableBody`: added `max-md:[&>tr]:h-auto` so cards grow to their content below `md`
    (this was the root cause of the overlap).
  - `TableCell`: **stacked card layout** — `max-md:flex max-md:flex-col
    max-md:items-start max-md:gap-1 max-md:text-left max-md:w-full` puts the `data-label`
    above the value, left-aligned, for every variant (avatar+name, status dots, pills,
    dates, inline input). Plus `max-md:[&>:last-child]:min-w-0` and
    `max-md:[&_span]:whitespace-normal` so long values wrap inside the card (variant spans
    hardcode `whitespace-nowrap` for the desktop table).
- **Why stacked (not label-left/value-right):** right-aligned values went ragged on
  multi-line content and the party avatar floated in the empty middle of the row. Stacking
  groups the avatar tight to the name and reads cleanly top-to-bottom.
- Desktop layout unchanged (all rules are `max-md:`-scoped). Verified in the docs preview
  at mobile (clean stacked cards) and desktop (unchanged table).
- Note: `DataTable` (the standard) handles mobile via its opt-in `renderMobileCard` prop;
  this fix is for the deprecated `Table` that `TableShell` still composes (retired v0.5.0).
- Files: `src/components/Table.tsx`.

### 3. Orders table — bespoke mobile card from Figma (1489-19901)
**Suggestion:** "the design for mobile table is looking pretty bad. we need to make it
like this — implement this design from Figma. consider all parameters."
[Figma: HMTX-Portal, node 1489-19901.]

- The generic `Table` card transform (#2) reads as a flat label/value list — fine as a
  fallback, but the Figma calls for a **curated, structured** Orders card that a generic
  CSS transform can't derive (it's semantic). So the showcase now renders a bespoke card.
- **Layout (exact to Figma):** header = navy Package avatar (`--info-strong`) + "HD PO
  Number" / linked PO# (`--text-link`) + copy glyph, with a star (watchlist) on the right;
  **Status** as its own highlighted pill-bar (`--muted` bg, `rounded-[12px]`, subtle
  two-layer shadow) — label left, status label + progress dots right; **Ship to** = label
  + info-tinted initials avatar (`--info-subtle`) + name/subtitle; then **Order Date | ETA**
  and **Warehouse | Halstead PO #** as 2-column pairs. Type/spacing per the Figma spec
  (14/22 values, 13/1.4 labels, 12/18 subtitle, 8px stack gap, 12px card padding).
- Reuses exported helpers — `TABLE_STATUSES`, `statusToneColor` (dot fill, consistent with
  the desktop dots), `formatTableDate` — so dates/dots match the desktop table.
- Wired into `TableShell` children: `md:hidden` card stack + `hidden md:block` desktop
  table, so the real table is untouched ≥ `md` and the cards own < `md`.
- Lives in the **docs showcase** (`table-shell-playground.tsx`), not the package: the field
  set/grouping is app-specific (Orders), so it's a consumer composition over DS primitives,
  not a new DS primitive. (If a generic table-card API is wanted later, `DataTable`'s
  `renderMobileCard` is the home for it.)
- Verified in the preview at mobile (matches Figma) and desktop (real table, cards hidden).
- Files: `docs/app/components/table-shell-playground.tsx`.

### 4. Tooltip — ship its own entrance animation (consumer parity)
**Suggestion:** "the tooltip on hover … is not showing the same when I use this as a
published component in another website" (looks right in the package demo).

- **Root cause:** the Tooltip used the `tailwindcss-animate` utilities `animate-in
  fade-in-0 zoom-in-95`. That plugin runs in the **docs** Tailwind build but is **not**
  part of the package's `dist/styles.css` (confirmed: `grep animate-in dist/styles.css`
  → 0). So consumers importing our `styles.css` had those class names with no rule — and
  with some Tailwind setups `fade-in-0`/`zoom-in-95` leave the bubble stuck at
  `opacity:0` / mis-scaled. The docs site masked it (its own Tailwind had the plugin).
- **Fix:** added a self-contained `.ds-tooltip-in` class + `@keyframes ds-tooltip-in` to
  `src/styles.css` (the existing "classes the DS references, shipped so consumers don't
  redefine them" block) and switched both Tooltip variants to it. **Opacity-only** fade —
  the tooltip uses `translate` for centering, so a transform-based zoom would fight it.
  Now compiled into `dist/styles.css` (verified), so it renders identically everywhere.
- Verified in the preview: hovering the SideNav rail shows the inverse bubble with
  `animation-name: ds-tooltip-in`, `#18181b` background, opacity settling to 1.
- **Still latent (same class of bug, not yet fixed):** `Select` and `DatePicker` also use
  `animate-in/fade-in/zoom-in` (`Select.tsx:337`, `DatePicker.tsx:143`). Their dropdowns
  will have the same consumer gap — worth the same treatment if confirmed. *(Fixed in
  entry 5 below.)*
- Files: `src/styles.css`, `src/components/Tooltip.tsx`.

### 5. Select & DatePicker — ship their own dropdown entrance animations (consumer parity)
**Suggestion:** follow-up to entry 4 — the same `tailwindcss-animate` gap was confirmed
latent on the Select and DatePicker dropdowns.

- **Root cause:** identical to the Tooltip. `Select.tsx` used `data-[state=open]:animate-in
  data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95` and `DatePicker.tsx` used
  `animate-in fade-in slide-in-from-top-1 duration-200`. Those utilities come from the
  `tailwindcss-animate` plugin, which runs in the docs Tailwind build but is **not**
  compiled into the package's `dist/styles.css` — so consumers importing our `styles.css`
  got the class names with no rule (and, with some setups, a stuck-`opacity:0` dropdown).
- **Fix:** added self-contained `.ds-select-in` / `.ds-datepicker-in` classes +
  `@keyframes ds-select-in` / `ds-datepicker-in` to `src/styles.css` (the same shipped
  `@layer components` block) and switched each component off the plugin utilities.
  `ds-select-in` is **opacity-only** (the listbox popper relies on `translate-y-1` for its
  offset, so a transform-based zoom would fight it); `ds-datepicker-in` is opacity + a
  small `translateY(-0.25rem)→0` slide, which is safe because the calendar is positioned
  via `top`/`left`, not a transform.
- Verified: after `npm run build`, both classes and both `@keyframes` appear in
  `dist/styles.css`; in the docs preview the Select listbox opens with
  `animation-name: ds-select-in` (fades 0→1) and the DatePicker dialog opens with
  `animation-name: ds-datepicker-in`.
- Files: `src/styles.css`, `src/components/Select.tsx`, `src/components/DatePicker.tsx`.

### 6. DataTable — two-line `col` cell layout made gapless (0px standard)
**Suggestion:** "the stacking params in this [date] cell should apply to all cells with a
main body line + a secondary label line — make the 0px gap a standard."

- The 0px two-line stack (`flex flex-col`, no gap; the 22px/18px line-heights provide the
  separation) was already the standard in the legacy `Table` (`id`/`party`/`date`
  variants) and documented in CLAUDE.md. But `DataTable`'s `col` cell layout — the
  "primary + secondary line" stack — still carried `gap-[10px]`, so two-line cells in the
  standard table were inconsistent.
- **Fix:** dropped the gap from `CELL_LAYOUTS.col` (now `flex flex-col justify-center
  items-start h-full min-w-0 overflow-hidden`). The horizontal `row`/`center`/`end`
  `gap-[10px]` (icon↔text) are unchanged. Status (dots + label) keeps its own `gap-1`.
- Tightened the CLAUDE.md standard to name both implementations (DataTable `col`, legacy
  `Table` variants) as the single home for body+label cells.
- Files: `src/components/data-table/DataTable.tsx`, `CLAUDE.md`.

### 7. PanelAlert — drop `badge` + `details` props (**breaking**)
**Suggestion:** trim `PanelAlert` to its core shape; the `badge` and stacked `details`
slots were unused noise.

- **Breaking API change** (PanelAlert is publicly exported via
  `components/ui/panel`): removed the optional `badge?: string` and `details?: string[]`
  props and the markup that rendered them (the top-right badge pill, the stacked
  `details` lines, and the `!details` guard around `boldText`). `boldText` now renders
  whenever set. Remaining props: `type`, `title`, `description`, `boldText`.
- **Consumer impact:** any consumer passing `badge` or `details` will get a TS error and
  lose that rendered content; migrate `details` content into `description`/`boldText`.
- Docs demo + registry updated to drop the removed props.
- Files: `src/components/ui/panel/PanelAlert.tsx`,
  `docs/.../demos/panel-alert-demo.tsx`, `docs/.../demos/detail-panel-demo.tsx`,
  `docs/lib/component-registry.ts`.

### 8. Tooltip (inverse) — pin bubble radius to 12px so the pointer joint flows in consumers
**Report:** "allison side navigation is not showing the pointing svg's design correctly …
the flowy jointing points are not working right" (the SideNav rail tooltip in the Allison
consumer app, on published 0.4.6).

- **Root cause — docs-masks-consumer radius mismatch.** The inverse tooltip bubble used
  `rounded-lg`, which compiles to `border-radius: var(--radius-lg)`. Our shipped tokens set
  `--radius-lg: .5rem` (**8px**) — but the **docs** `globals.css` overrides the scale to
  `--radius-lg: .75rem` (**12px**). The curved pointer SVG is geometrically tuned to flow
  into a **12px** corner, so it looked right in the docs (12px) but every real consumer
  (Tailwind default / our shipped 8px, confirmed live in Allison) got a tighter 8px corner
  → the pointer↔bubble joint read blunt/notched instead of flowing.
- **Verified the diagnosis in the actual consumer:** measured Allison's rail tooltip — every
  value (pointer 13×26, `left:-9px`, `translate:0 -50%`, 4px tuck, dark bg) matched the docs
  **except** bubble radius (8px vs 12px). Forcing 12px live made the joint flow.
- **Fix:** hard-pin the bubble to `rounded-[12px]` (explicit arbitrary value, so it is 12px
  in every environment regardless of the consumer's `--radius-*` scale). Did **not** touch
  the `--radius-lg` token — that would resize every `rounded-lg` component across all
  consumers. Per the consumption-robustness standard (don't depend on a consumer's Tailwind
  scale; pin the value).
- Verified: rebuilt, copied dist into Allison's `node_modules`, reloaded — the rail tooltip
  bubble now computes 12px and the pointer joint flows, matching the docs. Docs unchanged
  (`rounded-[12px]` is 12px there too).
- Files: `src/components/Tooltip.tsx`.

### 9. Progress — gradient fills (Figma color-placement) across all semantics + disabled
**Suggestion:** "in the progress we need to use gradient design like this color placement
structure … make sure we have all semantic colors in the progress including disabled."
[Figma: Iris-Shareable, node 740-18842.]

- **Figma structure:** the fill is a linear gradient where the **light** tint is held flat
  across the trailing ~54% and only ramps to the saturated **dark** shade over the leading
  ~46% (dark at the very tip) — matching the Figma stops (dark @ offset 0 = tip, light @
  offset 0.4615 then held), on a `#E4E4E7` (Neutral/200) pill track. Implemented as a
  3-stop ramp `light 0% → light 54% → dark 100%`. The blue bar is exact: `#234687` (dark,
  tip) / `#89A9E5` (light). An earlier 2-stop even fade was wrong — corrected to the hold.
- **Tokens** (`tokens.css`): repurposed the existing `--gradient-progress-*` tokens to this
  structure — blue is the Figma pair; green/amber/red are derived dark→light pairs to the
  same placement; added `--gradient-progress-neutral` (disabled) and `--progress-track`
  (Figma Surface/active). Dark theme overrides the track (`#3f3f46`) + neutral ramp; the
  semantic gradients are inherited. CSS `90deg` runs left→right and the fill grows from the
  left, so the dark stop lives at `100%` (the tip).
- **Component** (`Progress.tsx`): the linear fill and the `CircularProgress` stroke now use
  these gradients (linear via inline `background-image` with a full-gradient hex fallback —
  multi-value, so inline only per the consumption-robustness rule; circular via an SVG
  `<linearGradient>` whose stops mirror the tokens). Track uses `--progress-track`. Added a
  **`disabled`** prop on both (neutral grey gradient + `opacity-70` + `aria-disabled`).
  `striped` is now an additive overlay child so it composes over the gradient instead of
  replacing it; `indeterminate` unchanged.
- **Variants:** `default`/`success`/`warning`/`error` plus a new **`neutral`** (black /
  charcoal: `#a1a1aa` held → `#232122` tip; inverts to a light ramp on dark so it stays
  visible). Additive — no breaking API change. The disabled state has its own
  `--gradient-progress-disabled` token (grey), freeing `--gradient-progress-neutral` to be
  the black variant.
- Docs demo + registry updated: `disabled` knob/prop added, plus a "Semantic gradients +
  disabled" gallery (all four variants + disabled, linear and circular).
- Verified in the docs preview: each bar reads darker at the leading edge per the Figma
  spec; disabled is the muted grey ramp.
- Files: `src/tokens.css`, `src/components/Progress.tsx`,
  `docs/.../demos/progress-demo.tsx`, `docs/lib/component-registry.ts`.

### 10. Select — dropdown fits the longest option (≤280px, then wraps); trigger ellipsis; opt-out checkmark
**Report:** "the select component needs a lot of fixes. like when it is selected, it should
either wrap the text in next line, or extend the width of the dropdown to match the width
of the longest text in the dropdown." (Trigger element launched from the docs.)

- **Dropdown popup** (`SelectContent`): was hard-pinned to `width = triggerRect.width`, so a
  long option was clipped (`SelectItem` used `truncate`). Now the popup is
  `width: max-content` with `minWidth = trigger width` and a `maxWidth` of **280px** — the
  Material Design simple-menu max (5 × 56dp); past it readability drops, so options wrap
  (`whitespace-normal break-words`) instead of growing wider. Also capped to the viewport's
  right edge, and a trigger wider than 280px still wins (a full-width select isn't shrunk).
  So the list **extends to the longest option up to 280px, then wraps**.
- **Trigger** (`SelectTrigger`): **unchanged behavior** — stays a fixed-height, single-line
  control and truncates a too-long selected value with an ellipsis (`[&>span]:line-clamp-1`).
  It deliberately does **not** wrap or grow; the full text lives in the open list, not the
  closed trigger. (An interim build briefly made it wrap — reverted per the design intent.)
- Docs demo gained a deliberately long option ("Honeycrisp apples from the orchard") so the
  dropdown's extend-then-wrap behavior is exercised. No API change.
- **Opt-out checkmark** (`hideCheck`): new boolean on `<Select>` (default `false` — checkmark
  shown, unchanged). When `true`, the selected-item check in the dropdown is not rendered and
  its left gutter is dropped (`pl-8` → `pl-2` on both `SelectItem` and `SelectLabel`, kept in
  sync via context) so option/label text aligns flush-left. Additive, backward compatible.
- Reference: Material Design Menus (max width 280dp). https://m2.material.io/components/menus
- Files: `src/components/Select.tsx`, `docs/.../demos/select-demo.tsx`.

### 11. SegmentedControl — new component (pick-one pill toggle, 3 sizes)
**Suggestion:** "[the docs KnobPanel variant switcher] — let's have a page for it and have it
published in 3 different sizes."

- The pill toggle was docs-only UI inlined in `KnobPanel`; promoted to a real, exported DS
  component. `SegmentedControl` takes `options[]` ({ value, label, disabled? }), is
  controlled or uncontrolled (`value`/`defaultValue` + `onValueChange`), and ships three
  sizes — **sm / md / lg** (segment heights 24 / 28 / 36px; track 28 / 36 / 44px) — and a
  **`radius`** prop (`full` pill default / `lg` / `md` / `sm` / `none` square). Radius uses
  explicit px (not the `--radius-*` scale) so it's identical across consumers, with segments
  nested ~4px tighter than the track for concentric corners.
- Active segment lifts onto a white surface (`bg-background` + `border-border` + `shadow-sm`);
  inactive segments are `text-muted-foreground` with a hover. Matches the existing chrome
  (same tokens the Select/inputs use).
- **Accessibility:** `role="radiogroup"` + `role="radio"` segments with roving `tabIndex`
  and full arrow-key / Home / End navigation (selection follows focus, disabled segments
  skipped). Optional `fullWidth` stretches segments to equal widths; `disabled` covers the
  whole control or per-option.
- Exported from `index.ts`; docs page added (registry entry + demo with an interactive
  preview and a three-size gallery; wired into the `[slug]` demo map). Closest existing
  alternatives noted in the docs: `Tabs` and `Radio` (card).
- Files: `src/components/SegmentedControl.tsx`, `src/index.ts`,
  `docs/.../demos/segmented-control-demo.tsx`, `docs/lib/component-registry.ts`,
  `docs/app/(docs)/components/[slug]/page.tsx`.

### 12. Checkbox — disabled state made evident for any colour vision
**Report:** "the disabled checkbox is not looking evident for a color blind."

- **Bug:** disabled used only `opacity-50`, and only on the input (border) + label. The
  filled background is a *sibling* of the input, so its opacity never changed — a
  disabled-**checked** box kept the full dark `--primary` fill + checkmark, nearly identical
  to an enabled one. The only cue was a faint border / dimmed label — too subtle, and a
  pure-opacity shift is a weak signal (WCAG 1.4.1 — don't rely on colour/shade alone).
- **Fix:** disabled is now a clear **achromatic grey** treatment (distinguished by
  lightness, not hue — so it reads for any colour vision):
  - border → `--border-control` grey (overrides `checked:border-primary`),
  - fill (the sibling layer now reacts to `peer-disabled`): unchecked → `--muted` (light
    grey), checked/indeterminate → `--border-strong` (#71717b mid-grey, white check ≈ 4.7:1),
    via a two-pseudo `peer-checked:peer-disabled:` rule that outranks `peer-checked:`.
  - dropped the box `opacity-50` (solid grey is more evident than translucent); label/helper
    keep their dim. All greys are theme tokens with hex fallbacks, so dark mode works too.
- Docs demo gained a States gallery (enabled vs disabled × unchecked/checked/indeterminate +
  error) so the disabled greys are visible side-by-side. No API change.
- **Follow-up (post-0.4.12):** the first cut used a two-pseudo `peer-indeterminate:peer-disabled:`
  rule which *lost* to `peer-disabled:bg-muted` (equal specificity, Tailwind variant sort
  order) — so disabled-**indeterminate** kept the light muted fill and its white dash was
  invisible. Rebuilt both disabled-active fills as arbitrary peer selectors
  (`peer-[:disabled:checked]:` / `peer-[:disabled:indeterminate]:` → `:is(.peer:disabled:…)`,
  one higher-specificity level) so they win regardless of source order. Verified: disabled
  checked **and** indeterminate both render the grey fill (#71717b) with a visible mark.
- Files: `src/components/Checkbox.tsx`, `docs/.../demos/checkbox-demo.tsx`.

### 13. Tabs — leading icon (icon + text) supported in every variant
**Suggestion:** "in the tabs component … have text and icon both at once — icons part of
the tab title."

- `TabItem.icon` already existed but was only rendered by the `underline-pill` variant; the
  `underline` / `pills` / `bordered` variants ignored it and drew label-only. Now the
  leading icon renders before the label in **all** variants (icon + text). `tone:'critical'`
  tints it red everywhere too (was underline-pill-only).
- Icon size tracks the tab `size` (sm 14 / md 16 / lg 18) and uses the Phosphor `duotone`
  weight when active, `regular` otherwise, matching the underline-pill treatment. Purely
  additive — tabs without an `icon` are unchanged.
- Docs demo gained an "Icon + text" example; registry `tabs` prop doc notes `icon`/`tone`.
- Files: `src/components/Tabs.tsx`, `docs/.../demos/tabs-demo.tsx`, `docs/lib/component-registry.ts`.

### 14. Tooltip — portal past `overflow:hidden` + theme-inverse background (standard)
**Suggestion:** "make sure the tooltip is still fully visible even if the container has
hide-overflow; light theme = dark tooltip, dark theme = white tooltip. Keep that as standard."

- **Overflow / clipping:** the tooltip was positioned inline (absolute, relative to the
  trigger), so an ancestor with `overflow:hidden` (or `clip`/`scroll`) clipped it. It now
  renders through `ReactDOM.createPortal(…, document.body)` — it can never be clipped by an
  ancestor, only the viewport. Position is computed in document coords from the trigger rect
  measuring the trigger + tooltip and placing the box in document coords, re-anchored on
  scroll (capture) + resize. Works for both variants and all sides/aligns.
- **Viewport collision (auto-flip + clamp):** if the preferred side lacks room near a
  viewport edge, the tooltip flips to the opposite side (top↔bottom, left↔right); the
  cross-axis is then clamped so it never renders off-screen. Guarded on a known viewport
  size (`clientWidth`/`innerHeight` > 0) — degenerate/headless 0-size environments fall
  back to the preferred side without clamping. Verified: a `side="top"` trigger pinned to
  the top edge flips below and stays fully within the viewport.
- **Theme-inverse colour (now the standard for both variants):** `--surface-inverse` is now a
  true theme-inverse — `#18181b` in light, flips to `#fafafa` in `.dark` — with a new
  `--surface-inverse-foreground` (`#fafafa` light / `#18181b` dark). Both `default` and
  `inverse` tooltips use `bg-[var(--surface-inverse)] text-[var(--surface-inverse-foreground)]`,
  so the bubble is **dark on light theme, light on dark theme**. (`default` previously used the
  light popover surface — this is a deliberate visual change to make the inverse look standard.)
- Verified live: default tooltip portals to `<body>` (parent === body), dark `#18181b`/light
  `#fafafa` in light theme and flips to `#fafafa`/`#18181b` under `.dark`.
- Files: `src/components/Tooltip.tsx`, `src/tokens.css`, `docs/lib/component-registry.ts`.

### 15. Select — Input-matched sizes + viewport-aware dropdown (flip/clamp)
**Suggestion:** "multiple height sizes for Select same as the Input field; the dropdown must
stay visible even under `overflow:hidden`; and like the tooltip, flip/adjust near a viewport
edge (left/right/top/bottom) so it's always visible."

- **Sizes match Input exactly:** `SelectTrigger` `size` sm/md/lg now uses
  `h-7 px-2.5 text-xs` / `h-8 px-3 text-sm` / `h-9 px-3 text-base md:text-sm` — identical to
  the Input field (sm was `px-2`, lg was `text-sm` before). Exposed as a docs knob.
- **`size` on the `Select` root (follow-up):** `size` was only on `SelectTrigger`, which is
  easy to miss — `<Select size="lg">` did nothing. `size` is now accepted on the root and
  propagated to the trigger via context (an explicit `SelectTrigger size` still wins), so it
  works whichever way it's set. Demo sets it on the root.
- **Overflow:** `SelectContent` already portals to `document.body`, so an `overflow:hidden`
  (or clip/scroll) ancestor can't clip it — confirmed and kept.
- **Viewport collision (new):** the listbox now measures the trigger + itself and:
  flips **above** the trigger when there isn't room below (and above has more); caps its
  height to the available space (it scrolls, `overflow-y-auto`); clamps horizontally so it
  never runs off the left/right edge. Width unchanged (grows to widest option, ≥ trigger,
  ≤ 280px). Guarded on a known viewport size (falls back to open-below when 0/headless).
  Removed the `translate-y-1` offset (now handled in the computed `top`, so it doesn't fight
  the flip). Re-anchors on scroll (capture) + resize.
- Verified: a trigger pinned near the bottom edge opens the dropdown above it, fully within
  the viewport; md trigger renders at 32px (= Input h-8).
- Files: `src/components/Select.tsx`, `docs/lib/component-registry.ts`,
  `docs/.../demos/select-demo.tsx`.

### 16. DataTable — expandable rows, hover row-actions, bulk bar, per-column stopRowClick, group emptyState
**Suggestion:** a batch of DataTable gaps (expandable/inline sub-row editor; hover-reveal
action overlay; interactive cell that stops row-click; per-group empty state; first-class
bulk bar). Assessed the full list — items 3 (`visibleKeys` reorder), 7 (right-align), and 8
(`cellLayout:"col"`) were **already supported**, so only the following are new:

- **Expandable / nested rows (#1):** `isRowExpanded?(row)` + `renderNestedRow?(row, ctx)`
  (+ optional `nestedRowClassName`) render a full-`colSpan` `<tr>` directly beneath the
  matching row (inline override/hold/reject editors, detail panels, nested content).
  `renderBodyRow` emits `<Fragment>{dataRow}{nestedRow}</>`. (Unified with the concurrently
  merged `renderNestedRow` API from PR #2 — one name for the feature, not two.)
- **Hover row-actions (#2):** `rowActions?(row, ctx)` renders a gradient-masked cluster
  pinned to the row's trailing edge (hosted in the last cell, `position:relative`), revealed
  on `tr:hover`/`:focus-within` via a **shipped, `.dt-table`-scoped CSS rule** (NOT the
  `opacity-0 → group-hover` utility cascade, per the consumer-safety standard).
  `alwaysShowRowActions` forces it visible. Clicks don't bubble to `onRowClick`.
- **`Column.stopRowClick` (#4):** regular data columns can now stop row-click propagation
  (a Select/dropdown/inline-input cell), matching `SlotColumn`'s existing flag.
- **`GroupConfig.emptyState` (#5):** rendered as a full-width row under a group's band when
  that group has zero rows after filtering ("No pre-cleared products.").
- **`renderBulkBar` (#6):** `renderBulkBar?(selectedRows)` renders a **sticky bar above the
  table** whenever the selection is non-empty (requires `selection`); reuses `ds-datepicker-in`
  for the slide-in.
- Docs: registry props documented (incl. the confirmation that `visibleKeys` reorders +
  filters), demo gained an expandable/hover-actions/bulk-bar example and a grouped
  empty-state example. Verified live: expanded sub-row, `.dt-row-actions` overlay, bulk bar,
  and the empty group all render; no console errors.
- Files: `src/components/data-table/DataTable.tsx`, `.../types.ts`, `src/styles.css`,
  `docs/lib/component-registry.ts`, `docs/.../demos/data-table-demo.tsx`.

### 17. DataTable — `ColumnFilterMenu` (column-header filter + sort, synced to the TableShell band)
**Suggestion:** column-level sort/filter menu (per `iris/docs/data-table-column-filter-menu.md`)
whose applied filters "reflect on the TableShell right above the data table — use the
existing filter-showing component."

- New exported `ColumnFilterMenu` — a funnel in a column header opens a popover with a
  **Sort** section (A→Z / Z→A) and a **Filter** section (checkbox list of the column's
  distinct values + Clear). Built to the reference spec: portaled to `<body>` (escapes the
  table's `overflow` clip), `position:fixed`, measure-then-reveal, auto-flip above +
  viewport clamp, reposition (not close) on scroll/resize, dismiss on outside-mousedown /
  Escape. Fully controlled (`label`, `activeDir`, `options`, `selected`, `onSort`,
  `onToggle`, `onClear`, `sortable?`).
- Tokens mapped to DS: accent = `--info-strong` (the same "selected" blue the DataTable
  checkbox uses), hover `--surface-hover`, border/divider `--border-default`, elevation
  `--shadow-menu` (matches the DS `Popover` chrome exactly — border + shadow + 10px radius),
  `--surface-base`/`--text-primary`/`--text-secondary` — all with hex fallbacks. Uses the DS
  `Checkbox` for options. (Elevation switched from `--shadow-dropdown` to `--shadow-menu` so
  every DS floating panel shares one chrome; portal + viewport-collision behavior unchanged.)
- **Reflects in the TableShell band via the existing facet component:** because it's fully
  controlled, binding its `selected`/`onToggle`/`onClear` to the same state as a TableShell
  `toggle-group` `FilterFacet` makes the applied filter show as chips in the filter band
  above — no new "filter display" needed. Verified live: selecting "Open" in the column
  funnel pressed the "Open" chip in the band and filtered the table to the Open rows.
- Rendered via a column's `headerCell` (set `sortable:false` so the funnel owns sort).
  Exported from the package (`ColumnFilterMenu`, `ColumnFilterMenuProps`). Docs demo +
  registry note added.
- **Auto-search for long lists (STANDARD, added later):** when a filter list has more than
  **7** values, the menu automatically shows a DS `Input` search above the checkbox list
  (list scrolls internally so Sort + search stay pinned); typing filters by label, "No
  matches" when empty, query is local + resets on close. Applied to BOTH `ColumnFilterMenu`
  and TableShell's `FacetMultiSelect` (the collapsed "Filters" menu multi-selects), keyed off
  a shared `SEARCH_THRESHOLD = 7`. Verified: an 8-warehouse column shows the search ("re" →
  Reno); the 3-value Status column shows none.
- Files: `src/components/data-table/ColumnFilterMenu.tsx`, `.../data-table/index.ts`,
  `src/index.ts`, `src/components/ui/TableShell.tsx`, `docs/lib/component-registry.ts`,
  `docs/.../demos/data-table-demo.tsx`.

### 18. TableShell — mandatory applied-filters bar (removable chips + Clear all) for facets
**Suggestion:** "when a filter is selected there should be a section at the top of the table
listing the filters, each crossable, with a Clear all — mandatory whenever filters are on."

- The `facets` band rendered the filter *controls* but no applied-filter *summary* (the
  removable-pill bar only existed on the deprecated `activeFilters` prop). Added an
  auto-derived applied-filters bar to the facets branch: it renders **whenever any facet has
  an active value**, one crossable chip per applied value (✕ removes just that value) plus a
  **Clear all** that resets every facet. No opt-in — mandatory when filters are selected.
- Driven by two new `facets.ts` helpers — `facetAppliedChips(facets)` (flattens select
  value / each toggle-group value / active insight into `{ key, label, facetLabel, onRemove }`)
  and `clearAllFacets(facets)`. Both exported for consumers who build a bespoke bar.
- Because it derives from the facet state, a value picked in a DataTable `ColumnFilterMenu`
  bound to the same facet shows here too — one source of truth across the column menu, the
  band chips, and this bar. Verified: selecting statuses added crossable chips above the
  table; Clear all removed them and un-pressed the band chips.
- **Style (Figma Iris-Shareable, node 1057-6227):** a leading **"Filtered by:"** label
  (text-secondary, 14px), value chips with a light `--border-default` border + `--surface-base`
  fill + trailing ✕, and a **"Clear All"** link in the info-blue (`--info-strong`). Chips show
  the value only (dimension implied by the label), matching the reference.
- Files: `src/components/ui/facets.ts`, `src/components/ui/TableShell.tsx`,
  `src/components/ui/index.ts`.

### 19. TableShell — search always left / filters always right, width-based collapse to "Filters"
**Suggestion:** "the search stays on left and the filters stay on right. and in case the
filters are more they are stacked in more filters select option."

- **Bug:** the facets band let the filter group wrap to its own line when the promoted set
  didn't fit — search would end up above the filters (two rows) at desktop, or the filters
  clipped past the band's right edge at tablet widths. Neither matched the ask (search LEFT,
  filters RIGHT, one row, overflow into a filters popover).
- **Fix (container query, two right-side layouts keyed off the band's own width):**
  - Search sits LEFT and shrinks to a floor; the filter group is `ml-auto shrink-0`, pinned
    RIGHT on the **same row** — it never wraps below the search.
  - **Wide (`@4xl/tsfilter` ≈ 896px+):** inline promoted facets + the count-based
    **"More filters"** popover (`splitFacets`/`maxInlineChips`), as before.
  - **Narrow (below `@4xl`):** the inline group is hidden and **every** facet collapses into
    a single **"Filters"** popover (badged with the total active count). Nothing clips at any
    width regardless of how many facets there are — the collapse is width-driven, so a
    consumer doesn't have to hand-tune `maxInlineChips` for small screens.
  - Both layouts render from the same facet state, so a selection made in either (or in a
    DataTable `ColumnFilterMenu` bound to the same facet) stays in sync and flows into the
    applied-filters bar (#18).
- Verified in the docs preview: desktop = search left + inline facets + "More filters" on one
  row; 760px = search left + one "Filters" button (all facets grouped inside, no clip);
  selecting a value in the collapsed popover badged the button and populated the applied bar.
- Supersedes the earlier `w-full`-stacking behavior (this session's entry #1) — the band no
  longer stacks filters below the search; it collapses them into a popover instead.
- Files: `src/components/ui/TableShell.tsx`.

### 20a. TableShell — collapsed "Filters" menu is a uniform column of dropdowns (no doubled labels)
**Suggestion:** "all items should be dropdown here and seems like we are repeating the labels twice."

- The collapsed "Filters" popover (and the wide "More filters" overflow) rendered a section
  **header** per `group` PLUS the facet's own **label** — so single-facet groups read
  "STATUS / Status", "PRIORITY / Priority", etc. And it mixed controls (selects as dropdowns,
  Priority/Insights as loose chips).
- **Fix:** `MoreFiltersContent` now renders ONE labeled row per facet — label shown once, no
  uppercase group header duplicating it — and every control is a **dropdown**:
  - `select` → the DS `Select` (full-width).
  - `toggle-group` (e.g. Priority) and each `group` of boolean `toggle` insights (e.g.
    Insights: High demand / This week / At risk) → a new **`FacetMultiSelect`** (a nested
    `Popover` of DS `Checkbox`es styled like `SelectTrigger`; trigger shows the placeholder,
    the single value, or "N selected").
- Inline chips in the WIDE band are unchanged (chips still read best inline); this is the
  menu representation only. Verified: menu shows Status / Due date / Priority / Insights /
  Warehouse as five dropdowns; checking "Critical" in the Priority dropdown badged it and
  populated the applied-filters bar.
- Files: `src/components/ui/TableShell.tsx`.

### 20b. TableShell — Customize auto-populates from the table's columns; first column FIXED (standard)
**Suggestion:** "the customize dropdown should always have all columns that are part of the
table below automatically it should read them. also it should have the first column as fixed
and rest should be movable. keep this as standard."

- The Customize popover required a hand-maintained parallel `TableColumn[]`, and it omitted the
  table's fixed lead column entirely (the playground listed only the optional columns).
- **Standard now:** pass the SAME `columns` your table renders to `TableShell.columns` — a
  `DataTable`'s `Column[]` is assignable directly (shared `key` / `label` / `alwaysVisible`),
  so the popover always lists EXACTLY the table's columns, no second list to maintain. The
  **first column is FIXED** — always shown, no toggle, not draggable (rendered with a "Fixed"
  tag); every other column shows/hides + reorders.
- **Controlled model (chosen wiring — "TableShell reads DataTable columns"):** added
  `visibleKeys` + `onVisibleKeysChange` to TableShell, mirroring `DataTable.visibleKeys`.
  Share one `visibleKeys` state between the two: Customize edits emit the next ordered visible
  keys and the DataTable renders from them. `onColumnsChange` (mutated `hidden` + order) stays
  as the legacy path for the deprecated `Table`. `TableColumn` gained `alwaysVisible?` to match
  `Column`.
- Verified in both demos: the DataTable example (`ColumnFilterExample`, visibleKeys mode) lists
  Order (Fixed) + Ship to / Status / Qty — toggling Qty hid it in the table and back; the
  TableShell playground (legacy mode) lists HD PO # (Fixed) + all nine optional columns.
- Files: `src/components/ui/TableShell.tsx`; docs: `data-table-demo.tsx`,
  `table-shell-playground.tsx`, `component-registry.ts`.

## 2026-06-08

### 1. Pill — new status-tag component (semantic variants × 3 sizes)
**Suggestion:** "we don't have a pill component… that has all semantic variations with
blue, red, amber and grey. [Figma: Iris-Shareable, node 546-3031, small example]. You
can have pill size of all three sizes — small, medium and large."

- New `Pill` component: `cva`-based, four semantic variants — `info` (blue), `danger`
  (red), `warning` (amber), `neutral` (grey) — across `sm` / `md` / `lg`. Optional
  leading `icon` prop (scales per size), label as children. `span` + `forwardRef`,
  matching the `Button` pattern.
- **Sourced from Figma:** the small/`danger` pill is the exact spec — `Destructive/50`
  background `#fff1f2` + `Destructive/800` text/icon `#a7000f`, `px-8 py-2`, `gap-4`,
  `rounded-4`, 12px Geist Medium, 12px icon. info/warning/neutral follow the same
  **50 bg / 800 fg** tonal system.
- **Tokens (per standards — no raw hex in components):** added `--pill-{info,danger,
  warning,neutral}-{bg,fg}` to `tokens.css` (light + dark).
- Kept brand color out of it (neutral grey variant, not brand) per the color standard —
  brand stays reserved for Christy chrome.
- Files: `src/components/Pill.tsx`, `src/index.ts`, `src/tokens.css`; docs:
  `demos/pill-demo.tsx`, `component-registry.ts` (slug `pill`, Data Display),
  `[slug]/page.tsx` demoMap, `sidebar.tsx` (Tag icon).

### 2. Pill — directional/route layout + neutral color reconciled to Figma
**Suggestion:** "we will need one design for pill like this as well" [Figma: Iris-Shareable,
node 546-3127 — a neutral `🚚 → HOU` route pill].

- **Multi-icon support:** dropped the forced single-size icon wrapper; icons now render
  inline and size to the text (`1em`, = Phosphor's default = 12px at `sm`, matching the
  Figma spec). This lets a leading group compose a glyph + a smaller directional arrow,
  e.g. `icon={<><Truck weight="fill" /><ArrowRight size={8} weight="bold" /></>}` →
  `🚚 → HOU`. No `!important` overrides; matches the `Button` icon-passing philosophy.
- **Neutral color reconciled:** Figma confirms the neutral pill = `Color/Neutral/100`
  bg `#f4f4f5` (already correct) + `Color/Neutral/900` text `#18181b` — bumped
  `--pill-neutral-fg` from `#3f3f46` → `#18181b` to be exact.
- Docs: added a "Directional / route" example (sm/md/lg) to `pill-demo.tsx`.
- Files: `src/components/Pill.tsx`, `src/tokens.css`, `demos/pill-demo.tsx`.

### 3. Pill — icon weight (outline → duotone)
**Suggestions:** "the icons we are using in pill should always be outline phosphor icons"
→ then "the outline width should match in the font width there" → resolved to **duotone**.

- Phosphor icons are filled vector paths (not CSS-strokable), so "outline width" is only
  the discrete `weight` prop (`thin`/`light`/`regular`/`bold`); there's no `medium` to
  match Geist Medium text. After weighing `regular` vs `bold`, the call was **`duotone`**.
- Set every pill icon to `weight="duotone"` — demo, generated snippet, registry
  `usageExample`, component JSDoc, and the TableShell Priority column.
- Standard in [CLAUDE.md](./CLAUDE.md) updated: *Icons in `Pill` use the Phosphor
  `duotone` weight.*
- Files: `demos/pill-demo.tsx`, `component-registry.ts`, `src/components/Pill.tsx`.

### 4. TableShell — `pill` cell variant + Priority column; heading → body-medium
**Suggestions:** "add the pill style column in the table shell" + "the table shell heading
should be of body medium size."

- **`pill` cell variant:** `Table.Cell variant="pill"` renders a semantic `Pill`
  (`pillVariant` = blue/red/amber/grey, `pillSize`, `label`, optional duotone `icon`).
  `Table` composes the DS `Pill` rather than hand-rolling.
- **Demo:** added a sortable **Priority** column to the TableShell playground
  (Critical/On Track/On Hold/Standard → danger/info/warning/neutral pills), wired into
  column customize + visibility.
- **Heading:** title dropped from `16px font-semibold` → **`14px font-medium`** (body-medium
  type style); the title icon resized `18px` → **`14px` (1:1)** to match.
- Files: `src/components/Table.tsx`, `src/components/ui/TableShell.tsx`;
  docs: `table-shell-playground.tsx`, `component-registry.ts`.

### 5. TableShell — open filter chips (`filterChips`)
**Suggestion:** "in the table shell we need … chips that will be based on the pills in the
table … like open filters rather than having the dropdown option … based on priority for
now, but … user can decide what should they be used for."

- New `filterChips?: FilterChip[]` + `filterChipsLabel?` props on `TableShell` — a row of
  **pill-style toggle chips** below the toolbar, an always-visible alternative to a filter
  dropdown. Active chip = matching Pill tonal color (reuses the `--pill-*` tokens);
  inactive = neutral outline. `<button aria-pressed>` for accessibility.
- **Generic by design:** each chip is `{ key, label, variant?, icon?, count?, active,
  onToggle }` — the consumer decides the filter dimension. Exported `FilterChip` type.
- **Demo:** the TableShell playground now derives chips from the Priority pill presets
  (with counts), filters the table on toggle, and adds a "Priority chips" chrome control.
- Files: `src/components/ui/TableShell.tsx`, `src/components/ui/index.ts`;
  docs: `table-shell-playground.tsx`, `component-registry.ts`.

### 6. TableShell — unified filter bar (`facets` model)
**Suggestion:** "three sections on top … we should not have more than 2. Can we mix the
search, dropdown and priority filters … filters could be based on insights like high demand,
this week … the user [should] have the liberty to filter based on the top ways."

- **Designed via a judge-panel workflow** (4 concepts → 3 independent judges → synthesis;
  unanimous winner: promoted quick-filter chips + a "More filters" overflow). Then a
  4-lens **adversarial review workflow** on the diff surfaced 5 real bugs, all fixed
  before finalizing.
- **One unified filter band** replaces the old toolbar + chips + active-pills bands
  (3 → ≤2 sections). Per the user's choices: dropdowns are **promoted inline**; saved-view
  **Tabs stay a standalone band** (a separate scope axis).
- **`FilterFacet` model** (`src/components/ui/facets.ts`) — a discriminated union on `kind`:
  `select` (single-select, reuses DS `Select` unmodified via a `null`↔sentinel bridge),
  `toggle-group` (multi-select, reuses the `aria-pressed` chips), and `toggle` — a
  **boolean insight** (High demand, This week, …), the extensibility primitive. The
  consumer declares their "top" filters as data (`promoted` + array order); the rest
  auto-demote into a **"More filters"** popover, sectioned by `group`. An arbitrary insight
  — even a Christy-recommended one — is one more object, zero component changes.
- New internal **`Popover`** primitive (focus-on-open, focus trap, Escape returns focus,
  outside-click) — made portal-aware so a nested `Select` doesn't tear it down.
- **Additive / backward compatible:** new `facets` / `maxInlineChips` / `moreFiltersLabel`
  props; legacy `filters` / `filterChips` / `activeFilters` still work and are ignored when
  `facets` is set (documented precedence: facets wins). Exported `FilterFacet`,
  `SelectFacet`, `ToggleGroupFacet`, `ToggleFacet`, `FacetOption`, `Popover`.
- Review fixes: cleared select showed a blank trigger (sentinel + `placeholder` on
  `SelectValue`); popover collapsed when picking a nested-select option / on Escape
  (portal-aware guards); inline `toggle-group` had no group label (added `role="group"`);
  legacy search width preserved at 480px.
- Files: `src/components/ui/facets.ts` (new), `src/components/ui/Popover.tsx` (new),
  `src/components/ui/TableShell.tsx`, `src/components/ui/index.ts`;
  docs: `table-shell-playground.tsx`, `component-registry.ts`.

---

### 7. Product Catalog — full-page TEMPLATE (composition showcase)
**Suggestion:** "consider this as a template for your design" [Figma: Iris-Shareable, node
449-4163 — a "Product Catalog" screen].

- Built a real screen composed **entirely from DS components** at
  `/playground/product-catalog` — validates the whole system end-to-end: the unified
  `TableShell` filter bar (search + Critical/High/Transfers toggle facets + an "All time"
  select), saved-view tabs (Review/On Hold/Rejected/Approved with count badges), and an
  11-column table using the `id` cell (SKU + subtitle), `pill` cells (Source neutral
  route-pill / info "CT", Exception danger/warning), a `Branch · Class` micro-pill cell, a
  2-line Order Insight (urgent subtext in `--destructive`), and a brand-tinted **Iris (AI)**
  insight column (`--text-accent`, the one place brand is allowed).
- **Component additions (both backward compatible, additive):**
  - `Table.Cell variant="id"` gained an optional **`subtitle`** (SKU + product-name pattern).
  - `Checkbox` gained **`indeterminate`** (DOM-prop via ref + a dash glyph + `aria-checked="mixed"`)
    for the select-all control. Wired into the checkbox demo + registry.
- **Reviewed via an adversarial workflow** (fidelity / correctness-a11y / compat → verify);
  fixes applied: made the "All time" select actually filter (age window), added the
  select-all indeterminate state, documented the `id` subtitle + `Checkbox` indeterminate
  in the registry. Tab badges match Figma exactly (7/1/0/5); kept the Review count at 7
  (the badge) rather than the mock footer's contradictory "1-4 of 4".
- Files: `docs/app/components/product-catalog-template.tsx` (new),
  `docs/app/playground/product-catalog/page.tsx` (new),
  `packages/design-system/src/components/Table.tsx` (id subtitle),
  `packages/design-system/src/components/Checkbox.tsx` (indeterminate);
  docs: `table-shell-demo.tsx` (link), `checkbox-demo.tsx`, `component-registry.ts`.

### 8. TableShell — search section restyled to Figma spec
**Suggestion:** "for the search section lets follow the design like this only" [Figma:
Iris-Shareable, node 449-4173].

- Restyled the unified-bar search (`FacetSearch`) to the Figma spec: **fixed 320px** box on
  sm+ (was a flex-grow field), **`rounded-[8px]`**, **regular-weight** trailing magnifier
  (was bold), and a **light neutral placeholder** (`--text-neutral`, ~Color/Neutral/400).
- **Layout to match Figma:** search sits left, all filters (promoted facets + "More" +
  "Clear all") are grouped and **right-aligned** (`sm:ml-auto`) — previously the flex-grow
  search was incidentally right-clustering them. Applies consistently to the Product Catalog
  template and the TableShell playground (shared render path).
- Border kept token-driven (`--input` #e4e4e7 ≈ Figma Border/Strong #d4d6d8 — imperceptible).
- Files: `packages/design-system/src/components/ui/TableShell.tsx`.

### 9. TableShell — removed the facet-bar "Clear all"
**Suggestion:** "clear all should not be an option on select of any filter. deselect should
do that."

- Dropped the auto-appearing **"Clear all"** link from the unified filter bar. Clearing a
  filter is now done by **deselecting** it directly — toggling an active chip off, or
  choosing the "All …" entry in a select. Removed the now-unused `handleClearAll` /
  `totalActive` / `resetFacet` usage in the band (the `resetFacet`/`facetActiveCount`
  helpers stay exported for consumers). The legacy `activeFilters` + `onClearAllFilters`
  path is unchanged.
- Files: `packages/design-system/src/components/ui/TableShell.tsx`.

### 10. Docs — Templates section (Table Shell design set)
**Suggestion:** "lets have this design set for type of table shell designs."

- Added a **Templates** docs section — a gallery of full-screen reference designs composed
  from DS components, grouped by design family. The first family is **Table Shell**, with
  **Product Catalog** as the first template (card with a real preview thumbnail, description,
  and DS-feature tags, linking to the live full-page view at `/playground/product-catalog`).
- Data-driven via a new `template-registry.ts` (`TemplateMeta` + `TEMPLATE_CATEGORIES`) so a
  new template is one registry entry + a playground page. Sidebar gained a "Templates" nav item.
- Files: `docs/lib/template-registry.ts` (new), `docs/app/(docs)/templates/page.tsx` (new),
  `docs/public/templates/product-catalog.png` (thumbnail), `docs/app/components/sidebar.tsx`
  (nav), `docs/app/playground/product-catalog/page.tsx` (back-link → /templates).

### 11. TableShell — empty / no-results made integral
**Suggestion:** "for no products or no search result, we need to make sure that is integral
part of the table shell."

- Empty handling is now **built into TableShell**: new `emptyState` (no data) and
  `noResultsState` (with `isFiltered`) props. When `totalItems === 0`, TableShell paints the
  screen **centered in the body with the column headers still visible** — the consumer just
  renders the header + rows (no rows ⇒ the empty screen shows), no hand-rolled
  `<Table.Empty>` needed. The lower-level `Table.Empty` stays available for custom bodies.
- Migrated the playground and the Product Catalog template to the integral props (each
  passes `emptyState` / `noResultsState` / `isFiltered` and just maps rows). Registry updated.
- Backward compatible: consumers that pass neither prop are unchanged.
- Files: `packages/design-system/src/components/ui/TableShell.tsx`; docs:
  `table-shell-playground.tsx`, `product-catalog-template.tsx`, `component-registry.ts`.

### 12. Checkbox — indeterminate state now gets the dark selected border
**Suggestion:** "on selected checkbox the border should be black. right now it is showing a
border color default."

- The `indeterminate` state (partial select-all) had a dark fill but no border rule, so it
  rendered with the light default border. Added `indeterminate:border-primary` alongside the
  existing `checked:border-primary` — both selected states now show the dark primary
  (`#232122`) border matching the fill.
- Files: `packages/design-system/src/components/Checkbox.tsx`.

### 13. Docs — fix unlayered `*` border reset that broke border-color utilities
**Why:** the selected-checkbox border (and entry #12's fix) still showed the default light
color. Root cause: `docs/app/globals.css` had an **unlayered** `* { border-color: var(--border) }`
reset. In CSS cascade layers, unlayered rules beat ALL `@layer` rules, so it silently
overrode every Tailwind border-color utility (`checked:border-primary`, `border-destructive`,
focus `border-black`, …). It was invisible everywhere those utilities happened to also be
`--border`-colored — only distinct ones (the checked checkbox's `#232122`) exposed it.

- Wrapped the reset in `@layer base` so utilities (in `@layer utilities`) override it again.
  The package's `styles.css` already provides this reset layered; the docs' unlayered copy was
  the culprit. Verified the served CSS now has the universal reset at layer depth 1 and no
  unlayered copy — so `checked:`/`indeterminate:border-primary` resolve to `--primary` (#232122).
- Files: `docs/app/globals.css`.

### 14. TableShell — filter cap, colored chip icons, integral Customize, unified borders
**Suggestion:** "5 max filters, rest in a dropdown; chips should have colored icons to
distinguish them; standardize Customize and make it integral (visible by default, omittable);
all borders same as the line-item borders."

- **Max 5 inline filter CONTROLS:** `maxInlineChips` default 6 → **5**, and the cap now counts
  individual controls — a multi-select group counts one slot **per option** (4 priority chips =
  4 slots), not one per facet. The rest auto-demote into the "More filters" dropdown.
  (Demoted the 4-chip Priority group in the Orders demo so it shows ≤5 controls inline.)
- **Colored chip icons:** the filter chip's leading glyph is now tinted by its semantic
  variant (`--pill-{danger,warning,info,neutral}-fg`) in BOTH states, so chips are
  distinguishable even when inactive.
- **Customize is integral:** new `customize?: boolean` (default **true**) — the GearSix
  Customize button is part of the heading and shown by default; pass `customize={false}` to
  omit. Standardized as a ghost `sm` Button (GearSix + label) everywhere. `onCustomize` is now
  just the handler.
- **Unified borders:** every TableShell divider/outline (tabs, "More filters", active-filter
  pills, inactive chips) now uses `--border-light` — the same token as the table row
  (line-item) borders.
- Files: `src/components/ui/TableShell.tsx`; docs: `table-shell-playground.tsx`
  (Customize wiring), `component-registry.ts`.

### 15. TableShell filter bar — dropdowns after chips; "More filters" as a dropdown
**Suggestion:** "the position of dropdowns should be after the chips ui, and More filters
should have dropdown ui."

- **Order:** inline facets now render **chips (toggle / toggle-group) first, then dropdowns
  (selects)** via a stable sort, regardless of the consumer's array order.
- **"More filters" dropdown UI:** restyled from a pill button to a dropdown trigger that
  matches the Select controls — `rounded-md border border-input`, `h-8`, a leading Funnel,
  the active-count badge, and a trailing `CaretDown` that rotates when open.
- Files: `src/components/ui/TableShell.tsx`.

### 16. TableShell — built-in Customize (column show/hide + reorder), standard everywhere
**Suggestion:** "the customize button is not working on the Product Catalog template; make sure
all is part of standard table shell (heading, icon, search, filters, tabs, pagination)."

- Customize was inert on the Product Catalog (it passed a no-op `onCustomize`); only the
  playground hand-rolled a working popover. Made column customization an **integral, standard**
  TableShell feature so it works the same everywhere.
- New `columns?: TableColumn[]` + `onColumnsChange?` props. When provided, the Customize button
  opens a **built-in popover** (per-column show/hide via Switch + drag-to-reorder via the
  Popover primitive); the consumer reflects the order + `hidden` flags when rendering the
  header/cells. `onCustomize` remains the fallback when `columns` is absent (backward compatible).
  Exported `TableColumn`.
- **Product Catalog template** converted to column-driven rendering + wired `columns`/
  `onColumnsChange` → Customize now works there.
- **Playground** migrated off its hand-rolled popover (+ FLIP) to the built-in one, so the
  experience is standard. (heading, icon, search, filters, tabs, pagination were already
  standard TableShell props.)
- Files: `src/components/ui/TableShell.tsx`, `src/components/ui/index.ts`; docs:
  `product-catalog-template.tsx`, `table-shell-playground.tsx`, `component-registry.ts`.

### 17. TableShell — search fixed at 320px via a DS token (post-v0.3.0)
**Suggestion:** "the search width on the table shell must have fixed size of 320px; make sure
that rule is defined in the design system."

- Added a token **`--table-search-width: 320px`** to `tokens.css` (the DS source of truth) and
  pointed the TableShell search (`FacetSearch`) at it: `w-[var(--table-search-width)] max-w-full`
  — a fixed 320px (capped to the container on very narrow screens), no longer the responsive
  `w-full sm:w-[320px]`. Dropped the `widthClass` variation so both the facet band and the
  legacy toolbar use the one rule.
- Files: `packages/design-system/src/tokens.css`, `src/components/ui/TableShell.tsx`.

### 18. Chip — standalone component, secondary-button style, border-based selection
**Suggestion:** "the filter chips should follow our secondary button style; selected should
have a border that makes it feel selected; radius is fine; don't deviate from the DS; and
the chips component should be created separately."

- New standalone **`Chip`** component (`packages/design-system/src/components/Chip.tsx`,
  exported) — replaces TableShell's inline `ChipButton` + `CHIP_*` constants.
- Follows the **secondary Button** style (`bg-secondary` / `secondary-foreground`,
  `hover:bg-secondary/80`), keeping the existing `rounded-full` radius. **Selection** is now a
  strong **`border-[var(--primary)]`** (transparent when unselected → no layout shift) instead
  of a tonal fill, so it reads as selected. The leading icon stays variant-tinted
  (`--pill-*-fg`) for at-a-glance distinction. `aria-pressed` toggle button.
- TableShell's toggle / toggle-group / legacy filter chips all render via `Chip` now.
- Docs (all three): `chip-demo.tsx`, registry (slug `chip`, Data Display), demoMap, sidebar icon.
- Files: `src/components/Chip.tsx` (new), `src/index.ts`, `src/components/ui/TableShell.tsx`;
  docs: `demos/chip-demo.tsx`, `component-registry.ts`, `[slug]/page.tsx`, `sidebar.tsx`.

## 2026-06-12 — released as v0.4.0 / v0.4.1 / v0.4.2

Entries 19–31 below shipped in **v0.4.0** (published to GitHub Packages, tagged
`v0.4.0`): Chip white/Figma count container, Checkbox `--border-control`, Table
selected-row + default alignment rules, large AI star + PageHeading Figma spec,
`--text-stack-gap`, Card/Select border fix, **SideNav** (new), Tooltip
`variant="inverse"`. Entry 32 shipped in **v0.4.1**. Entries 33–34
(**KpiBreakdownCard** + its spacing/height/info-icon refinement) shipped in **v0.4.2**.
Entries 35–36 (PageHeading "Heading 4" title token + SideNav rail-tooltip alignment)
shipped in **v0.4.3**. Entries 37–40 (SideNav rail tooltip → JS Tooltip, nav icon
weights, table two-line 0px gap, table `serial` column) shipped in **v0.4.4**
(2026-06-13).

### 41. Consolidate to one table — `DataTable` is the standard; `Table` deprecated
**Suggestion:** "we need to have only one set [of tables]." → keep **DataTable**
(declarative), retire **Table**, via **deprecate-then-remove**.

- The DS had two: the compound **`Table`** (documented/demoed, composed by `TableShell`,
  where the recent serial/alignment/variant work landed) and the declarative
  **`DataTable`** (`columns[]`+`data[]`, added in v0.3.2 but undocumented/undemoed here).
- **Decision:** `DataTable` is the single standard. `Table` is now **`@deprecated`**
  (JSDoc on the component + the index export), still exported and functional — removal
  in **v0.5.0**.
- Docs flipped: removed the **Table** registry entry + demo (deleted `table-demo.tsx`),
  unregistered from demoMap/sidebar. Added a **Data Table** docs page — registry entry,
  new `data-table-demo.tsx` (columns/data, client sort, selection + headerVariant knobs),
  demoMap + sidebar wired to slug `data-table`.
- **Deferred to v0.5.0:** rebuild `TableShell` on `DataTable` (it still composes the
  deprecated `Table` internally — works for now), then delete `Table`. The recent `Table`
  work (serial column, two-line 0px gap, alignment) lives on the deprecated component
  until that migration ports it onto `DataTable` columns.
- Standard recorded in CLAUDE.md.
- Files: `src/components/Table.tsx` (deprecation), `src/index.ts`; docs:
  `component-registry.ts`, `demos/data-table-demo.tsx` (new), `demos/table-demo.tsx`
  (deleted), `[slug]/page.tsx`, `components/sidebar.tsx`.

### 40. Table — new `serial` cell variant (row number column)
**Suggestion:** "let's create a column in the table that is a serial number column."

- New **`variant="serial"`** on `TableCell` — renders `value` as a muted
  (`--text-secondary`), `tabular-nums`, 14px/22px row number. The consumer passes the
  number (e.g. `page offset + index + 1`) so it stays correct under sort/pagination
  rather than auto-counting (which would break with page offsets). Header is a plain
  `Table.HeadCell` (e.g. `#`); left-aligned by the default column rule.
- Backward compatible (additive variant, reuses `value`). Docs (all three): table-demo
  live table + code snippet get a leading `#` serial column; registry cell-variant list +
  description.
- Files: `src/components/Table.tsx`; docs: `demos/table-demo.tsx`, `component-registry.ts`.

### 39. Table — two-line cells back to 0px gap (standard)
**Suggestion:** "the two-line table columns (order date, ETA, ship to) should have 0px
gap, not the [`--text-stack-gap`] gap. Have this as standard."

- Reverts §27's application of `--text-stack-gap` (4px) to the three table variant-cell
  stacks (date+subtext, party title+subtitle, id+subtitle) → back to `flex flex-col`
  (0px). The 22px/18px line-heights already separate the lines.
- `--text-stack-gap` (4px) is unchanged and still used by **PageHeading** and
  **DetailPanelShell** header (not table cells). Status cell (dots + label) keeps its
  `gap-1` — it's not a two-line text column.
- Standard updated in CLAUDE.md: table two-line cells use 0px gap.
- Files: `src/components/Table.tsx`.

### 38. SideNav — nav icons: bold outline (inactive) + fill (active)
**Suggestion:** "the icons have two different weights for filled vs outline… are we using
bold or regular by default?" → briefly tried `regular`, then "let's have bold outline and
filled."

- Confirmed the inactive state was `bold` (`weight={active ? "fill" : "bold"}`). Tried
  `regular` to balance against the fill, but per the follow-up the chosen treatment is
  **inactive = `bold` outline, active = `fill`** (Phosphor has no combined "filled-bold"
  weight — `fill` and `bold` are mutually exclusive; active is distinguished by the fill +
  neutral 900→700 gradient + active background pill).
- Net: nav-icon weights unchanged from the original; `SideNavIconProps['weight']` widened
  to `"regular" | "bold" | "fill"` (harmless). Collapse arrow + user-row dots stay `bold`.
- Files: `src/components/ui/SideNav.tsx`.

### 37. SideNav — rail tooltip uses the JS Tooltip (fixes "no reveal" in consumer apps)
**Suggestion:** "the tooltip isn't reflecting when using the SideNav in a project — works
in the docs but not when consuming the component. Find what's causing the difference."

- Cause: the hand-rolled rail tooltip revealed via `opacity-0` → `group-hover:opacity-100`.
  Both utilities have **equal specificity**, so the winner is pure source order. In our
  `styles.css` `group-hover:opacity-100` (byte ~40418) sits after `opacity-0` (~32182) →
  works in docs. But a consumer that imports our `styles.css` **and** loads its own
  Tailwind afterward gets *their* `.opacity-0` later in the cascade → it overrides our
  rule and the tooltip stays at opacity 0. (SideNav body renders fine — only the
  hover-reveal is contested, which is the exact symptom.)
- Fix: the rail now uses the DS **`Tooltip` (`variant="inverse"`, `side="right"`,
  `delay={0}`)** instead of the CSS-only `RailTooltip` (removed). The Tooltip mounts the
  bubble via JS state only while hovered — it is never in the DOM with `opacity:0`, so no
  cross-stylesheet rule can suppress it. Order-independent and robust. Visually identical
  (the inverse variant is the same markup, §31), and it carries the §32 token fallbacks +
  §36 `inline-flex` alignment for free. `group` is kept on the wrapper so the icon's
  hover-darken still works. (Note: arbitrary-value utilities like the icon color rarely
  collide across stylesheets — only common ones like `opacity-0` do.)
- Files: `src/components/ui/SideNav.tsx`.

### 33. KPI — new `KpiBreakdownCard` variant (Figma 321-4023)
**Suggestion:** "make sure in the KPI component we already have, we have a variant like
this considered. Implement this design from Figma." (Iris-Shareable, node 321-4023)

- The existing `KpiStatCard` puts title+value on one row and renders subtitle as muted
  text inside a trend-badge grid — it can't produce the Figma layout. Added
  **`KpiBreakdownCard`** (4th card, exported): a vertical stack — title (+ optional info
  icon) → value → a breakdown/detail line in **primary** text (the `subtitle` prop, e.g.
  "32 DOS · 12 SS · 3 service level"). No trend badge / progress bar. `gap-4` (16px)
  between rows, per the Figma frame.
- Reused sibling styling: 14px semibold title, 22px semibold value (Figma `-0.44px` on
  22px == the existing `-0.02em`), same card chrome/shadow, currency-aware value split.
- Backward compatible (additive). Docs (all three): kpi-demo `breakdown` variant +
  code template, registry (variant knob option, component list, description).
- Files: `src/components/KPI.tsx`, `src/index.ts`; docs: `demos/kpi-demo.tsx`,
  `component-registry.ts`.

### 36. SideNav — rail tooltip vertical alignment (pointer off-center)
**Suggestion:** "the on-hover tooltip for the collapsed side panel — the SVG tip isn't
aligned the way the example shows."

- Cause: the per-item `.group` wrapper was an inline `<span>`, so the tooltip's
  `top-1/2 -translate-y-1/2` resolved against the span's **line-box** height (~font
  metrics), not the 36px button — the whole tooltip (pointer included) rode high and the
  tip missed the item's centerline. The portal used a block `<div>`, which sizes to the
  item.
- Fix: `group relative` → **`group relative inline-flex`** on both the nav-item and
  settings wrappers, giving the wrapper a real 36px box so `top-1/2` centers on the item.
  Arrow centering within the bubble was already correct.
- Files: `src/components/ui/SideNav.tsx`.

### 35. PageHeading — title pinned to the "Heading 4" type token (20px)
**Suggestion:** "in the page heading we need the title at color #1E1E1E, 20px, 600,
line-height 22.8px (114%) — specific to this heading size." (Figma "Heading 4")

- Title: 22px/`-0.44px`/`leading-[1.33]` on `--text-primary` (from §26) →
  **20px / 600 / `leading-[22.8px]` (114%), no letter-spacing**, on a new
  **`--text-heading`** token (#1e1e1e light; lifts to `--foreground` in dark so it stays
  legible). Referenced with a hex fallback per §32. Supersedes §26's title sizing; the
  30px star, 8px row gap, and 14px subtitle are unchanged.
- New token added to `tokens.css` (light + dark) rather than hardcoding the hex, per the
  semantic-tokens standard.
- Files: `src/components/ui/PageHeading.tsx`, `src/tokens.css`.

### 34. KpiBreakdownCard — defined spacing/height, single-line text, standard info icon
**Suggestion:** "height issue with the KPI component… define the spacing and height we're
providing… the bottom text needs a limit on how much we can give… the info icon should be
standard and not removed or changed to any other icon."

- **Height + spacing now token-defined:** `--kpi-card-pad` (16px), `--kpi-card-min-h`
  (128px), `--kpi-stack-gap` (16px). The card uses `min-h-[var(--kpi-card-min-h,128px)]`
  + `p-[…]` + `gap-[…]` (fallbacks per §32) so it keeps a stable footprint in a `KpiGrid`.
- **Bottom (breakdown) text limited:** `subtitle` is clamped to a **single line**
  (`truncate`, full text in `title`); the title is also single-line. This is what fixed
  the height variance — an unbounded breakdown line wrapped and grew the card.
- **Standard info icon:** replaced the freeform `icon` prop with **`info?: boolean |
  string`**, which renders the fixed Phosphor `Info` glyph (string = tooltip). The icon
  can no longer be removed-by-omission-of-content or swapped for another glyph. (Safe —
  `KpiBreakdownCard` is unreleased, so no break.)
- Standards added to CLAUDE.md.
- Files: `src/components/KPI.tsx`, `src/tokens.css`; docs: `demos/kpi-demo.tsx`,
  `component-registry.ts`.

### 32. SideNav / Tooltip — token fallbacks so they survive without our tokens.css
**Suggestion:** "the side navigation on hover is not reflecting when I'm using the
component in the other project as a package — the tooltip reveal for the collapsed nav
isn't the same as in this project."

- Cause: the compiled `styles.css` ships our `tokens.css`, but a consumer whose own
  Tailwind scans our `dist/` (and never imports our tokens) leaves every bare
  `var(--token)` undefined. SideNav's rail tooltip then rendered as a transparent,
  shadowless box — the `group-hover` reveal still fired (that utility *is* generated),
  so it "revealed" but unstyled. Worked in the docs because the docs import our tokens.
- Fix: hex fallbacks on **every** token ref in `SideNav` + the `Tooltip` inverse variant
  — `var(--surface-inverse,#18181b)`, `var(--shadow-dropdown, …)`, `--sidebar-*`,
  `--surface-base`, `--text-*`, `--border-*`, `--primary`, `--foreground`. Arbitrary-value
  classes use no-space fallbacks; shadow fallbacks live in inline `style`. The fallback
  rides along in the `dist` class names, so it works on both consumption paths.
- Standard added to CLAUDE.md. (Other components still use bare tokens — fine when the
  consumer imports our tokens.css; convert opportunistically if the same report recurs.)
- Files: `src/components/ui/SideNav.tsx`, `src/components/Tooltip.tsx`.

### 19. Chip — unselected state gets a white background
**Suggestion:** "the non selected chip should have white background."

- Unselected: `bg-background` (white) + `border-[var(--border-default)]` so the chip stays
  visible on white surfaces; hover `bg-secondary/60`.
- Selected: unchanged fill (`bg-secondary`, hover `/80`) + strong `border-[var(--primary)]`.
  Selection now reads as both a fill change and a border, with no layout shift (border is
  always present, only the color changes).
- Docs: registry + demo comment updated to describe the white/filled states.
- Files: `src/components/Chip.tsx`; docs: `component-registry.ts`, `demos/chip-demo.tsx`.

### 20. Chip — count in a separate container + Figma spec alignment
**Suggestion:** "the numbers in the chips should have a separate container. Implement this
design from Figma." (Iris-Shareable, node 736:10951)

- **Count badge** is now its own fully-rounded container (Figma "Number" frame): `min-w-4
  px-1.5`, 12px medium text. Figma's `color/neutral/100 #f4f4f5` → `bg-muted`,
  `neutral/600` → `--text-secondary`. On a **selected** chip (whose fill is the same
  `#f4f4f5`) the badge flips to `bg-background` so it stays distinct — Figma only specs the
  unselected state.
- Chip body aligned to the Figma frame: `gap-1` (4px), `px-3 py-[2px]`, label 14px
  regular on a 22px line in `--text-primary` (was 13px medium `secondary-foreground`),
  icon 12px (was 14px). Border stays `--border-default` (DS token) rather than Figma's
  raw `#d9d9d9`, per the semantic-tokens-over-hex standard.
- Docs: registry description + `count` prop description updated.
- Files: `src/components/Chip.tsx`; docs: `component-registry.ts`.

### 21. Checkbox — prominent default (unchecked) border
**Suggestion:** "in the default state of the checkbox we need to make sure that our border
looks prominent. right now it is very light that it hides."

- Unchecked border: `border-input` (`--input` = #e4e4e7, near-invisible on white) →
  briefly `--border-strong` (#71717b), then per follow-up ("let's use the neutral 400")
  a new **`--border-control`** token = **#9f9fa9** (Figma Color/Neutral/400, the file's
  neutral palette matches Tailwind v4 zinc). Kept separate from `--border-strong`
  (zinc-500), which RadioCard's donut + Table progress dots still use.
- Checked/indeterminate (`border-primary`) and error (`border-destructive`) states are
  unchanged and still override the base (verified cascade order in compiled `styles.css`).
- No API change → no registry/demo updates needed.
- Files: `src/components/Checkbox.tsx`, `src/tokens.css`.

### 22. Table — no selected-row background
**Suggestion:** first "the background of row in the table is too dark, make it light"
(briefly `bg-primary/20` → `/10`), then "let's not have any background on checked row."

- `TableRow` no longer tints selected rows at all — selection is shown by the row
  checkbox only. The `selected` prop is kept (backward compatible) and now emits a
  **`data-selected`** attribute so consumers can opt into their own styling.
- Files: `src/components/Table.tsx`.

### 23. Card & Select popover — black borders in consumer apps (missing border color)
**Suggestion:** "the cards and dropdown somehow have the black border when I'm using
them as components from the design system. please check why."

- **Root cause:** the compiled `styles.css` intentionally ships **no preflight** (so it
  can't clobber consumer base styles). Without Tailwind's base `border-color` rule, a
  bare `border` utility falls back to CSS-initial **`currentColor`** → black borders in
  consumer apps. The docs site masked it because its own Tailwind base layer supplies
  the default.
- Fix: explicit `border-border` on the two offenders — `Card` root and `SelectContent`
  (dropdown popover). Audited the rest of the package: all other borders already carry
  an explicit color (utility, inline style, or variant class).
- **Standard going forward:** in DS components, never use a bare `border`/`border-b`
  utility — always pair it with an explicit color class.
- Files: `src/components/Card.tsx`, `src/components/Select.tsx`.

### 24. Table — columns left-aligned by default, last column right
**Suggestion:** "table columns are always left aligned by default, even if there is a
number column. it should be right aligned only if it is the last column."

- `TableHeadCell` + `TableCell`: when `align` is **unset**, the **last column**
  auto-right-aligns via `last:text-right` (head label is a flex row, so the head cell
  mirrors it with `[th:last-child>&]:justify-end`). All other columns stay left —
  including number columns. An explicit `align` prop always wins (the auto rule is only
  added when `align == null`), so `align="left"` on a last column opts out.
- Docs: `table-demo.tsx` Qty column (last) dropped its now-redundant `align="right"` in
  both the live demo and the code snippet, with comments noting the default.
- Files: `src/components/Table.tsx`; docs: `demos/table-demo.tsx`.

### 25. PageHeading — large AI star (Figma AI-star-large) as default
**Suggestion:** "for page heading, lets use this star instead as default."
(Figma: HMTX-Portal, node 1726-5082, "AI-star-large.svg fill")

- New **`variant="large"`** on `AiStar` — the single four-point spark with the exact
  Figma path + gradient (`#8A49BE → #396EB6`, userSpaceOnUse coords preserved). Stops
  read **`--ai-star-from` / `--ai-star-to`** tokens (new in `tokens.css`) with the hex
  as fallback. Default `variant="small"` (the two-spark mark) is unchanged — Table `ai`
  columns and ChristySuggestions keep it (backward compatible, opt-in per standard).
- `PageHeading` now renders `<AiStar variant="large" size={40} />`. Note the large
  asset carries built-in padding (spark spans 6→24 of a 30 viewBox), so the visible
  spark is ~60% of the box — that whitespace is part of the Figma asset.
- Docs: registry PageHeading description/props refreshed (also removed stale
  "gradient title / purple subtitle" wording left over from the pre-neutral era).
- Files: `src/components/ui/AiStar.tsx`, `src/components/ui/PageHeading.tsx`,
  `src/tokens.css`; docs: `component-registry.ts`.

### 26. PageHeading — full layout/type from the HMTX-Portal heading spec
**Suggestion:** "have the page heading look like this. Implement this design from Figma."
(Figma: HMTX-Portal, node 1726-5081)

- Star: large variant at **30px** (was 40) — the Figma frame places the star in a 30px box.
- Title: **22px semibold, `tracking-[-0.44px]`, `leading-[1.33]`** (was 20px,
  tracking-tight, leading-tight).
- Subtitle: **14px regular, `leading-[1.5]`** (was 16px / 1.3). Row gap 8px and text-column
  gap 4px already matched.
- Colors kept on semantic tokens (`--text-primary` / `--text-secondary`): the Figma frame
  sets both texts `#1e1e1e`, but the neutral-token split was an explicit earlier decision
  (2026-05-30 §1) and the rendered design reads the same.
- Files: `src/components/ui/PageHeading.tsx`.

### 27. `--text-stack-gap` — defined spacing for body-text + label-text stacks
**Suggestion:** "can you define the spacing between the two texts we have usually in
columns where we have body text and label text."

- New token **`--text-stack-gap: 4px`** — the vertical gap between body text and its
  label/subtext in stacked text columns. 4px was already the de-facto value
  (PageHeading/panel `gap-1`, form helpers `mt-1`); the token makes it tunable in one place.
- Applied via `gap-[var(--text-stack-gap)]` to: **Table** variant-cell stacks that
  previously had **no** gap (id+subtitle, party title+subtitle, date+subtext),
  **PageHeading**, **DetailPanelShell** header. Form-control helper texts
  (Checkbox/Radio `mt-1`) left as-is — same 4px result.
- Standard recorded in CLAUDE.md.
- Files: `src/tokens.css`, `src/components/Table.tsx`, `src/components/ui/PageHeading.tsx`,
  `src/components/ui/panel/DetailPanelShell.tsx`.

### 28. SideNav — portal side navigation as a DS component
**Suggestion:** "check the portal of hmtx and let's have the side navigation component as
well" → "no, look at the @../Navanta/hmtx-portal/" (source the working app, not Figma).

- New **`SideNav`** (`src/components/ui/SideNav.tsx`, exported) — a generalized port of
  `hmtx-portal/src/components/layout/Sidebar.tsx`: a **48px collapsed icon rail**
  (always visible md+, DS `Tooltip` on hover) + a **256px expanded panel** that slides
  over it with a backdrop. Grouped sections w/ 10px uppercase labels; items 36px,
  rounded-lg; icons are Phosphor **components** (bold at rest → fill + neutral 900→700
  gradient when active); settings gear; user block (initials/photo avatar) firing
  `onUserClick('rail' | 'panel')` so apps can anchor their own profile dropdown.
- App-specific parts stripped: routing (plain `href`/`onNavigate` instead of Next Link +
  persona context), ProfileDropdown. (Rail tooltips initially used DS `Tooltip` —
  reverted to portal parity in §29.)
- `expanded` is controlled or uncontrolled; **`overlayIn: 'viewport' | 'container'`**
  picks fixed vs absolute overlay (container mode powers the docs demo).
- New tokens (portal parity): `--sidebar-active-bg` (= `--muted`), `--sidebar-hover-bg`
  #f5f5f5, `--shadow-panel`, `--shadow-panel-light`.
- Docs (all three + nav): `side-nav-demo.tsx`, registry (slug `side-nav`, Layout),
  demoMap, sidebar icon.
- Files: `src/components/ui/SideNav.tsx` (new), `src/components/ui/index.ts`,
  `src/tokens.css`; docs: `demos/side-nav-demo.tsx` (new), `component-registry.ts`,
  `[slug]/page.tsx`, `sidebar.tsx`.

### 29. SideNav — hover experience matched to the HMTX portal
**Suggestion:** "have the on hover experience of side navigation be the same as how we
have done it in hmtx."

- Rail tooltips: DS `Tooltip` (light, 300ms delay) → the portal's **instant inverse
  tooltip** — pure CSS `group-hover` (no delay), `--surface-inverse` fill, the curved
  arrow SVG, 15px offset, `--shadow-dropdown`. Hidden while the expanded panel is open
  (matches portal).
- Inactive rail icons (and the gear) now **darken to `--text-primary` on hover**
  (`group-hover`), as in the portal's `SidebarIcon`.
- New tokens: `--surface-inverse` #18181b, `--shadow-dropdown` 0 4px 15px rgba(0,0,0,.25).
- Files: `src/components/ui/SideNav.tsx`, `src/tokens.css`.

### 30. SideNav — tooltip arrow seam fix
**Suggestion:** "in the tooltip vector the pointer seems to be having gap — reduce it."

- Cause: the arrow SVG paints **before** the bubble, so the bubble's
  `--shadow-dropdown` rendered over the joint (a dark sliver reading as a gap), and the
  path overlapped the bubble by only ~1px.
- Fix: arrow gets `z-[1]` (paints above the shadow) and moves `left-[-11px]` →
  **`left-[-9px]`** (~3px tucked under the bubble). Deliberate 2px deviation from the
  portal markup, which has the same latent seam.
- Files: `src/components/ui/SideNav.tsx`.

### 31. Tooltip `variant="inverse"` + Navanta logo in the SideNav demo
**Suggestion:** "let's have tooltip view as well. also on the top let's have the navanta
logo on the side navigation instead."

- **`Tooltip` gains `variant="inverse"`** (opt-in; default unchanged): the HMTX portal
  look — `--surface-inverse` bubble, white medium text, `--shadow-dropdown`, and the
  curved pointer aimed at the trigger. Pointer is side-aware (rotates for
  top/right/bottom/left) with a 15px offset, `z-[1]` + ~4px tuck so the bubble shadow
  can't show through the joint (§30). Registry + demo updated (variant knob, plus an
  all-four-sides inverse showcase).
- SideNav docs demo logo: AiStar + text placeholder → **Navanta brand images**
  (`docs/public/navanta-logo.png` 40px tall expanded, `navanta-monogram.png` 28px rail).
  ⚠️ The two attached files arrived **byte-identical** (a generic PNG icon, not the
  logos) — the paths are wired; replace both files in `docs/public/` with the real
  exports.
- Files: `src/components/Tooltip.tsx`; docs: `demos/tooltip-demo.tsx`,
  `demos/side-nav-demo.tsx`, `component-registry.ts`, `public/navanta-logo.png`,
  `public/navanta-monogram.png`.

---

## 2026-05-30

### 1. PageHeading & TableShell — brand color → neutral text-style tokens
**Suggestion:** "for components like PageHeading and TableShell, why is the brand color
shade used? We are supposed to use neutral color shading, and the color token set to
text-styles. Fix this in the core package."

- `PageHeading` title: removed brand `gradient-text`, now `text-[var(--text-primary)]`;
  subtitle `--brand-purple-deep` → `--text-secondary`.
- `TableShell` icon + title `--brand-purple-deep` → `--text-primary`; active page button
  `--brand-primary` / `text-white` → `--primary` / `--primary-foreground` (neutral).
- Files: `src/components/ui/PageHeading.tsx`, `src/components/ui/TableShell.tsx`.
- **Left intentionally brand-colored** (per decision): `RadioCard` selected accent,
  `DetailPanelShell` edge, `ChristySuggestions` AI chrome.

### 2. TableShell — compose existing DS components
**Suggestion:** "make sure TableShell uses existing components like pagination, search
input, and dropdown."

- Pagination: replaced hand-rolled page buttons with the `Pagination` component.
- Search: added optional built-in search via the `Input` component (opt-in through
  `onSearchChange`; backward compatible — `header` slot still works).
- Page-size dropdown: already used `Select` (unchanged).
- File: `src/components/ui/TableShell.tsx`.

### 3. Radio — neutral donut indicator (ported from Christy/RadioCard)
**Suggestion:** "I like the radio interaction in Christy Suggestions — reflect the same
in the basic Radio. Use neutral color, not brand."

- Selected state now fills the circle with neutral `primary` and punches a `background`
  inner hole (donut), with a scale+fade transition. Error state uses `destructive`.
- File: `src/components/Radio.tsx`.

### 4. Radio — `card` variant (text + subtext, neutral)
**Suggestion:** "add a variation to the radio that works like the Christy suggestion —
same structure of text and subtext — but neutral."

- New opt-in `card` prop renders a clickable card (label + `helperText` subtext +
  optional `badge`). Selected state is CSS-driven via `has-[:checked]` →
  neutral `accent` bg + `primary` border (works controlled & uncontrolled).
- File: `src/components/Radio.tsx`.

### 5. Docs — Radio page shows both variants, interactively
**Suggestion:** "I don't see the change on the radio page — with an option to check both
versions."

- Root cause: the demo rendered a single never-selected radio, so the donut never showed
  and there was no card example.
- Rebuilt the demo to show **Default** and **Card** groups, both pre-selected/interactive;
  added a representative `codeTemplate`; documented `card`/`badge` props and dropped the
  stale `label` knob in the registry.
- Files: `docs/app/(docs)/components/[slug]/demos/radio-demo.tsx`,
  `docs/lib/component-registry.ts`.

### 6. ChristySuggestions — use DS components + brand-tinted reasoning + christy button
**Suggestion:** "make Christy Suggestions use our components; use the brand color for the
background of the reasoning bullets container; the confirm button should be our christy
button."

- Option cards: replaced bespoke `RadioCard` with the DS `Radio` `card` variant.
- Reasoning bullets container background: `--surface-info` → `--surface-accent`
  (brand-tinted surface token) in both selection & static states.
- Confirm button: confirmed it uses `<Button variant="christy">`.
- File: `src/components/ui/panel/ChristySuggestions.tsx`.

### 7. Button `christy` variant — correct gradient from Figma + hover + docs
**Suggestion:** "the christy variant gradient is not correct — use this Figma for the
correct gradient [Iris-Shareable 414-4316], and this for hover [692-3276]. Also make sure
it's available on the buttons docs page."

- Added tokens `--gradient-christy` (`154.42deg, #1d4a86 1.66% → #3d348b 83.4%`) and
  `--gradient-christy-hover` (`154.42deg, #153664 1.66% → #2b2566 83.4%`).
- `.christy-btn-primary` now uses the gradient and **swaps to the darker gradient on
  hover** (was an opacity dim). `--gradient-brand` left intact (used by `gradient-text`).
- Added **Christy** to the buttons demo variant selector.
- Files: `src/tokens.css`, `src/styles.css`,
  `docs/app/(docs)/components/[slug]/demos/button-demo.tsx`.

### 8. Fix: christy gradient not reflecting in docs (stale local override)
**Suggestion:** "the christy button gradient is still not updated like I shared per Figma."

- Root cause: `docs/app/globals.css` had its own **unlayered** copy of `.christy-btn-primary`
  (using the old `--gradient-brand` + opacity hover). Unlayered rules beat the package's
  `@layer components` rule, so it masked the corrected gradient.
- Note: docs import the package from **source** (`@import ".../src/styles.css"`, which
  itself `@import`s `tokens.css`) — so the package was already correct; the override was
  the only problem.
- Fix: removed the duplicate from `docs/app/globals.css`; `.christy-btn-primary` is now
  defined once, in the package. (Standard: never redefine a package component class in docs.)
- File: `docs/app/globals.css`.

### 9. Button — default border radius set to 8px
**Suggestion:** "for buttons let's have the default border radius set to 8px."

- Base `buttonVariants` class `rounded-lg` → `rounded-[8px]`. Explicit so it's stable
  regardless of theme `--radius-lg` (the docs `@theme` overrides it to 12px). Still
  overridable via `className`.
- File: `src/components/Button.tsx`.

### 10. Table — standardized cell content variants (match HMTX Portal Figma)
**Suggestion:** "in table experience, lets update it to match our table structure in this
figma design … 1. Icon-circle + text + copy 2. Avatar + text + subtext 3. status dots + text
4. date + relative subtext 5. text/number 6. input field as a cell." Decisions: prop-driven
`Table.Cell variant=`, canonical status registry + tone override, auto relative time, map to
existing tokens + add missing.

- `Table.Cell` gained `variant`: `id` (circle badge + link text + copy button), `party`
  (avatar image/initials + title + subtext), `status` (progress dots + label), `date`
  (formatted date + auto relative subtext), `input` (inline editable). Plain text/number
  stays the default (with `mono`/`align`).
- `TABLE_STATUSES` registry — 4-step order lifecycle (open→in-process→shipped→delivered,
  plus on-hold/delayed/cancelled) with per-row `tone` override; `statusToneColor` maps
  tone→token. `formatTableDate` / `formatRelativeTime` helpers (no deps).
- Tokens added (mapped to existing where possible, per decision): `--text-link` #005b89,
  `--info-strong` #004b71, `--info-subtle` #f0f9ff (light + dark).
- Files: `src/components/Table.tsx`, `src/components/table-cell-utils.ts`, `src/tokens.css`,
  `src/index.ts`; docs `table-demo.tsx` + registry.

### 11. Table — `input` cell 120px min-width + demo filter/test controls
**Suggestion:** "make sure the demo has correct options to filter the table and change
things around to test the table. also … the text input option has a 120px fixed minimum
width."

- `input` variant now has a 120px minimum width.
- Docs Table demo: search `Input`, status `Select` filter, striped/hoverable/compact
  `Switch`es, and live per-column sorting toggles — composing existing DS components.
- Files: `src/components/Table.tsx`; docs `table-demo.tsx`.

### 12. Table — functioning sorting (`useTableSort`) + per-column enable/disable
**Suggestion:** "have the option of sorting enabled and make sure its functioning by
default. in the component as well as demo we need to see the option to enable and disable
sorting for certain columns."

- Added `useTableSort(data, getValue, initial?)` → `{ sorted, getHeadProps(key, enabled?),
  toggle, setSort, … }`. Sorts by an initial column by default; spread `getHeadProps` onto
  a `Table.HeadCell` to wire the caret + click. `enabled = false` renders a column
  non-sortable. `HeadCell`'s `sortable`/`sortDirection`/`onSort` stay the presentational layer.
- Demo sorts by HD PO # by default; checkboxes toggle sortability per column.
- Files: `src/components/use-table-sort.ts`, `src/index.ts`; docs `table-demo.tsx` + registry.

### 13. Docs — Table demo follows the Button demo's page design
**Suggestion:** "the ui for demo page for table is not following the design we have put in
components/button."

- Rebuilt the Table docs demo to use the same demo-page shell as `button-demo`: a single
  `rounded-xl` card with a `#fafafa` controls bar (`ControlLabel` + `Input` + `Select` +
  Shadcn-style pill toggles), the live preview area, and a `DynamicCodeBlock` footer —
  instead of the generic `ComponentPreview` + ad-hoc Switch/Checkbox bar. Filters (search,
  status) and the per-column sorting toggles now match the established control styling.
- File: `docs/app/(docs)/components/[slug]/demos/table-demo.tsx` (docs only — no package change).

### 14. Docs — "Christy Insight" AI column in the Table demo
**Suggestion:** "let have a column … we can call it Christy Insight. and have a brand color
text in the column cells. keep the column heading to the neutral color we are using as it though."

- Added a `Christy Insight` column to the Table demo using `<Table.HeadCell ai>` — the header
  keeps the neutral foreground text and the AI star renders before the label. Cell text uses
  the brand token `--text-accent` (per the standard: brand color is reserved for Christy/AI
  chrome; headings stay neutral).
- File: `docs/app/(docs)/components/[slug]/demos/table-demo.tsx` (docs only).

### 15. EmptyState component + standardized table empty / no-results screens
**Suggestion:** "should we have search option … in the table component or in the table shell …
because if we want to standardize no result screen and first time user screen. how can we do that?"
Decisions: search = first-class TableShell prop; empty states = a reusable `EmptyState`
component wired into TableShell.

- Reasoning shared with the user: the base `Table` only renders the rows it's handed, so it
  can't filter or know *why* it's empty — the toolbar (search) and the count (`totalItems`)
  belong to `TableShell`, which is therefore where both search and the empty-state decision live.
- New `EmptyState` (`icon` / `title` / `description` / `action`, neutral styling, `sm`/`md`).
- `TableShell` renders `EmptyState` when `totalItems === 0`: `empty` (first-time, with a CTA)
  vs `noResults` (filtered → defaults to a "Clear search" action), chosen by `isFiltered`
  (inferred from the built-in search value when omitted). Footer is hidden on the empty screen.
  Search itself was already a first-class TableShell prop (`searchValue` / `onSearchChange`).
- Files: `src/components/ui/EmptyState.tsx`, `src/components/ui/TableShell.tsx`,
  `src/components/ui/index.ts`; docs `empty-state-demo.tsx`, `table-shell-demo.tsx`, registry,
  slug page, sidebar.

### 16. TableShell standard chrome + centered empty state (Figma 987-7952 / 802-4493)
**Suggestion:** "this is how we want the table shell to include … table heading, option to
customize columns, filters, search, tabs for further easy filtering. this should be the
standard table shell until someone requests to change. … demo example section … with the
background and options to change the visual of table … user should be able to play around. …
empty state of figma like this … when the result is nothing found with search or filter or
both the context should stay in center."

- `TableShell` now renders the standard chrome top→bottom: **heading** (title + a
  **Customize** gear action), **toolbar** (built-in search + a `filters` slot), optional
  **tabs** (count badges), the table body, and the footer (count + pagination + page-size).
  New props: `filters`, `tabs`/`activeTab`/`onTabChange`, `onCustomize`/`customizeLabel`.
- **Empty/no-results corrected** to the Figma: keep the column headers **and** footer, and
  **center** the content in the body. Added `Table.Empty` (full-span centered row) and
  reworked `EmptyState` (nested-ring icon, link/CTA action). Reverted the prior approach
  (replace whole body, hide footer, `empty`/`noResults`/`isFiltered` props on TableShell).
- Demo: the TableShell page is now a playground card (matching the Button demo) — toggle
  Search / Filters / Tabs / Customize, a Customize column-visibility popover, a Watchlist-tab
  empty, search/filter no-results, and a Simulate-empty first-time screen; rich table with
  the cell variants + sorting.
- Files: `src/components/ui/TableShell.tsx`, `src/components/ui/EmptyState.tsx`,
  `src/components/Table.tsx` (`Table.Empty`); docs `table-shell-demo.tsx` + registry.

### 17. Docs — full-page TableShell playground
**Suggestion:** "for a table shell playground we will need a full page view. check how can we
achieve that."

- The component docs page is capped at `max-w-[1000px]` by `(docs)/layout.tsx` plus a 220px
  "on this page" rail — too tight for the full table chrome. Added a route **outside the
  `(docs)` group** so it skips that cap/rail while still inheriting the root layout (global
  sidebar, theme, toast): `app/playground/table-shell/page.tsx` — full-width.
- Extracted the playground into a shared client component `app/components/table-shell-playground.tsx`
  (`showCode` prop); the docs demo renders it + an "Open full-page playground ↗" link, and the
  route renders it full-width with a back link.
- Gotcha logged: importing a Phosphor icon into the **server** page module broke the build
  (`createContext is not a function` during page-data collection) — Phosphor calls
  `createContext` at module scope, so keep icons inside client components only. Used a plain
  arrow in the server page.
- Files: `docs/app/playground/table-shell/page.tsx`, `docs/app/components/table-shell-playground.tsx`,
  `docs/app/(docs)/components/[slug]/demos/table-shell-demo.tsx` (docs only).

### 18. Docs — TableShell page is full-width by default
**Suggestion:** "can we see if we can have expanded view as default for the table shell page."

- The wide orders table was cramped on the docs page: `(docs)/layout.tsx` caps every page at
  `max-w-[1000px]` and the component page adds a 220px "On this page" rail (~780px usable on
  xl). Now `/components/table-shell` renders **edge-to-edge by default** — no separate click
  into the full-page playground needed.
- The `(docs)` layout is a server component with no access to the `[slug]` param, so the
  per-route width decision is made client-side: extracted the centered width column into
  `app/components/docs-content-column.tsx` (client, `usePathname`) which drops `max-w-[1000px]`
  for routes in a `FULL_WIDTH_PATHS` set. Add a route there to make any other page full-width.
- Dropped the TOC rail for this page via a new `hideOnThisPage` prop on `DocsWithToc`
  (renders the single full-width content column instead of the `…_220px` grid). All other
  docs pages keep the 1000px cap + rail unchanged.
- Verified against the running dev server: `/components/table-shell` SSR HTML has no
  `max-w-[1000px]` and no `…_220px` grid; `/components/button` keeps both.
- Files (docs only): `docs/app/components/docs-content-column.tsx` (new),
  `docs/app/(docs)/layout.tsx`, `docs/app/components/docs-with-toc.tsx`,
  `docs/app/(docs)/components/[slug]/page.tsx`.

### 19. Docs — drag-to-reorder + toggle in the TableShell Customize popover
**Suggestion:** "can we make sure we bring the experience of dragging and moving the columns
in the customize section?" + "instead of checkbox we should use turn on and off toggle placed
on right. the item height should be at least 32px."

- The Customize popover is consumer-owned demo code (TableShell only exposes `onCustomize`),
  so this stays in the shared `app/components/table-shell-playground.tsx` (covers both the docs
  demo and the full-page playground). Not a published component — can be promoted to a reusable
  `ColumnCustomizer` later if the app needs it.
- Each row is now: a left **grip handle** (`DotsSixVertical`), the label, and the DS **`Switch`**
  on the **right** (replaced `Checkbox`); rows are **≥32px** (`min-h-[32px]`).
- **Drag-to-reorder** uses native HTML5 DnD (no new dependency — matches the `Dropzone` pattern):
  the handle initiates the drag and sets the full row as the drag image; the row is the drop
  target. A neutral 2px insertion line shows above/below the target, and `moveKey` drops *after*
  the target when dragging down / *before* when dragging up so every slot (incl. the ends) is
  reachable. `po` stays pinned first and `Qty` last; only the optional columns reorder.
- Column order flows straight through: `cols` is derived from `colOrder`, and the table
  header/body already map over `cols`, so the table reflects the new order live.
- Known limitation (demo): pointer-drag only, no keyboard reorder yet.
- Files (docs only): `docs/app/components/table-shell-playground.tsx`.

### 20. EmptyState — match the HMTX Portal Figma (watchlist empty)
**Suggestion:** "the design for empty state and even watchlist is not correct … Implement this
design from Figma." (node `802:4802` — "Your watchlist is empty").

- Pulled the exact spec via the Figma MCP and corrected `EmptyState`
  (`src/components/ui/EmptyState.tsx`) to match:
  - **Title** 16px → **18px**, line-height 1.3 → **1.44** (still `--text-primary`).
  - Title→body gap 6px → **8px**; **description** now `--text-primary` + **line-height 22px**
    (was `--text-secondary`/1.5), per the Figma (`text-&-icons/primary #212121`).
  - **Icon rings** outer 132×132 → **136×139** (52/38/24 radii, 102×103 + 66×66 inner
    unchanged); icon rendered at **32px**, neutral `--text-neutral`.
  - New opt-in **`link`** prop `{ label, onClick?, href? }` — a 14px **medium underlined**
    `--text-link` (#005b89, already the exact Figma `color/info/800`) line sitting **directly
    under the description** (no gap), instead of a separated `action`. Backward compatible;
    `action` stays for Button CTAs.
- The Figma star is **duotone** (0.2 fill + outline) — switched the watchlist icon from
  `weight="regular"` to `weight="duotone"`; applied duotone to the no-results / no-orders
  icons too for a consistent look.
- Docs updated alongside: watchlist empty now uses `link={…}` (playground), the EmptyState
  demo gains a third (link-style) example + duotone icons, and the registry documents `link`.
- Rebuilt `dist/` (`npm run build`); verified the docs dev server now serves the new markup
  (18px/`leading-[1.44]` title, 139px ring, rendered link). **Restart the docs dev server**
  if an older `dist` is cached.
- Files: `packages/design-system/src/components/ui/EmptyState.tsx`;
  `docs/app/components/table-shell-playground.tsx`,
  `docs/app/(docs)/components/[slug]/demos/empty-state-demo.tsx`, `docs/lib/component-registry.ts`.

### 21. Switch — Apple-grade spacing + a legit docs page
**Suggestion:** "the toggle is not looking professional design. check apple design system to
make the minor spacing fixes for the component. then also make the component legit as a page
for the package."

- **Spacing fix** (`src/components/Switch.tsx`): the track used a 1px `border` whose color
  matched the fill (`border-input` on `bg-input` / `border-primary` on `bg-primary`), so it
  added nothing visually but shrank the inner box and made the knob insets uneven (≈1px left
  vs 2px right). Switched to a borderless solid track with **`border-2 border-transparent`** —
  per Apple HIG, this reserves a **uniform 2px knob inset** on all sides (background-clip
  border-box keeps the track filled), so the 16px knob fills the 16px inner height and travels
  16px edge-to-edge with symmetric 2px gaps. Also: subtler knob shadow
  (`shadow-[0_1px_2px_0_rgba(0,0,0,0.2)]` instead of `shadow-lg`), `duration-200 ease-in-out`
  on both track + knob, and `ring-offset-2` for a cleaner focus ring. Size unchanged (h-5 w-9).
- **Legit page**: the demo was a 638-byte stub. Rebuilt `switch-demo.tsx` into a Radio-style
  showcase — a knob-driven Playground plus On/Off, With-helper-text, and States (disabled
  off/on, error) groups + a controlled/uncontrolled `codeTemplate`. Registry now has a
  `usageExample` and the previously-missing `defaultChecked` / `onCheckedChange` props.
- Rebuilt `dist/`; verified the dev server serves the new track (no color border) + all demo
  groups. **Restart the docs dev server** if an older `dist` is cached.
- Files: `packages/design-system/src/components/Switch.tsx`;
  `docs/app/(docs)/components/[slug]/demos/switch-demo.tsx`, `docs/lib/component-registry.ts`.

### 22. Switch — exact HMTX Portal toggle from Figma (on/off states)
**Suggestion:** "Implement this design from Figma" — `535:20294` (active) + `535:20313`
(inactive), the "Toggle - Switch" component (documented against Apple HIG).

- Supersedes the colors + sizing from #21 (the rebuilt demo page from #21 stays). Pulled both
  states via the Figma MCP and matched the spec exactly:
  - **Track**: flat, fully rounded, **2px inset** (`p-0.5`). On = `#0087ce`
    (`Color/Info/600`); off = `rgba(60,60,67,0.3)` (`Labels/Tertiary`, the iOS off gray).
  - **Knob**: a **wide white pill** (not a circle, ≈1.6:1) that travels edge-to-edge. Subtle
    shadow kept for edge definition.
  - **Size**: the Figma master is 64×28 / knob 39×24; per follow-up feedback ("too big") the
    default ships **scaled ~0.7× to a 44×20 track / 26×16 knob / 14px travel** (`h-5 w-11`,
    knob `h-4 w-[26px]`, `translate-x-[14px]`) — fits the 32px Customize rows while keeping the
    exact wide-pill ratio.
- Added semantic tokens rather than hex in the component: `--switch-on`, `--switch-off`,
  `--switch-knob` in `tokens.css` (light + a lighter dark off-fill `rgba(120,120,128,0.4)` so
  the track stays visible on dark surfaces; knob stays white in both).
- Verified the build pipeline end-to-end: `tsdown` emits the new classes into `dist/index.mjs`,
  `@source` scans it, and `dist/styles.css` now contains `.translate-x-\[21px\]`,
  `.w-\[39px\]`, and `.bg-\[var(--switch-on/off/knob)\]`; `dist/tokens.css` has the tokens.
  Served `/components/switch` renders the new toggle (blue track, 39px knob, 21px travel; old
  round knob gone). `tsc` clean.
- Note: ships at the reduced 44×20 size (see Size above); the wide-pill look is preserved. A
  proportional `size` variant could be added later if multiple sizes are needed.
- Files: `packages/design-system/src/components/Switch.tsx`,
  `packages/design-system/src/tokens.css`, `docs/lib/component-registry.ts`.

### 23. Customize popover — premium drag-to-reorder (live reorder + FLIP)
**Suggestion:** "can we improve the drag experience"

- Upgraded the column drag-reorder (docs `table-shell-playground.tsx`, still dependency-free
  native HTML5 DnD) from "static insertion line + reorder-on-drop" to a modern feel:
  - **Live reorder on hover**: `onDragOver` compares the pointer Y to each row's vertical
    midpoint (`reorderList(order, dragKey, overKey, placeAfter)`) and rearranges the list
    under the cursor in real time. No-op updates are filtered (`sameOrder`) so it doesn't
    thrash; hovering the dragged row itself is a no-op, so it's jitter-free.
  - **FLIP slide animation**: a `useLayoutEffect` (isomorphic, to dodge the SSR warning)
    records each row's rect and, when `colOrder` changes mid-drag, animates `translateY` from
    the old position to the new via the Web Animations API (160ms, custom easing). Only runs
    during an active drag; on open it just records baseline positions (no animate-on-open).
  - **Lift styling**: the dragged source row reads as a placeholder (`bg-muted/60 opacity-60`)
    while the browser drag-image floats with the cursor; grab/grabbing cursors on the handle.
  - Dropped the old `dragOverKey` state, the absolute insertion-line element, and `moveKey`.
- Verified: `tsc` clean; `/components/table-shell` renders (200, no error overlay).
- Limitation: pointer-only (HTML5 DnD has no touch). A pointer-events rewrite would add touch
  + keyboard reorder if needed later.
- Files (docs only): `docs/app/components/table-shell-playground.tsx`.

### 24. Customize popover — match the Select dropdown surface
**Suggestion:** "why the dropdown for custom is different from the select component?"

- Root cause: the Customize panel is hand-rolled demo code (TableShell only exposes
  `onCustomize`), and the package has **no generic Popover/DropdownMenu primitive** (only
  `Select`, a single-select listbox, and `Tooltip`; `ui/Dropdown.tsx` was deleted earlier).
  So the panel had drifted from `SelectContent`'s surface.
- Quick reconcile (chosen): restyled the popover `<div>` to `SelectContent`'s treatment —
  `rounded-md` (was `rounded-lg`), `bg-popover` / `text-popover-foreground` (was
  `bg-background`), `shadow-md` (was `shadow-lg`), `overflow-hidden`, and `p-1` content
  density. Now visually identical to the Status/Date `Select` dropdowns beside it.
- Animation note: `Select` uses `animate-in fade-in-0 zoom-in-95`, but the repo has **no
  tailwindcss-animate plugin**, so those are dead no-ops (Select doesn't actually animate).
  Gave the panel a real, dependency-free **scale/fade entrance** via the Web Animations API
  (120ms, `origin-top-right`) so it opens like a proper dropdown.
- Verified: `.rounded-md`/`.bg-popover`/`.text-popover-foreground`/`.shadow-md` resolve in the
  loaded CSS; `tsc` clean; `/components/table-shell` renders (200, no error overlay).
- Follow-ups offered: add the animate plugin so `Select` animates too (for true parity), or
  extract a real `Popover`/`DropdownMenu` primitive into the package (the root-cause fix).
- Files (docs only): `docs/app/components/table-shell-playground.tsx`.

### 25. Customize popover — Qty is now a managed column
**Suggestion:** "why is qty column not part of the dropdown?" → make it fully toggleable +
reorderable.

- Previously `HD PO #` and `Qty` were hard-coded outside the column map (pinned first/last),
  so only the middle `OPTIONAL_COLUMNS` appeared in the Customize panel. Moved `qty` into
  `OPTIONAL_COLUMNS` so it now has a grip + toggle in the dropdown (hideable and draggable to
  any position); `HD PO #` stays pinned first as the row identifier.
- Rendering: `qty` is now emitted inside the header/body `cols.map` (header `align="right"`,
  no sort; body `variant="input"` number cell) instead of as trailing pinned cells.
  `visibleColCount` dropped from `1 + cols.length + 1` to `1 + cols.length`.
- Verified: `tsc` clean; `/components/table-shell` renders (200, no error overlay); Qty header
  appears once (no duplication).
- Qty column is **left-aligned** (header + input cell), consistent with the other columns and
  with being draggable to any position (was `align="right"` when pinned last).
- Files (docs only): `docs/app/components/table-shell-playground.tsx`.

### 26. Table `variant="id"` — link-style only actual links
**Suggestion:** "halstead order column should not be of link color as its not a link. also the
font weight should be normal."

- `Table.Cell variant="id"` always rendered `font-medium text-[var(--text-link)]`, even with no
  `href` — so the Halstead Order # (a plain ID) looked clickable. Made it conditional on
  `href`: a real link keeps `font-medium` + `--text-link`; a plain ID now renders
  `font-normal` + `--text-primary` (neutral). Link color now implies clickability.
- Fixes Halstead in both the playground and the Table demo automatically; the HD PO # cell
  (`href="#"`) stays link-styled. Updated the `--text-link` token comment to match.
- Core change → rebuilt `dist/`. Verified on the live page: the Halstead value renders
  `font-normal text-[var(--text-primary)]`; the HD PO # value keeps `font-medium
  text-[var(--text-link)]`. Build + `tsc` clean.
- Files: `packages/design-system/src/components/Table.tsx`,
  `packages/design-system/src/tokens.css`.

### Pending
- No publish yet. All of the above is built into `dist/` and the version is bumped to
  **v0.2.6** locally (AI-star icon + table standardization + EmptyState + TableShell chrome). Tag + publish when the user approves.
