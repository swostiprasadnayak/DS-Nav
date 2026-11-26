import type { StorybookConfig } from '@storybook/react-vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// Two sets of stories:
//   stories/                the design-system catalogue, one file per component (title "Components/…")
//   ../unifyapps/blocks/    the UnifyApps blocks (title "UnifyApps/…", tag "unifyapps"). A block story
//                           is also the build list: unifyapps/scripts/generate.mjs reads this
//                           Storybook's index.json and builds one UnifyApps custom component per block.
// Both import the design system from its source (packages/design-system/src), so no package build
// is needed first and every change shows up live.
const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: ['../stories/**/*.stories.@(ts|tsx|mdx)', '../../unifyapps/blocks/**/*.stories.@(ts|tsx)'],
  // addon-mcp: `storybook dev` serves an MCP server at /mcp, so coding agents can list the components and
  // read each one's props, variants and story code. componentsManifest writes the same knowledge to
  // manifests/components.json in every build (the deployed Storybook serves it as a static file).
  addons: ['@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-mcp'],
  features: { componentsManifest: true },
  docs: { defaultName: 'Docs' },
  typescript: { reactDocgen: 'react-docgen-typescript' },
  async viteFinal(viteConfig) {
    viteConfig.plugins = [...(viteConfig.plugins ?? []), tailwindcss()]
    // Stories import the package by its public name, as an app would; resolve it to the source.
    const source = (path: string) => fileURLToPath(new URL(`../../packages/design-system/src/${path}`, import.meta.url))
    const aliases = [
      { find: /^@navanta-ai\/design-system$/, replacement: source('index.ts') },
      { find: /^@navanta-ai\/design-system\/charts$/, replacement: source('charts/index.ts') },
    ]
    const existing = viteConfig.resolve?.alias
    viteConfig.resolve = {
      ...viteConfig.resolve,
      // Some components still have an old .js twin beside the .tsx (Tooltip.js, Avatar.js, …). The
      // package build takes the TypeScript one; Vite's default order would take the .js.
      extensions: ['.mjs', '.mts', '.ts', '.tsx', '.js', '.jsx', '.json'],
      alias: Array.isArray(existing) ? [...existing, ...aliases] : [...Object.entries(existing ?? {}).map(([find, replacement]) => ({ find, replacement: String(replacement) })), ...aliases],
    }
    // The components' "use client" banners mean nothing in Storybook; don't print one warning per file.
    const rollupOptions = viteConfig.build?.rollupOptions ?? {}
    viteConfig.build = {
      ...viteConfig.build,
      rollupOptions: {
        ...rollupOptions,
        onwarn(warning, warn) {
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE' || warning.code === 'SOURCEMAP_ERROR') return
          if (rollupOptions.onwarn) rollupOptions.onwarn(warning, warn)
          else warn(warning)
        },
      },
    }
    return viteConfig
  },
}

export default config
