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
- COMPONENTS.md: in the AI Recommendation Band section, add the props `reasons / reasonsLabel / defaultReasonsOpen`,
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
- COMPONENTS.md: in the Pill section, variant type `'info' | 'danger' | 'warning' | 'neutral' | 'success' | 'ai'`,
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
