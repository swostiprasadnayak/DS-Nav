# UnifyApps packaging

Turns the design-system components into UnifyApps custom components, straight from the components:
there is no per-component code. CI runs it after the Storybook build (`.github/workflows/design-deploy.yml`).

```bash
npm run storybook:build      # writes storybook-static/manifests/components.json (props from the TS types)
npm run unifyapps:build      # → .unifyapps/out/<navanta-name>.zip + blocks.json
node scripts/unifyapps/build.mjs --only Button,Pill    # just these
node scripts/unifyapps/build.mjs --no-smoke            # skip the render check
```

## How a component becomes a UnifyApps component

UnifyApps hands every custom component the same four props: `data`, `updateData`, `emitOnClick`,
`emitOnChange`. `build.mjs` reads each component's props from the manifest and generates
`export default createAdapter(Component, spec)` (`runtime.jsx`), which maps them:

| Component prop (from its types) | In UnifyApps `data` |
|---|---|
| string, number, boolean | the same |
| literal union (`'sm' \| 'md' \| 'lg'`) | one of those strings; the options are listed in `blocks.json` |
| arrays, objects (`options`, `items`…) | JSON |
| `Date` | `'YYYY-MM-DD'` |
| icon (`ReactNode` named `*icon*`, or a Phosphor `Icon`) | a name from `icons.mjs` |
| other `ReactNode` (`children`, `title`…) | text |
| `onClick` | fires the click event |
| `onChange`, `on<Prop>Change` | writes the new value to `data.<prop>` and `data.value`, then fires the change event |
| any other `on*` (`onSelect`, `onClose`…) | `data.event` names it; with a value it's a change (`data.value`), without one a click |
| — | `theme: 'light' \| 'dark'` on every component |

Each zip also carries the package's compiled `styles.css` and Tailwind's reset scoped to the component's
own box (UnifyApps pages have no reset, and the components are styled on top of it).

## What isn't packaged, and why

A component is left out when it has a *required* prop JSON can't carry (a render function, `rowKey`), or
when it renders nothing or throws in the render check (`smoke.mjs`: each zip mounted the way UnifyApps
mounts it, in jsdom, a browser simulated in Node, so no Chrome or system libraries are needed). `blocks.json` (`skipped`) and the CI run
summary list each one with its reason. The fix belongs in the component: a JSON-friendly prop (for
example `options` on Select, `field`/`format` on DataTable columns), so the component stays the one
source of its API.

## Getting the zips into UnifyApps

The `design-deploy` run attaches the zips as the `unifyapps-blocks` artifact and lists which changed.
Until the upload is scripted, upload each by hand: UnifyApps → Custom Components → the component → Move
to Production → the zip.

Each zip bundles React and the design system (about 620–760 KB of JS, 140 KB gzipped).
