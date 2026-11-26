// The Iconography page shown by stories/Iconography.stories.tsx. Kept out of the story file because
// Storybook's indexer parses story files statically and can't parse this module's build-time source scan.
import { useEffect, useMemo, useState } from 'react'
import * as Phosphor from '@phosphor-icons/react'
import type { Icon, IconWeight } from '@phosphor-icons/react'
import { AiStar, Input, SegmentedControl, ToneIcon, type ToneIconTone } from '@navanta-ai/design-system'

// ── The catalogue ────────────────────────────────────────────────────────────────────────────────
// Every Phosphor icon the package exports (the design system's one icon set), and the ones the
// design system's own components import, read from their source at build time so the list stays true.

function isIconComponent(value: unknown): value is Icon {
  return !!value && typeof value === 'object' && '$$typeof' in value && 'render' in value
}

const ALL_ICONS: Array<[string, Icon]> = Object.entries(Phosphor)
  // IconBase and SSRBase are Phosphor's internal bases (they need a `weights` map passed in), not icons.
  .filter(([name, value]) => /^[A-Z]/.test(name) && !name.endsWith('Icon') && !['IconBase', 'SSRBase'].includes(name) && isIconComponent(value))
  .map(([name, value]) => [name, value as Icon] as [string, Icon])
  .sort(([a], [b]) => a.localeCompare(b))

const SOURCES = import.meta.glob('../../packages/design-system/src/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Icon name → the design-system files that import it. */
const USED_BY: Map<string, string[]> = (() => {
  const used = new Map<string, string[]>()
  const importPattern = /import\s*(?:type\s*)?\{([^}]+)\}\s*from\s*['"]@phosphor-icons\/react['"]/g
  for (const [path, source] of Object.entries(SOURCES)) {
    const file = path.replace(/^.*\/src\//, '')
    for (const match of source.matchAll(importPattern)) {
      for (const specifier of match[1].split(',')) {
        const name = specifier.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0]
        if (!/^[A-Z]/.test(name) || name === 'Icon' || name === 'IconWeight' || name === 'IconProps') continue
        used.set(name, [...(used.get(name) ?? []), file])
      }
    }
  }
  return used
})()

export const WEIGHTS: IconWeight[] = ['regular', 'duotone', 'fill', 'bold', 'light', 'thin']
export const SIZES = ['14', '16', '20', '24', '32']
const TONES: ToneIconTone[] = ['iris', 'rose', 'blue', 'amber', 'green']

const words = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
const normalise = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '')

// ── The page ─────────────────────────────────────────────────────────────────────────────────────

export interface IconographyProps {
  weight: IconWeight
  size: number
  /** Which icons the catalogue opens on. */
  initialScope?: 'used' | 'all'
}

function IconTile({ name, Glyph, weight, size, usedIn, copied, onCopy }: {
  name: string
  Glyph: Icon
  weight: IconWeight
  size: number
  usedIn?: string[]
  copied: boolean
  onCopy: () => void
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      title={usedIn ? `${name}: used in ${usedIn.join(', ')}` : `${name}: click to copy the import`}
      className="group flex min-w-0 flex-col items-center gap-2 rounded-[8px] border border-border bg-background px-2 py-3 text-foreground transition-colors hover:border-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Glyph size={size} weight={weight} />
      <span className="w-full truncate text-center text-[11px] text-muted-foreground group-hover:text-foreground">
        {copied ? 'Copied' : words(name)}
      </span>
    </button>
  )
}

export function Iconography({ weight, size, initialScope = 'used' }: IconographyProps) {
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<'all' | 'used'>(initialScope)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(null), 1200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const icons = useMemo(() => {
    const term = normalise(query)
    return ALL_ICONS.filter(([name]) => (scope === 'all' || USED_BY.has(name)) && (!term || normalise(name).includes(term)))
  }, [query, scope])

  const copy = (name: string) => {
    const snippet = `import { ${name} } from '@phosphor-icons/react'\n\n<${name} size={${size}} weight="${weight}" />`
    navigator.clipboard?.writeText(snippet).catch(() => undefined)
    setCopied(name)
  }

  return (
    <div className="flex max-w-[1180px] flex-col gap-8 text-foreground">
      <header className="flex flex-col gap-2">
        <h1 className="text-[22px] font-semibold">Iconography</h1>
        <p className="max-w-[70ch] text-[14px] text-muted-foreground">
          The design system uses one icon set, <a className="underline" href="https://phosphoricons.com" target="_blank" rel="noreferrer">Phosphor</a>{' '}
          (<code>@phosphor-icons/react</code>), plus a few Navanta icons of its own. Click an icon to copy its import and usage.
          Weight and size are in the Controls panel.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-[16px] font-semibold">Navanta icons</h2>
        <div className="flex flex-wrap items-end gap-6">
          <figure className="flex flex-col items-center gap-2">
            <AiStar size={28} variant="large" />
            <figcaption className="text-[12px] text-muted-foreground">AiStar · large</figcaption>
          </figure>
          <figure className="flex flex-col items-center gap-2">
            <AiStar size={18} />
            <figcaption className="text-[12px] text-muted-foreground">AiStar · small</figcaption>
          </figure>
          {TONES.map((tone) => (
            <figure key={tone} className="flex flex-col items-center gap-2">
              <ToneIcon icon={Phosphor.Package} tone={tone} size={28} />
              <figcaption className="text-[12px] text-muted-foreground">ToneIcon · {tone}</figcaption>
            </figure>
          ))}
        </div>
        <p className="text-[12px] text-muted-foreground">
          <code>AiStar</code> marks AI-generated content. <code>ToneIcon</code> wraps any Phosphor icon in one of five tones for headings
          and tiles.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[16px] font-semibold">Phosphor catalogue</h2>
          <span className="text-[12px] tabular-nums text-muted-foreground">
            {icons.length} of {scope === 'used' ? `${USED_BY.size} used in the design system` : `${ALL_ICONS.length} icons`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-[220px] flex-1">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search icons, e.g. warning, truck, calendar"
              clearable
              onClear={() => setQuery('')}
              iconLeft={<Phosphor.MagnifyingGlass size={16} />}
            />
          </div>
          <SegmentedControl
            value={scope}
            onValueChange={(value) => setScope(value as 'all' | 'used')}
            options={[
              { value: 'used', label: `Used in the design system (${USED_BY.size})` },
              { value: 'all', label: `All Phosphor (${ALL_ICONS.length})` },
            ]}
          />
        </div>
        {icons.length === 0 ? (
          <p className="py-10 text-center text-[13px] text-muted-foreground">No icon matches “{query}”.</p>
        ) : (
          <div className="grid gap-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 1fr))' }}>
            {icons.map(([name, Glyph]) => (
              <IconTile
                key={name}
                name={name}
                Glyph={Glyph}
                weight={weight}
                size={size}
                usedIn={USED_BY.get(name)}
                copied={copied === name}
                onCopy={() => copy(name)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[10px] border border-border p-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2px] text-green-600">Do</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] text-muted-foreground">
            <li>Use outline (<code>weight="regular"</code>) by default.</li>
            <li>Use <code>duotone</code> only for heading-level icons.</li>
            <li>Use <code>fill</code> only for high-emphasis states.</li>
            <li>Size icons 14, 16 or 20 in controls and tables; 24+ only for headings and empty states.</li>
          </ul>
        </div>
        <div className="rounded-[10px] border border-border p-4">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2px] text-red-600">Don’t</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-[13px] text-muted-foreground">
            <li>Mix other icon packs into a screen.</li>
            <li>Use filled icons everywhere by default.</li>
            <li>Colour icons with raw hex values; inherit the text colour or use a token.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

