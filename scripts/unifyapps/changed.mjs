#!/usr/bin/env node
// Compares two .unifyapps/out/blocks.json files and prints a Markdown summary of which UnifyApps components are
// new, changed, unchanged or removed (for the CI job summary).
//
//   node scripts/changed.mjs <previous blocks.json | -> <current blocks.json> [--list <file>]
//
// A missing previous file means everything is new. --list writes the zips to upload, one per line.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const [previousPath, currentPath] = process.argv.slice(2)
const listAt = process.argv.indexOf('--list')
const listPath = listAt === -1 ? undefined : process.argv[listAt + 1]

if (!currentPath) {
  console.error('usage: changed.mjs <previous blocks.json | -> <current blocks.json> [--list <file>]')
  process.exit(1)
}

const read = (path) => (path && path !== '-' && existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : { blocks: [] })
const previous = new Map(read(previousPath).blocks.map((block) => [block.type, block]))
const current = read(currentPath)

const rows = current.blocks.map((block) => {
  const before = previous.get(block.type)
  const status = !before ? 'new' : before.hash !== block.hash ? 'changed' : 'unchanged'
  return { ...block, status }
})
const removed = [...previous.keys()].filter((type) => !current.blocks.some((block) => block.type === type))
const toUpload = rows.filter((row) => row.status !== 'unchanged')

const lines = [
  `### UnifyApps components (design system ${current.designSystemVersion})`,
  '',
  toUpload.length
    ? `${toUpload.length} to upload in UnifyApps → Custom Components (Move to Production), from the \`unifyapps-blocks\` artifact:`
    : 'Nothing changed since the last build on main.',
  '',
  '| Component | Zip | Status | Props (variants) |',
  '|---|---|---|---|',
  ...rows.map((row) => {
    const props = Object.entries(row.props)
      .map(([name, spec]) => (spec.type === 'enum' ? `${name}: ${spec.options.join(' / ')}` : name))
      .join('; ')
    return `| ${row.name} | \`${row.zip}\` | ${row.status} | ${props} |`
  }),
  ...removed.map((type) => `| ${type} | | removed (delete it in UnifyApps if no app uses it) | |`),
  '',
  ...(current.skipped?.length
    ? [
        `**Not packaged (${current.skipped.length}).** These need a JSON-friendly API in the component itself:`,
        '',
        ...current.skipped.map((item) => `- ${item.component}: ${item.reason}`),
        '',
      ]
    : []),
]
console.log(lines.join('\n'))

if (listPath) writeFileSync(listPath, toUpload.map((row) => row.zip).join('\n') + (toUpload.length ? '\n' : ''))
