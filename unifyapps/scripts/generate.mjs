#!/usr/bin/env node
// Builds one UnifyApps custom component (a zip for "Move to Production") per block in the Storybook.
//
//   node scripts/generate.mjs [--index <storybook index.json>] [--only Button,Select]
//
// 1. Reads the built Storybook's index.json and keeps the stories tagged `unifyapps`. Their files
//    are the blocks: unifyapps/blocks/<Name>.stories.tsx → block <Name>.tsx, spec <Name>.props.json.
// 2. Compiles styles/blocks.css once with Tailwind (the design-system styles every block needs).
// 3. For each block, writes a @unifyapps/custom-component-cli project to .build/Navanta<Name>/:
//    manifest.json, src/index.jsx (the adapter from UnifyApps' { data, updateData, emitOnClick,
//    emitOnChange } to the block's props), src/blocks/ (a copy of blocks/, built against the
//    package's dist rather than its source) and src/style.css, then runs the CLI's `build`.
// 4. Copies each zip to out/ and writes out/blocks.json: per block its type, zip, a hash of what was
//    built (to tell what changed since the last run) and its props spec (what an app builder can set,
//    including the variants).
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(HERE, '..') // unifyapps/
const REPO = resolve(ROOT, '..')
const BUILD = join(ROOT, '.build')
const OUT = join(ROOT, 'out')

const args = process.argv.slice(2)
const option = (name) => {
  const at = args.indexOf(`--${name}`)
  return at === -1 ? undefined : args[at + 1]
}
const indexPath = resolve(option('index') ?? join(REPO, 'storybook/storybook-static/index.json'))
const only = option('only')?.split(',').map((name) => name.trim())

function fail(message) {
  console.error(`\n✗ ${message}\n`)
  process.exit(1)
}

function run(command, commandArgs, cwd) {
  const result = spawnSync(command, commandArgs, { cwd, stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production' } })
  if (result.status !== 0) fail(`${command} ${commandArgs.join(' ')} failed in ${relative(REPO, cwd) || '.'}`)
}

// ── 1. The blocks, from the Storybook index ─────────────────────────────────────────────────────
if (!existsSync(indexPath)) fail(`No Storybook index at ${relative(REPO, indexPath)}. Run npm run storybook:build first.`)
const index = JSON.parse(readFileSync(indexPath, 'utf8'))
// importPath in index.json is relative to the directory Storybook ran in (storybook/).
const storybookDir = resolve(dirname(indexPath), '..')

const blocks = new Map()
for (const entry of Object.values(index.entries ?? {})) {
  if (entry.type !== 'story' || !entry.tags?.includes('unifyapps')) continue
  const storyFile = resolve(storybookDir, entry.importPath)
  if (blocks.has(storyFile)) continue
  const name = basename(storyFile).replace(/\.stories\.tsx?$/, '')
  if (only && !only.includes(name)) continue
  const blockFile = join(dirname(storyFile), `${name}.tsx`)
  const specFile = join(dirname(storyFile), `${name}.props.json`)
  if (!existsSync(blockFile)) fail(`Story ${entry.importPath} has no block file ${name}.tsx beside it.`)
  if (!existsSync(specFile)) fail(`Block ${name} has no ${name}.props.json beside it.`)
  blocks.set(storyFile, { name, type: `Navanta${name}`, title: entry.title, blockFile, specFile })
}
if (blocks.size === 0) fail('No stories tagged unifyapps in the Storybook index.')

// ── 2. The shared stylesheet ─────────────────────────────────────────────────────────────────────
rmSync(BUILD, { recursive: true, force: true })
rmSync(OUT, { recursive: true, force: true })
mkdirSync(BUILD, { recursive: true })
mkdirSync(OUT, { recursive: true })

const require = createRequire(import.meta.url)
const tailwindBin = join(dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs')
const cssFile = join(BUILD, 'blocks.css')
run(process.execPath, [tailwindBin, '-i', join(ROOT, 'styles/blocks.css'), '-o', cssFile, '--minify'], ROOT)

const cliBin = join(dirname(require.resolve('@unifyapps/custom-component-cli/package.json')), 'cli.js')

// The blocks build against the package's compiled output, so build it if it isn't there.
const BLOCKS = join(ROOT, 'blocks')
const DIST_ENTRY = join(REPO, 'packages/design-system/dist/index.mjs')
if (!existsSync(DIST_ENTRY)) run('npm', ['run', 'build', '-w', 'packages/design-system'], REPO)

// ── 3. One CLI project per block ─────────────────────────────────────────────────────────────────
const kebab = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()
const words = (text) => text.replace(/([a-z0-9])([A-Z])/g, '$1 $2')

function adapterSource(block, importPath) {
  return `// Generated by unifyapps/scripts/generate.mjs from ${relative(REPO, block.blockFile)}. Do not edit.
import React from 'react';
import Block from ${JSON.stringify(importPath)};
import './style.css';

// UnifyApps passes every custom component the same four props. The block's props are the component's
// data; a click emits onClick; a change writes the new value into data, then emits onChange.
export default function ${block.type}({ data, updateData, emitOnClick, emitOnChange }) {
  const props = data && typeof data === 'object' ? data : {};
  return React.createElement(
    'div',
    { className: 'navanta-ua-block' },
    React.createElement(Block, {
      ...props,
      onClick: () => emitOnClick?.(),
      onChange: (value) => {
        updateData?.({ ...props, value });
        emitOnChange?.();
      },
    }),
  );
}
`
}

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

const built = []
for (const block of [...blocks.values()].sort((a, b) => a.name.localeCompare(b.name))) {
  console.log(`\n── ${block.type} (${relative(REPO, block.blockFile)})`)
  const project = join(BUILD, block.type)
  mkdirSync(join(project, 'src'), { recursive: true })

  const manifest = {
    name: `Navanta ${words(block.name)}`,
    type: block.type,
    entry: './src/index.jsx',
    keywords: `${block.type} Navanta ${words(block.name)} design system`,
    style: './src/style.css',
  }
  writeFileSync(join(project, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  writeFileSync(join(project, 'package.json'), `${JSON.stringify({ name: kebab(block.type), private: true, type: 'module' }, null, 2)}\n`)

  // The blocks folder is copied into the project (stories left out), with ds.ts swapped for one that
  // re-exports the package's compiled dist.
  const blocksCopy = join(project, 'src/blocks')
  cpSync(BLOCKS, blocksCopy, { recursive: true, filter: (path) => !/\.stories\.tsx?$/.test(path) })
  writeFileSync(join(blocksCopy, 'ds.ts'), `export * from ${JSON.stringify(DIST_ENTRY)}\n`)
  writeFileSync(join(project, 'src/index.jsx'), adapterSource(block, `./blocks/${basename(block.blockFile)}`))
  copyFileSync(cssFile, join(project, 'src/style.css'))

  run(process.execPath, [cliBin, 'build'], project)

  const zipName = `${kebab(block.type)}.zip`
  const zipPath = join(project, zipName)
  if (!existsSync(zipPath)) fail(`The CLI did not produce ${zipName} for ${block.type}.`)
  copyFileSync(zipPath, join(OUT, zipName))

  built.push({
    type: block.type,
    name: manifest.name,
    story: block.title,
    zip: zipName,
    hash: hashDir(join(project, 'dist')),
    props: JSON.parse(readFileSync(block.specFile, 'utf8')),
  })
}

// ── 4. The manifest of what was built ────────────────────────────────────────────────────────────
const designSystemVersion = JSON.parse(readFileSync(join(REPO, 'packages/design-system/package.json'), 'utf8')).version
const summary = {
  designSystemVersion,
  commit: process.env.GITHUB_SHA ?? null,
  builtAt: new Date().toISOString(),
  blocks: built,
}
writeFileSync(join(OUT, 'blocks.json'), `${JSON.stringify(summary, null, 2)}\n`)
console.log(`\n✓ ${built.length} UnifyApps components in ${relative(REPO, OUT)}/: ${built.map((block) => block.zip).join(', ')}\n`)
