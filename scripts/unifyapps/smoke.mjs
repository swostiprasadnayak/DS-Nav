#!/usr/bin/env node
// Renders one built UnifyApps component the way UnifyApps mounts it, in jsdom (a browser simulated in Node:
// no Chrome, no system libraries), and prints { errors, elements } as JSON. build.mjs runs it once per
// component, each in its own process so no component's globals leak into the next.
//
//   node scripts/unifyapps/smoke.mjs <component bundle .es.js> '<data JSON>'
import { pathToFileURL } from 'node:url'
import { JSDOM } from 'jsdom'

const [bundle, dataJson = '{}'] = process.argv.slice(2)
const errors = []
const record = (error) => errors.push(String(error?.message ?? error).split('\n')[0].slice(0, 200))

const dom = new JSDOM('<!doctype html><html><head></head><body><div id="ua-custom-block"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
})
const { window } = dom

// What browsers have and jsdom doesn't, used by components for layout. Inert stubs: the check is about
// crashing and rendering, not measuring.
class InertObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
window.ResizeObserver ??= InertObserver
window.IntersectionObserver ??= InertObserver
window.matchMedia ??= (query) => ({ matches: false, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false })
window.HTMLElement.prototype.scrollIntoView ??= () => {}
window.scrollTo = () => {}

// The bundle runs as a Node module, so the browser's globals have to be Node's globals too.
for (const key of Object.getOwnPropertyNames(window)) {
  if (!(key in globalThis)) {
    try {
      globalThis[key] = window[key]
    } catch {
      // read-only on globalThis
    }
  }
}
// Node has its own navigator (a getter); define over it.
for (const [key, value] of Object.entries({ window, document: window.document, navigator: window.navigator, self: window })) {
  Object.defineProperty(globalThis, key, { value, configurable: true, writable: true })
}

window.addEventListener('error', (event) => record(event.error ?? event.message))
process.on('uncaughtException', record)
process.on('unhandledRejection', record)
console.error = (...args) => record(args.map(String).join(' '))
console.warn = () => {}

try {
  await import(pathToFileURL(bundle).href)
  window.renderComponent({ data: JSON.parse(dataJson), updateData() {}, emitOnClick() {}, emitOnChange() {} })
} catch (error) {
  record(error)
}
await new Promise((resolve) => setTimeout(resolve, 500))

const root = window.document.getElementById('ua-custom-block')
// Elements inside the component, plus anything it portalled into <body> (dialogs, popovers).
const elements = root.querySelectorAll('.navanta-ua-block *').length + Math.max(0, window.document.body.children.length - 1)
process.stdout.write(JSON.stringify({ errors, elements }))
process.exit(0)
