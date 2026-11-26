# Design-system blocks for UnifyApps

Each block here becomes one UnifyApps **custom component** in the Application Builder's block picker
(`Navanta Button`, `Navanta Data Table`, …), so UnifyApps apps are built from the design system.

```
blocks/<Name>.tsx           the block: a design-system component with JSON props
blocks/<Name>.props.json    what an app builder can set: type, options (the variants) and default of each prop
blocks/<Name>.stories.tsx   its Storybook story, tagged `unifyapps` (the tag is what puts it in the build)
blocks/ds.ts, spec.ts       the design-system import, and the helpers that read a props spec
styles/blocks.css           the stylesheet every component ships with
scripts/generate.mjs        Storybook index → one @unifyapps/custom-component-cli project and zip per block
scripts/changed.mjs         what changed since the last build (CI run summary)
```

## Build

```bash
npm run storybook:build     # Storybook, whose index.json lists the blocks
npm run unifyapps:build     # → unifyapps/out/<navanta-name>.zip + out/blocks.json
```

`--only Button,Select` builds just those (`npm run unifyapps:build -- --only Button`).

The blocks build against the package's compiled `packages/design-system/dist` (built first if it is
missing), which is what apps consume. In Storybook they render from the source.

## How a block maps onto UnifyApps

UnifyApps hands every custom component the same four props. The generated adapter
(`.build/<Type>/src/index.jsx`) maps them:

| UnifyApps | Block |
|---|---|
| `data` | the block's props (`label`, `variant`, `size`, `rows`, …); missing ones take the defaults in `<Name>.props.json` |
| `emitOnClick()` | called by the block's `onClick()` |
| `updateData(data)` + `emitOnChange()` | called by the block's `onChange(value)`: the new value is written to `data.value`, then the change event fires |

So in an app: set a Button's `variant` in its data, handle its click event; read an input's, switch's or
select's `value`, or the table's last clicked row, from the block's data after its change event.

## Adding a block

1. Write `blocks/<Name>.tsx`: default-export a component whose props are JSON values plus optional
   `onClick()` / `onChange(value)`. Import design-system components from `./ds`. Use design-system
   components and their Tailwind classes only (`styles/blocks.css` compiles the classes it finds here).
2. Write `blocks/<Name>.props.json`: every prop with its type, and `options` for each variant prop.
   Take defaults from it with `defaultsOf(spec)`.
3. Write `blocks/<Name>.stories.tsx` with `title: 'UnifyApps/<Name>'`, `tags: ['unifyapps']`,
   `args: defaultsOf(spec)` and `argTypes: argTypesOf(spec)`.
4. `npm run storybook:build && npm run unifyapps:build`, and check the zip.

## Getting the zips into UnifyApps

After a merge to `main`, the `storybook-unifyapps` workflow builds every zip, attaches them to the run
as the `unifyapps-blocks` artifact, and lists in the run summary which are new or changed. Until the
upload is scripted, upload each one by hand: UnifyApps → Custom Components → the component → Move to
Production → the zip. (The first time, add the component in development mode, then move it.)

## Known limits

- Each zip bundles React and the design system it uses (about 620 KB of JS and 115 KB of CSS,
  136 KB + 21 KB gzipped). A page with many blocks loads that once per block type.
- UnifyApps production upload failed on the Shaw tenant in 2026 (`CustomComponentFileChecks`, error
  5002). Check it on the target tenant with one block before relying on it.
