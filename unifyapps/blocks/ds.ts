// Blocks import the design system through this file, never by package name. In Storybook it is the
// source. scripts/generate.mjs replaces this file in each UnifyApps build with one that re-exports the
// package's compiled dist/index.mjs, which is what apps consume (and the CLI's fixed Vite config
// cannot be told to prefer Button.tsx over an old Button.js beside it).
export * from '../../packages/design-system/src/index'
