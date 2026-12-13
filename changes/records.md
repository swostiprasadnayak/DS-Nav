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
