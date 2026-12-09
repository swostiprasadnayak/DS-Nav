// Rules that hold across every component, plus radius, shadow and spacing tokens. One source for the
// /rules page and the AI files. Only rules the code or the team already set are here; open
// questions are not shown as rules.
import { COMPONENT_A11Y, COMPONENT_GUIDES, type GuideSource } from './component-guides'
import { componentRegistry } from './component-registry'

export type SiteRule = { text: string; source: GuideSource; slug?: string }

export const SITE_RULES: SiteRule[] = [
  { text: 'Use semantic tokens (`--text-primary`, `--surface-base`, `--border-default`), never hex.', source: 'team' },
  { text: 'Keep the UI neutral. Brand colour is only for Christy (AI) surfaces.', source: 'team' },
  { text: '`DataTable` is the only table. The compound `Table` is deprecated.', source: 'team', slug: 'data-table' },
  { text: 'Table columns align left, numbers too. Only the last column aligns right.', source: 'code', slug: 'data-table' },
  { text: '`TableShell` filters go in one `facets` list. The filter bar and narrow-width popover come free.', source: 'code', slug: 'table-shell' },
  { text: 'Pass the same `columns` to `TableShell` and `DataTable`, and share one `visibleKeys`.', source: 'code', slug: 'table-shell' },
  { text: 'Menus, selects and tooltips escape clipped containers on their own. Don’t re-portal them.', source: 'code' },
  { text: 'New props are opt-in. Adding one never changes how existing screens look.', source: 'team' },
  { text: 'Icons are Phosphor. Pills use the duotone weight.', source: 'team', slug: 'pill' },
]

/** A shipped token (from the package's tokens.css) and the components that use it today. */
export type TokenRow = { token: string; value: string; usedIn?: string }

export const RADIUS: TokenRow[] = [
  { token: '--radius-sm', value: '4px', usedIn: 'Select, Breadcrumbs, Skeleton, Dropzone' },
  { token: '--radius-md', value: '6px', usedIn: 'Accordion, square Avatar, follow-up chips' },
  { token: '--radius-lg', value: '8px', usedIn: 'Card, Date Range Picker, agent cards' },
  { token: '--radius-xl', value: '12px', usedIn: 'Card, Detail Panel, Table Shell, Panel Info Grid' },
  { token: '--radius-full', value: 'Round', usedIn: 'Avatar, chips, chat bubbles' },
]

export const SHADOW: TokenRow[] = [
  { token: '--shadow-dropdown', value: '0 4px 15px', usedIn: 'Popover, Tooltip' },
  { token: '--shadow-menu', value: '0 4px 6px', usedIn: 'Popover, Column Filter Menu' },
  { token: '--shadow-modal', value: '0 20px 25px', usedIn: 'Dialog' },
  { token: '--shadow-panel', value: '2px 0 4px', usedIn: 'Side Navigation' },
  { token: '--shadow-panel-light', value: '4px 0 4px', usedIn: 'Side Navigation' },
  { token: '--shadow-card', value: '0 1px 3px' },
  { token: '--shadow-focus', value: '3px ring' },
]

/** No spacing tokens ship; components use Tailwind's 4px steps. Most used first. */
export const SPACING_NOTE = 'No spacing tokens ship. Use Tailwind’s 4px steps; these five cover most components.'
export const SPACING: TokenRow[] = [
  { token: '2', value: '8px', usedIn: '166 uses in components' },
  { token: '1', value: '4px', usedIn: '116 uses' },
  { token: '3', value: '12px', usedIn: '112 uses' },
  { token: '1.5', value: '6px', usedIn: '94 uses' },
  { token: '4', value: '16px', usedIn: '59 uses' },
]

/** Every component's known debt and accessibility gaps, for the /known-debt page and the AI files. */
export function knownDebt() {
  return componentRegistry
    .map((meta) => ({
      slug: meta.slug,
      name: meta.name,
      items: COMPONENT_GUIDES[meta.slug]?.debt ?? COMPONENT_A11Y[meta.slug]?.gaps ?? [],
    }))
    .filter((entry) => entry.items.length > 0)
}

const tokenTable = (title: string, rows: TokenRow[], head = 'Token') =>
  [`## ${title}`, '', `| ${head} | Value | Used in today |`, '|---|---|---|', ...rows.map((r) => `| \`${r.token}\` | ${r.value} | ${r.usedIn ?? 'Nothing yet'} |`), ''].join('\n')

/** /llms/rules.md */
export function siteRulesMarkdown(): string {
  return [
    '# Navanta Design System: rules across components',
    '',
    'Each rule ends with its source: (code) enforced by the components, (team) a team decision.',
    '',
    '## Rules',
    '',
    ...SITE_RULES.map((r) => `- ${r.text} (${r.source})`),
    '',
    tokenTable('Radius', RADIUS),
    tokenTable('Shadow', SHADOW),
    tokenTable('Spacing', SPACING, 'Tailwind step').replace('## Spacing\n', `## Spacing\n\n${SPACING_NOTE}\n`),
    '## Known debt (don’t fix in passing)',
    '',
    ...knownDebt().flatMap((d) => [`### ${d.name} (\`${d.slug}\`)`, '', ...d.items.map((i) => `- ${i}`), '']),
  ].join('\n')
}
