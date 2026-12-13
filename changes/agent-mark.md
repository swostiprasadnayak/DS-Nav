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

COMPONENTS.md: **Agent mark and name tag.** `import { AgentMark, AgentNameTag } from '@navanta-ai/design-system'` (Data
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

COMPONENTS.md: **Agent ask card.** `import { AgentAskCard } from '@navanta-ai/design-system'` (Feedback). Ask the agent
about one record, in the page: `agentName`, `agent` / `logoSrc` (header mark), `contextLine`, `suggestions`
(`(string | ChatPrompt)[]`), `onAsk`, `question`, `answer` (text or rich content), `isThinking`, `error` / `onRetry`,
`verification` (`{ isVerified, label?, sources? }`), `actions`, `onReset` ("New question"), `onAttach` (shows the
paperclip), `isDisabled`, `placeholder`. Controlled: it never answers by itself. It is built from the chat panel's own
chips and composer and the transcript bubbles, so use AgentChatPanel for a long conversation and this for a question
about the record on screen.
