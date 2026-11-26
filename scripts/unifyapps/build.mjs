#!/usr/bin/env node
// Packages the design-system components as UnifyApps custom components, straight from the components:
// nothing per component is written by hand.
//
//   node scripts/unifyapps/build.mjs [--only Button,Pill] [--no-smoke]
//
// 1. Reads Storybook's components manifest (storybook/storybook-static/manifests/components.json: every
//    component's props, from its TypeScript types; run `npm run storybook:build` first) and the package's
//    exports.
// 2. Sorts each component's props by what UnifyApps' JSON `data` can carry: strings, numbers, booleans,
//    variants (literal unions), arrays/objects, dates (as 'YYYY-MM-DD'), icons (as a name from icons.js),
//    React children (as text). onClick becomes the click event; onChange / on<Prop>Change the change
//    event. A component with a *required* prop that JSON can't carry (a render function, a React
//    element) is skipped, with the reason.
// 3. For each component writes a @unifyapps/custom-component-cli project to .unifyapps/build/<Type>/:
//    `export default createAdapter(<Component from packages/design-system/dist>, <spec>)` (runtime.jsx),
//    plus the package's compiled styles.css and Tailwind's reset scoped to the component's own box. Then
//    runs the CLI's `build`, a few at a time.
// 4. Renders every zip the way UnifyApps mounts it, in jsdom (smoke.mjs). One that throws or renders
//    nothing is left out of out/ and listed as skipped.
// 5. Writes .unifyapps/out/: the zips and blocks.json (each component's type, zip, hash and props).
import { createHash } from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { availableParallelism } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ICON_NAMES } from './icons.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = resolve(HERE, '../..')
const WORK = join(REPO, '.unifyapps')
const BUILD = join(WORK, 'build')
const OUT = join(WORK, 'out')
const PACKAGE = join(REPO, 'packages/design-system')
const MANIFEST = join(REPO, 'storybook/storybook-static/manifests/components.json')

const args = process.argv.slice(2)
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',').map((name) => name.trim()) : null
const smoke = !args.includes('--no-smoke')
const require = createRequire(import.meta.url)

function fail(message) {
  console.error(`\n✗ ${message}\n`)
  process.exit(1)
}
const run = (command, commandArgs, cwd) =>
  new Promise((done) => {
    const child = spawn(command, commandArgs, { cwd, env: { ...process.env, NODE_ENV: 'production' } })
    let log = ''
    child.stdout.on('data', (chunk) => (log += chunk))
    child.stderr.on('data', (chunk) => (log += chunk))
    child.on('close', (code) => done({ code, log }))
  })

// ── 1. Inputs ────────────────────────────────────────────────────────────────────────────────────────
if (!existsSync(MANIFEST)) fail(`No components manifest at ${relative(REPO, MANIFEST)}. Run npm run storybook:build first.`)
if (!existsSync(join(PACKAGE, 'dist/index.mjs'))) {
  const built = spawnSync('npm', ['run', 'build', '-w', 'packages/design-system'], { cwd: REPO, stdio: 'inherit' })
  if (built.status !== 0) fail('The package build failed.')
}

/** Names a package entry exports (values only, not types), following `export * from` re-exports. */
function exportsOf(file, names = new Set(), seen = new Set()) {
  if (seen.has(file)) return names
  seen.add(file)
  const source = readFileSync(file, 'utf8')
  for (const [, list] of source.matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const part of list.split(',')) {
      const name = part.trim()
      if (!name || name.startsWith('type ')) continue
      names.add(name.split(/\s+as\s+/).pop().trim())
    }
  }
  for (const [, from] of source.matchAll(/export\s*\*\s*from\s*['"](\.[^'"]+)['"]/g)) {
    const base = resolve(dirname(file), from)
    const target = ['.ts', '.tsx', '/index.ts', '/index.tsx'].map((ext) => base + ext).find(existsSync)
    if (target) exportsOf(target, names, seen)
  }
  return names
}
const ENTRIES = [
  { names: exportsOf(join(PACKAGE, 'src/index.ts')), file: join(PACKAGE, 'dist/index.mjs') },
  { names: exportsOf(join(PACKAGE, 'src/charts/index.ts')), file: join(PACKAGE, 'dist/charts.mjs') },
]

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'))

// ── 2. Props → what JSON can carry ──────────────────────────────────────────────────────────────────
const SKIP_PROPS = new Set(['className', 'style', 'id', 'ref', 'key', 'name'])
const literal = (text) => {
  const match = /^"(.*)"$/.exec(text.trim())
  return match ? match[1] : null
}
const parseDefault = (value) => {
  if (value === undefined) return undefined
  const text = String(value).trim()
  if (text === 'true' || text === 'false') return text === 'true'
  if (/^-?\d+(\.\d+)?$/.test(text)) return Number(text)
  return literal(text) ?? literal(text.replace(/^'(.*)'$/, '"$1"')) ?? undefined
}

/** How one prop crosses into UnifyApps: { kind, json } (kind for the adapter, json for blocks.json), or null. */
function classify(name, type) {
  const raw = (type.raw ?? type.name ?? '').trim()
  const typeName = (type.name ?? '').trim()
  const values = (type.value ?? []).map((entry) => String(entry.value).trim())
  const parts = (values.length ? values : raw.split('|').map((part) => part.trim())).filter((part) => part !== 'null' && part !== 'undefined')

  if (/=>|EventHandler|Handler</.test(raw) || /=>|EventHandler/.test(typeName)) return { kind: 'event' }
  if (/^(ReactNode|ReactElement|Element|JSX\.Element)/.test(typeName) || /ReactNode|ReactElement/.test(raw)) {
    if (/icon/i.test(name)) return { kind: 'icon', json: { type: 'enum', options: ['', ...ICON_NAMES] } }
    // Any other React content (children, title, label, description…) accepts text.
    return { kind: 'text', json: { type: 'string' } }
  }
  if (/^Icon$/.test(typeName) || /^Icon\b/.test(raw)) return { kind: 'iconComponent', json: { type: 'enum', options: ['', ...ICON_NAMES] } }
  if (/^Date\b/.test(raw) || /^Date\b/.test(typeName)) return { kind: 'date', json: { type: 'string', format: 'date' } }
  if (parts.length && parts.every((part) => part === 'true' || part === 'false' || part === 'boolean')) return { kind: 'value', json: { type: 'boolean' } }
  if (parts.length > 1 && parts.every((part) => literal(part) !== null)) return { kind: 'value', json: { type: 'enum', options: parts.map(literal) } }
  if (parts.length && parts.every((part) => ['string', 'number', 'boolean'].includes(part) || literal(part) !== null || /^-?\d/.test(part))) {
    return { kind: 'value', json: { type: parts.includes('number') && !parts.includes('string') ? 'number' : 'string' } }
  }
  if (/Ref|CSSProperties|HTMLElement|Component<|ComponentType|FC</.test(raw)) return null
  // Arrays and objects (options lists, items, rows…): passed as JSON. Whether their entries need
  // functions or elements only shows when the component renders, which the smoke test checks.
  return { kind: 'value', json: { type: 'json' } }
}

/** The adapter spec and the props list for one component, or { reason } when it can't be packaged. */
function specFor(component, docgen) {
  const spec = { name: component, props: {}, click: false, changes: [], events: [], stateKeys: [] }
  const props = {}
  for (const [name, prop] of Object.entries(docgen)) {
    if (SKIP_PROPS.has(name) || name.startsWith('aria-') || name.startsWith('data-')) continue
    const type = classify(name, prop.type ?? {})
    if (!type) {
      if (prop.required) return { reason: `required prop \`${name}\` is ${prop.type?.name ?? 'not JSON'}` }
      continue
    }
    if (type.kind === 'event') {
      if (name === 'onClick') spec.click = true
      else if (name === 'onChange') spec.changes.push({ prop: name, key: 'value' })
      else {
        const match = /^on([A-Z]\w*)Change$/.exec(name)
        if (match) spec.changes.push({ prop: name, key: match[1][0].toLowerCase() + match[1].slice(1) })
        // Any other on* callback (onSelect, onSwap, onClose…): called with nothing it's a click, with a
        // value a change; data.event names which one.
        else if (/^on[A-Z]/.test(name)) spec.events.push(name)
        else if (prop.required) return { reason: `required function \`${name}\` (not an event)` }
      }
      continue
    }
    spec.props[name] = type.kind
    props[name] = {
      ...type.json,
      ...(parseDefault(prop.defaultValue?.value) !== undefined ? { default: parseDefault(prop.defaultValue.value) } : {}),
      ...(prop.required ? { required: true } : {}),
      ...(prop.description ? { description: prop.description } : {}),
    }
  }
  for (const change of spec.changes) {
    for (const key of [change.key, change.key === 'value' ? 'checked' : null]) {
      if (key && key in spec.props && !spec.stateKeys.includes(key)) spec.stateKeys.push(key)
    }
  }
  props.theme = { type: 'enum', options: ['light', 'dark'], default: 'light', description: 'The token set: light or dark.' }
  return { spec, props, events: { click: spec.click, change: spec.changes.map((change) => change.prop), other: spec.events } }
}

/** Sample data that satisfies required props, for the smoke render (overlays opened, so they show). */
function sampleData(props) {
  const data = {}
  for (const name of ['open', 'isOpen']) if (props[name]?.type === 'boolean') data[name] = true
  for (const [name, prop] of Object.entries(props)) {
    if (name in data) continue
    if (prop.default !== undefined) data[name] = prop.default
    else if (!prop.required) continue
    else if (prop.type === 'enum') data[name] = prop.options.find(Boolean) ?? prop.options[0]
    else if (prop.type === 'number') data[name] = 100
    else if (prop.type === 'boolean') data[name] = false
    else if (prop.type === 'json') data[name] = []
    else data[name] = name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())
  }
  return data
}

const components = []
const skipped = []
for (const entry of Object.values(manifest.components ?? manifest)) {
  if (!entry.id?.startsWith('components-')) continue
  const component = entry.name.replace(/<.*>$/, '')
  if (only && !only.includes(component)) continue
  if (components.some((item) => item.component === component) || skipped.some((item) => item.component === component)) continue
  const source = ENTRIES.find((candidate) => candidate.names.has(component))
  if (!source) {
    skipped.push({ component, reason: 'not exported by the package' })
    continue
  }
  if (entry.error || !entry.reactDocgenTypescript?.props) {
    skipped.push({ component, reason: `no prop types in the manifest (${entry.error?.name ?? 'missing'})` })
    continue
  }
  const result = specFor(component, entry.reactDocgenTypescript.props)
  if (result.reason) {
    skipped.push({ component, reason: result.reason })
    continue
  }
  components.push({ component, type: `Navanta${component}`, entry: source.file, ...result })
}
if (!components.length) fail('No component can be packaged.')

// ── 3. One CLI project per component ────────────────────────────────────────────────────────────────
rmSync(WORK, { recursive: true, force: true })
mkdirSync(BUILD, { recursive: true })
mkdirSync(OUT, { recursive: true })

// The package's compiled styles, plus Tailwind's reset scoped to each component's box: UnifyApps pages
// don't have it, the components are styled on top of it, and a global reset would restyle UnifyApps.
const tailwindCli = join(dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs')
writeFileSync(join(WORK, 'reset.css'), '@layer theme, base;\n@import "tailwindcss/theme.css" layer(theme);\n@import "tailwindcss/preflight.css" layer(base);\n')
const resetBuild = spawnSync(process.execPath, [tailwindCli, '-i', join(WORK, 'reset.css'), '-o', join(WORK, 'reset.out.css')], { cwd: REPO })
if (resetBuild.status !== 0) fail(`Compiling Tailwind's reset failed:\n${resetBuild.stderr}`)
const resetOut = readFileSync(join(WORK, 'reset.out.css'), 'utf8')
const baseStart = resetOut.indexOf('@layer base {')
if (baseStart === -1) fail("Couldn't find the reset in Tailwind's output.")
let depth = 0
let baseEnd = baseStart
for (let i = resetOut.indexOf('{', baseStart); i < resetOut.length; i++) {
  if (resetOut[i] === '{') depth++
  if (resetOut[i] === '}' && --depth === 0) {
    baseEnd = i
    break
  }
}
const resetRules = resetOut.slice(resetOut.indexOf('{', baseStart) + 1, baseEnd).replace(/html,\s*:host/g, ':scope')
const STYLES = `/* Tailwind's reset, scoped to the component (generated by scripts/unifyapps/build.mjs). */\n@layer base {\n@scope (.navanta-ua-block) {\n${resetRules}\n}\n}\n${readFileSync(join(PACKAGE, 'dist/styles.css'), 'utf8')}`

const cliBin = join(dirname(require.resolve('@unifyapps/custom-component-cli/package.json')), 'cli.js')
const RUNTIME = join(HERE, 'runtime.jsx')
const kebab = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()
const words = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1 $2')

for (const item of components) {
  const project = join(BUILD, item.type)
  mkdirSync(join(project, 'src'), { recursive: true })
  writeFileSync(
    join(project, 'manifest.json'),
    `${JSON.stringify({ name: `Navanta ${words(item.component)}`, type: item.type, entry: './src/index.jsx', keywords: `${item.type} Navanta ${words(item.component)} design system`, style: './src/style.css' }, null, 2)}\n`,
  )
  writeFileSync(join(project, 'package.json'), `${JSON.stringify({ name: kebab(item.type), private: true, type: 'module' }, null, 2)}\n`)
  writeFileSync(
    join(project, 'src/index.jsx'),
    `// Generated by scripts/unifyapps/build.mjs from ${item.component}'s props. Do not edit.\nimport { ${item.component} } from ${JSON.stringify(item.entry)};\nimport { createAdapter } from ${JSON.stringify(RUNTIME)};\nimport './style.css';\n\nexport default createAdapter(${item.component}, ${JSON.stringify(item.spec, null, 2)});\n`,
  )
  writeFileSync(join(project, 'src/style.css'), STYLES)
  item.zip = `${kebab(item.type)}.zip`
}

console.log(`Building ${components.length} UnifyApps components…`)
const queue = [...components]
await Promise.all(
  Array.from({ length: Math.max(1, Math.min(4, availableParallelism() - 1)) }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) {
      const { code, log } = await run(process.execPath, [cliBin, 'build'], join(BUILD, item.type))
      if (code !== 0 || !existsSync(join(BUILD, item.type, item.zip))) item.buildError = log.split('\n').filter((line) => /error/i.test(line)).slice(0, 3).join(' ') || `exit ${code}`
      process.stdout.write(item.buildError ? '✗' : '·')
    }
  }),
)
console.log()

// ── 4. Render check: mounted the way UnifyApps mounts it, in jsdom (smoke.mjs) ────────────────────
if (smoke) {
  const SMOKE = join(HERE, 'smoke.mjs')
  const pending = components.filter((candidate) => !candidate.buildError)
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(6, availableParallelism())) }, async () => {
      for (let item = pending.shift(); item; item = pending.shift()) {
        const out = JSON.parse(readFileSync(join(BUILD, item.type, 'dist/out.json'), 'utf8'))
        const { code, log } = await run(process.execPath, [SMOKE, join(BUILD, item.type, 'dist', out.main), JSON.stringify(sampleData(item.props))], REPO)
        let result = null
        try {
          result = JSON.parse(log.slice(log.lastIndexOf('{"errors"')))
        } catch {
          // no result line: it crashed or hung
        }
        if (!result) item.smokeError = `did not render (exit ${code})`
        else if (result.errors.length) item.smokeError = result.errors[0]
        else if (result.elements === 0) item.smokeError = 'rendered nothing with its defaults and required props filled'
        process.stdout.write(item.smokeError ? '✗' : '✓')
      }
    }),
  )
  console.log()
}

// ── 5. Output ────────────────────────────────────────────────────────────────────────────────────────
function hashDir(dir) {
  const hash = createHash('sha256')
  const walk = (current) => {
    for (const name of readdirSync(current).sort()) {
      const path = join(current, name)
      if (statSync(path).isDirectory()) walk(path)
      else hash.update(relative(dir, path)).update('\0').update(readFileSync(path)).update('\0')
    }
  }
  walk(dir)
  return hash.digest('hex')
}

const shipped = []
for (const item of components) {
  if (item.buildError || item.smokeError) {
    skipped.push({ component: item.component, reason: item.buildError ? `build failed: ${item.buildError}` : `render check: ${item.smokeError}` })
    continue
  }
  copyFileSync(join(BUILD, item.type, item.zip), join(OUT, item.zip))
  shipped.push({ type: item.type, name: `Navanta ${words(item.component)}`, component: item.component, zip: item.zip, hash: hashDir(join(BUILD, item.type, 'dist')), events: item.events, props: item.props })
}
const designSystemVersion = JSON.parse(readFileSync(join(PACKAGE, 'package.json'), 'utf8')).version
writeFileSync(
  join(OUT, 'blocks.json'),
  `${JSON.stringify({ designSystemVersion, commit: process.env.GITHUB_SHA ?? null, builtAt: new Date().toISOString(), blocks: shipped, skipped: skipped.sort((a, b) => a.component.localeCompare(b.component)) }, null, 2)}\n`,
)
console.log(`\n✓ ${shipped.length} UnifyApps components in ${relative(REPO, OUT)}/`)
if (skipped.length) console.log(`  ${skipped.length} not packaged:\n${skipped.map((item) => `   - ${item.component}: ${item.reason}`).join('\n')}`)
