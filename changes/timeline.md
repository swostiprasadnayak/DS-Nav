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

COMPONENTS.md: **MessageThread** — `import { MessageThread } from '@navanta-ai/design-system'`. The emails, calls and notes behind a record, newest first: each entry a card with a sent / received / call / note icon, who, when, subject and body; calls carry their outcome and a folded transcript. Opt-in: `groupBySubject` (one group per subject, "Re:" ignored, or an explicit `topic`), note entries, `compose` with a reply box (`onSend`, `replyTo`, `draft`) and an add-note box (`onAddNote`) at the top, `isSending` / `error` / `isDisabled`, `isLoading` placeholders and `emptyText`. Add the sent reply or note to `entries` yourself. `tone="agent"` marks the agent's own mail and calls in the AI tint; `AgentEmailThread` is exactly that.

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
