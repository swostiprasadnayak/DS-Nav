## Unreleased (branch `ds-nav/forms`)

### Column filter clicks stay in their menu
**Suggestion:** In a sortable column, a press on the funnel, its label or anything in its menu also reached the header cell and sorted the table, because React bubbles clicks from a portal up the component tree. Every supply-chain branch wraps the menu to stop it.
- `ColumnFilterMenu` stops click propagation on its own wrapper, so the label, the funnel and the portalled menu no longer reach a sortable `<th>`. Only the menu's Sort rows sort. Closing on a press outside is unchanged (it listens for native `mousedown`).
- Note: a click on the label next to the funnel no longer sorts the column either, the same as the portals' wrapper.
- Files: `packages/design-system/src/components/data-table/ColumnFilterMenu.tsx`, `storybook/stories/ColumnFilterMenu.stories.tsx` (new `InSortableHeader` story), `docs/lib/component-registry.ts` (data-table `ColumnFilterMenu` row).
