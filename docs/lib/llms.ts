// Markdown for AI agents, generated from the same component registry the docs pages render, so it
// never drifts from them. Served (as static files at build time) by:
//   /llms.txt                       the index (llmstxt.org format): what this is, install, conventions,
//                                   and one link per component
//   /llms/components/<slug>.md      one component's full reference
//   /llms-full.txt                  every component in one file
import { CATEGORIES, componentRegistry, type ComponentMeta } from './component-registry'

const PACKAGE = '@navanta-ai/design-system'

/** Where the deployed Storybook lives (its /manifests/components.json is the machine-readable twin). */
const STORYBOOK_URL = process.env.NEXT_PUBLIC_STORYBOOK_URL ?? 'https://storybook.priv.navanta.ai'

export const componentMarkdownPath = (slug: string) => `/llms/components/${slug}.md`

const INSTALL = `## Install and import

\`\`\`bash
npm install ${PACKAGE} @phosphor-icons/react
\`\`\`

\`\`\`ts
// Components by name from the package root (charts from '${PACKAGE}/charts'):
import { Button, DataTable, TableShell } from '${PACKAGE}'

// The compiled styles, once at the app root. Self-contained: tokens (light and dark), the theme
// scale and every utility class the components use, with no preflight.
import '${PACKAGE}/styles.css'
\`\`\`

Icons are Phosphor (\`@phosphor-icons/react\`): \`weight="regular"\` by default, \`duotone\` only for
heading-level icons, \`fill\` only for high-emphasis states.`

const CONVENTIONS = `## Conventions across every component

- **Semantic tokens, not hard-coded colour.** Components resolve to token variables
  (\`--text-primary\`, \`--surface-base\`, \`--border-default\`, …). Override tokens to re-theme; don't
  override component internals.
- **Neutral UI; brand colour is for Christy (AI) only:** \`ChristySuggestions\`, the \`christy\`
  Button variant, AI-star headings.
- **New props and variants are opt-in and backward-compatible.**
- **\`DataTable\` is the one standard table** (declarative \`columns[]\` + \`data[]\`; each column owns
  its header, \`cell(row, ctx)\`, width, \`align\` and sort). The compound \`Table\` is deprecated.
- **Table alignment:** every column left-aligned by default, numbers included; only the last column
  right-aligns (\`align: 'right'\`).
- **\`TableShell\` filtering uses \`facets\`**: search, dropdowns, chips and toggles as one
  \`facets={[…]}\` list. The applied-filters bar, the one-row layout and the collapse into a
  "Filters" popover on narrow widths are automatic.
- **\`TableShell\` Customize reads your columns:** pass the same \`columns\` the \`DataTable\` renders;
  share one \`visibleKeys\` state between the two.
- **Overlays portal out of clipped containers** and flip or clamp to the viewport (\`Tooltip\`,
  \`Select\`, \`ColumnFilterMenu\`, filter popovers).
- **KPI cards** have token-defined spacing and height, for a consistent footprint in a \`KpiGrid\`.`

const escapeCell = (text: string) => text.replace(/\|/g, '\\|').replace(/\n+/g, ' ')

/** One component's reference: description, import, usage, props, variants, guidelines, accessibility. */
export function componentMarkdown(meta: ComponentMeta, headingLevel = 1): string {
  const h = (level: number) => '#'.repeat(headingLevel + level)
  const lines: string[] = [
    `${h(0)} ${meta.name}`,
    '',
    `> ${meta.description}`,
    '',
    `Category: ${meta.category}. Import: \`import { ${meta.importName} } from '${PACKAGE}'\`.`,
    '',
  ]

  if (meta.usageExample) {
    lines.push(`${h(1)} Usage`, '', '```tsx', meta.usageExample.trim(), '```', '')
  }

  if (meta.props.length) {
    lines.push(`${h(1)} Props`, '', '| Prop | Type | Default | Description |', '|---|---|---|---|')
    for (const prop of meta.props) {
      lines.push(
        `| \`${prop.name}\` | \`${escapeCell(prop.type)}\` | ${prop.default ? `\`${escapeCell(prop.default)}\`` : ''} | ${escapeCell(prop.description)} |`,
      )
    }
    lines.push('')
  }

  const variants = meta.knobs.filter((knob) => knob.type === 'select' && knob.options?.length)
  if (variants.length) {
    lines.push(`${h(1)} Variants`, '')
    for (const knob of variants) {
      lines.push(`- \`${knob.name}\`: ${knob.options!.map((option) => `\`${option}\``).join(', ')} (default \`${String(knob.default)}\`)`)
    }
    lines.push('')
  }

  if (meta.guidelines) lines.push(`${h(1)} Guidelines`, '', meta.guidelines.trim(), '')
  if (meta.accessibility) lines.push(`${h(1)} Accessibility`, '', meta.accessibility.trim(), '')

  return lines.join('\n')
}

const byCategory = () =>
  CATEGORIES.map((category) => ({
    category,
    components: componentRegistry.filter((meta) => meta.category === category).sort((a, b) => a.name.localeCompare(b.name)),
  })).filter((group) => group.components.length > 0)

const HEADER = `# Navanta Design System

> React 19 component library for Navanta's client portals and UnifyApps applications, published as
> \`${PACKAGE}\`. Tailwind v4 styles, semantic design tokens (light and dark), Phosphor icons.
> Use these components and tokens rather than writing new UI primitives.`

/** /llms.txt: the index. */
export function llmsIndex(): string {
  const sections = byCategory().map(
    ({ category, components }) =>
      `## ${category}\n\n${components
        .map((meta) => `- [${meta.name}](${componentMarkdownPath(meta.slug)}): ${meta.description}`)
        .join('\n')}`,
  )
  return [
    HEADER,
    INSTALL,
    CONVENTIONS,
    ...sections,
    `## Optional

- [Every component in one file](/llms-full.txt): this index's component pages, concatenated.
- [Storybook](${STORYBOOK_URL}): every component and variant rendered, with live controls.
- [Storybook component manifest](${STORYBOOK_URL}/manifests/components.json): the same components as JSON (props, stories, code).
- [Iconography](/iconography), [Colors](/colors), [Typography](/typography), [Accessibility](/accessibility): the foundations pages.`,
  ].join('\n\n') + '\n'
}

/** /llms-full.txt: everything in one file. */
export function llmsFull(): string {
  const sections = byCategory().map(
    ({ category, components }) => `## ${category}\n\n${components.map((meta) => componentMarkdown(meta, 3)).join('\n')}`,
  )
  return [HEADER, INSTALL, CONVENTIONS, ...sections].join('\n\n') + '\n'
}

export const markdownResponse = (body: string) =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
