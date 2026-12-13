## Unreleased (branch `ds-nav/forms`)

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
