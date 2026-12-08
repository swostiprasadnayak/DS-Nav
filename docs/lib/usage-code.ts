import React from 'react'

/**
 * Prints a live demo element as copyable code, so the Version tabs show exactly what renders.
 * Functions print the source given through `withCode`; values listed in `consts` print as
 * named constants above the component.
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

function nameOf(type: unknown): string {
  if (typeof type === 'string') return type
  const t = type as { displayName?: string; name?: string }
  return t.displayName ?? t.name ?? 'Component'
}

type Ctx = { consts: Map<unknown, string>; names: Set<string> }

function printValue(value: unknown, indent: number, ctx: Ctx): string {
  const named = ctx.consts.get(value)
  if (named) return named
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'string') return quote(value)
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (typeof value === 'function') {
    const code = (value as unknown as Record<symbol, string>)[CODE]
    if (!code) throw new Error('usageCode: wrap function props in withCode()')
    return code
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
      .map(([k, v]) => `${isIdentifier(k) ? k : quote(k)}: ${printValue(v, indent + 2, ctx)}`)
    const inline = `{ ${entries.join(', ')} }`
    if (!inline.includes('\n') && indent + inline.length <= MAX_LINE) return inline
    return `{\n${entries.map((entry) => space(indent + 2) + entry).join(',\n')},\n${space(indent)}}`
  }
  return String(value)
}

function printElement(element: React.ReactElement, indent: number, ctx: Ctx): string {
  const name = nameOf(element.type)
  ctx.names.add(name)
  const { children, ...rest } = element.props as Record<string, unknown>
  const attrs = Object.entries(rest)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      if (v === true) return k
      if (typeof v === 'string' && !ctx.consts.has(v)) return `${k}=${JSON.stringify(v)}`
      return `${k}={${printValue(v, indent + 2, ctx)}}`
    })
  const body = typeof children === 'string' ? children : children == null ? '' : printValue(children, indent + 2, ctx)
  const inlineOpen = `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  const inline = body ? `${inlineOpen}>${body}</${name}>` : `${inlineOpen} />`
  if (!inline.includes('\n') && indent + inline.length <= MAX_LINE) return inline
  const open = `<${name}\n${attrs.map((a) => space(indent + 2) + a).join('\n')}\n${space(indent)}`
  return body ? `${open}>\n${space(indent + 2)}${body}\n${space(indent)}</${name}>` : `${open}/>`
}

/**
 * A complete, pasteable example for `element`. Icons (names ending in "Icon") import from Phosphor.
 * `bare` prints imports and the element only, as the playground snippets do.
 */
export function usageCode(
  element: React.ReactElement,
  consts: Record<string, unknown> = {},
  { bare = false }: { bare?: boolean } = {}
): string {
  const ctx: Ctx = { consts: new Map(Object.entries(consts).map(([k, v]) => [v, k])), names: new Set() }
  const jsx = printElement(element, bare ? 0 : 4, ctx)
  const constLines = Object.entries(consts).map(([k, v]) => {
    ctx.consts.delete(v)
    const code = `const ${k} = ${printValue(v, 0, ctx)}`
    ctx.consts.set(v, k)
    return code
  })
  const names = [...ctx.names]
  const icons = names.filter((n) => n.endsWith('Icon')).sort()
  const ds = names.filter((n) => !n.endsWith('Icon')).sort()
  const imports = [
    `import { ${ds.join(', ')} } from '${DS}'`,
    ...(icons.length ? [`import { ${icons.join(', ')} } from '${ICONS}'`] : []),
  ]
  if (bare) return [imports.join('\n'), ...constLines, jsx].join('\n\n')
  return [
    imports.join('\n'),
    ...constLines,
    `export default function Example() {\n  return (\n    ${jsx}\n  )\n}`,
  ].join('\n\n')
}
