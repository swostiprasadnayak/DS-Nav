import React from 'react'

/**
 * Prints a live demo element as copyable code, so the docs show exactly what renders.
 * Functions print the source given through `withCode`; values listed in `consts` print as
 * named constants above the component; values in `refs` print as the given expression
 * (e.g. `ChartColor.Blue`).
 */
const CODE = Symbol.for('navanta.usage-code')

/** Attaches the source to print for a function prop (e.g. formatValue). */
export function withCode<T extends (...args: never[]) => unknown>(fn: T, code: string): T {
  return Object.assign(fn, { [CODE]: code })
}

const MAX_LINE = 112
const DS = '@navanta-ai/design-system'
const ICONS = '@phosphor-icons/react'

const space = (n: number) => ' '.repeat(n)
const quote = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`
const isIdentifier = (k: string) => /^[A-Za-z_$][\w$]*$/.test(k)

type Ctx = {
  values: Map<unknown, string>
  keyed: Map<string, Map<unknown, string>>
  components: Map<unknown, string>
  names: Set<string>
}

function nameOf(type: unknown, ctx: Ctx): string {
  if (typeof type === 'string') return type
  const known = ctx.components.get(type)
  if (known) return known
  const t = type as { displayName?: string; name?: string }
  return t.displayName ?? t.name ?? 'Component'
}

/** A value under `key`: a ref scoped to that key wins over a global one. */
function printEntry(key: string, value: unknown, indent: number, ctx: Ctx): string {
  return ctx.keyed.get(key)?.get(value) ?? printValue(value, indent, ctx)
}

function printValue(value: unknown, indent: number, ctx: Ctx): string {
  const named = ctx.values.get(value)
  if (named) return named
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'string') return quote(value)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (typeof value === 'function') {
    const code = (value as unknown as Record<symbol, string>)[CODE]
    if (!code) throw new Error('usageCode: wrap function props in withCode()')
    // Later lines of a multi-line function line up under the line it starts on.
    return code.replace(/\n/g, '\n' + space(indent))
  }
  if (React.isValidElement(value)) return printElement(value, indent, ctx)
  if (Array.isArray(value)) {
    const items = value.map((item) => printValue(item, indent + 2, ctx))
    const inline = `[${items.join(', ')}]`
    if (!inline.includes('\n') && indent + inline.length <= MAX_LINE) return inline
    return `[\n${items.map((item) => space(indent + 2) + item).join(',\n')},\n${space(indent)}]`
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${isIdentifier(k) ? k : quote(k)}: ${printEntry(k, v, indent + 2, ctx)}`)
    const inline = `{ ${entries.join(', ')} }`
    if (!inline.includes('\n') && indent + inline.length <= MAX_LINE) return inline
    return `{\n${entries.map((entry) => space(indent + 2) + entry).join(',\n')},\n${space(indent)}}`
  }
  return String(value)
}

function printChildren(children: unknown, indent: number, ctx: Ctx): string[] {
  return React.Children.toArray(children as React.ReactNode).map((child) =>
    typeof child === 'string' || typeof child === 'number' ? String(child) : printValue(child, indent, ctx)
  )
}

function printElement(element: React.ReactElement, indent: number, ctx: Ctx): string {
  const { children, ...rest } = element.props as Record<string, unknown>
  if (element.type === React.Fragment) {
    const lines = printChildren(children, indent + 2, ctx)
    return `<>\n${lines.map((line) => space(indent + 2) + line).join('\n')}\n${space(indent)}</>`
  }
  const name = nameOf(element.type, ctx)
  ctx.names.add(name)
  const attrs = Object.entries(rest)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      if (v === true) return k
      if (typeof v === 'string' && !ctx.values.has(v) && !ctx.keyed.get(k)?.has(v)) return `${k}=${JSON.stringify(v)}`
      return `${k}={${printEntry(k, v, indent + 2, ctx)}}`
    })
  const body = typeof children === 'string' ? children : children == null ? '' : printChildren(children, indent + 2, ctx).join('\n' + space(indent + 2))
  const inlineOpen = `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  const inline = body ? `${inlineOpen}>${body}</${name}>` : `${inlineOpen} />`
  if (!inline.includes('\n') && indent + inline.length <= MAX_LINE) return inline
  const open = `<${name}\n${attrs.map((a) => space(indent + 2) + a).join('\n')}\n${space(indent)}`
  return body ? `${open}>\n${space(indent + 2)}${body}\n${space(indent)}</${name}>` : `${open}/>`
}

export interface UsageOptions {
  /** Imports and the elements only, as the playground snippets do. */
  bare?: boolean
  /** module → names. Default: icons (names ending in "Icon") from Phosphor, the rest from the design system. */
  imports?: Record<string, string[]>
  /** expression → value, printed as the expression wherever the value appears (e.g. colour tokens). */
  refs?: Record<string, unknown>
  /** key → refs that apply only under that key, for tokens that share a value (e.g. 'line' under `kind`). */
  keyRefs?: Record<string, Record<string, unknown>>
  /** name → component, for components without a displayName. */
  components?: Record<string, unknown>
}

/** A complete, pasteable example for `element`. */
export function usageCode(
  element: React.ReactElement,
  consts: Record<string, unknown> = {},
  { bare = false, imports, refs = {}, keyRefs = {}, components = {} }: UsageOptions = {}
): string {
  const ctx: Ctx = {
    values: new Map([
      ...Object.entries(refs).map(([code, value]) => [value, code] as const),
      ...Object.entries(consts).map(([name, value]) => [value, name] as const),
    ]),
    keyed: new Map(
      Object.entries(keyRefs).map(([key, list]) => [key, new Map(Object.entries(list).map(([code, value]) => [value, code]))])
    ),
    components: new Map(Object.entries(components).map(([name, component]) => [component, name])),
    names: new Set(),
  }
  const jsx = printElement(element, bare ? 0 : 4, ctx)
  const constLines = Object.entries(consts).map(([name, value]) => {
    ctx.values.delete(value)
    const code = `const ${name} = ${printValue(value, 0, ctx)}`
    ctx.values.set(value, name)
    return code
  })
  const names = [...ctx.names]
  const importLines = imports
    ? Object.entries(imports).map(([from, list]) => `import { ${list.join(', ')} } from '${from}'`)
    : [
        `import { ${names.filter((n) => !n.endsWith('Icon')).sort().join(', ')} } from '${DS}'`,
        ...(names.some((n) => n.endsWith('Icon'))
          ? [`import { ${names.filter((n) => n.endsWith('Icon')).sort().join(', ')} } from '${ICONS}'`]
          : []),
      ]
  if (bare) return [importLines.join('\n'), ...constLines, jsx].join('\n\n')
  return [
    importLines.join('\n'),
    ...constLines,
    `export default function Example() {\n  return (\n    ${jsx}\n  )\n}`,
  ].join('\n\n')
}
