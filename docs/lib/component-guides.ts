// Guidelines for each component, as fixed sections, so every Guidelines tab reads the same way and
// the AI files (/llms/...) carry the same rules. The docs tab renders this (component-guide.tsx);
// llms.ts turns it into markdown. Do/Don't pairs are live demos, keyed by slug in guide-demos.tsx.
//
// Every rule says where it comes from, so a guess is never shown as fact:
//   code      the component enforces it
//   team      a team decision (named in portal code or by the team)
//   proposed  a suggestion nobody has confirmed yet; add `decide: true` to show "Needs a decision"

export type GuideSource = 'code' | 'team' | 'proposed'

/** A line with its source. */
export type GuideLine = { text: string; source: GuideSource; decide?: boolean }

/** A case the component is the wrong pick for, and what to use instead. */
export type GuideAvoid = { when: string; use: string; slug?: string; source: GuideSource; decide?: boolean }

/** A small "which one when" table, e.g. sizes or variants. */
export type GuideOptions = {
  title: string
  /** Where the "use for" column comes from (the values themselves are code). Omit when rows carry their own. */
  source?: GuideSource
  decide?: boolean
  rows: { value: string; size?: string; when: string; source?: GuideSource; decide?: boolean }[]
}

/** A hand-built copy found in a portal, and what replaces it. */
export type GuideReplace = { portal: string; built: string; fix: string; source: GuideSource; decide?: boolean }

export type ComponentGuide = {
  /** What it's for, one short line each. */
  useFor: string[]
  /** Don't use it for… use this instead. */
  avoid: GuideAvoid[]
  /** Which size / variant / finish, and when. */
  options?: GuideOptions[]
  /** Must and must-not, wording included. */
  rules: GuideLine[]
  /** Do / Don't captions; the live demos sit in guide-demos.tsx, in the same order. */
  doDont?: { do: string; dont: string }[]
  /** Known debt: broken but staying for now. Not to be fixed in passing. */
  debt?: string[]
  /** Hand-built copies in the portals. */
  replaces?: GuideReplace[]
  /** Slugs of components it's often mixed up with. */
  related?: string[]
}

/** The DS-vs-portals tracker: screenshots of each component across the portals. */
export const TRACKER_URL = 'https://claude.ai/artifact/Rph6sYM9hpu1gRq8DUfkaA'

export const COMPONENT_GUIDES: Record<string, ComponentGuide> = {
  avatar: {
    useFor: [
      'Show who a person is: owner, assignee, commenter.',
      'Show a company or store: supplier, account, DC.',
    ],
    avoid: [
      { when: 'A role or persona icon', use: 'Tone Icon', slug: 'tone-icon', source: 'proposed', decide: true },
      { when: 'The status of a record (Late, Open)', use: 'Pill', slug: 'pill', source: 'proposed' },
      { when: 'Something to click on its own', use: 'Button', slug: 'button', source: 'code' },
      { when: 'The signed-in user in the left rail', use: 'Side Navigation', slug: 'side-nav', source: 'code' },
    ],
    options: [
      {
        title: 'Size',
        source: 'proposed',
        decide: true,
        rows: [
          { value: 'xs', size: '24px', when: 'Dense rows, stacked groups' },
          { value: 'sm', size: '32px', when: 'Table cells, lists' },
          { value: 'md', size: '40px', when: 'Default. Cards, comments' },
          { value: 'lg', size: '48px', when: 'Panel headers' },
          { value: 'xl', size: '64px', when: 'Profile pages' },
        ],
      },
      {
        title: 'Shape and finish',
        rows: [
          { value: 'shape="circle"', when: 'Default. People', source: 'code' },
          { value: 'shape="square"', when: 'Companies and vendors', source: 'proposed', decide: true },
          { value: 'appearance="plate"', when: 'Store and company lists with the 3D look', source: 'team' },
          { value: 'tone', when: 'Give each company its own colour', source: 'team' },
          { value: 'tone={avatarToneFromName(name)}', when: 'The colour picked from the name, from the DS set', source: 'code' },
        ],
      },
    ],
    rules: [
      { text: 'Pass `initials`. If the photo fails it shows them, then a person icon.', source: 'code' },
      { text: 'Initials: 2 letters, from the name. “The Home Depot” → HD.', source: 'team' },
      { text: 'Pass initials as typed; the component uppercases them.', source: 'code' },
      { text: 'Put the name next to it. An avatar alone doesn’t say who.', source: 'team' },
      { text: 'Same company, same `tone`, on every page.', source: 'team' },
      { text: 'Get it from `avatarToneFromName(name)`: one name, one colour, everywhere.', source: 'code' },
      { text: '`tone`: light fill, dark initials (50 and 800 shades), so they read.', source: 'team' },
      { text: '`status` is for a person’s presence only: online, away, busy.', source: 'code' },
      { text: 'One size per list or table.', source: 'proposed' },
      { text: 'More than 3 people? `Avatar.Group` with `max={3}`. It shows +N.', source: 'proposed' },
    ],
    doDont: [
      { do: 'Name next to the avatar.', dont: 'Avatar on its own.' },
      { do: 'One size in a list.', dont: 'Mixed sizes in a list.' },
      { do: 'Light fill, dark initials.', dont: 'Dark fill, initials hard to read.' },
    ],
    debt: [
      '`alt` defaults to “Avatar”, which tells a screen reader nothing.',
      'With initials or the icon, `alt` is ignored, so the person has no name.',
      'The status dot is never read out.',
      '`Avatar.Group`’s “+3” has no label.',
      '`Avatar.Group`’s hover lift ignores reduced motion.',
    ],
    replaces: [
      { portal: 'Supply chain demo', built: 'PartyAvatar', fix: 'Recolours Avatar with a CSS hack. Use `tone={avatarToneFromName(name)}`.', source: 'code' },
      { portal: 'Supply chain demo', built: 'StoreAvatar', fix: 'Own 3D styles. Use `appearance="plate"` + `tone`.', source: 'code' },
      { portal: 'Shaw dealer health', built: 'VendorMark', fix: 'Hand-built square. Use `shape="square"`.', source: 'proposed', decide: true },
      { portal: 'Shaw dealer health', built: 'SeatAvatar', fix: 'An icon in a circle. Use Tone Icon.', source: 'proposed', decide: true },
      { portal: 'Baladna AP', built: 'Avatar (profile menu)', fix: 'An icon in a circle. Use Tone Icon.', source: 'proposed', decide: true },
    ],
    related: ['tone-icon', 'pill', 'side-nav'],
  },
}

const tag = (l: { source?: GuideSource; decide?: boolean }) =>
  (l.source ? ` (${l.source})` : '') + (l.decide ? ' **Needs a decision.**' : '')

/** The guide as markdown, for the AI files. */
export function guideMarkdown(guide: ComponentGuide, h: (level: number) => string, nameOf: (slug: string) => string): string {
  const out: string[] = [
    `${h(1)} Guidelines`,
    '',
    'Each rule ends with its source: (code) the component enforces it, (team) a team decision, (proposed) not confirmed yet. Follow (code) and (team); treat (proposed) as a default you may question.',
    '',
  ]
  const list = (title: string, items: string[]) => {
    if (!items.length) return
    out.push(`${h(2)} ${title}`, '', ...items.map((item) => `- ${item}`), '')
  }
  list('Use it for', guide.useFor)
  list('Don’t use it for', guide.avoid.map((a) => `${a.when}: use ${a.use}${a.slug ? ` (\`${a.slug}\`)` : ''} instead.${tag(a)}`))
  for (const o of guide.options ?? []) {
    const sized = o.rows.some((r) => r.size)
    out.push(`${h(2)} ${o.title}${tag(o)}`, '', sized ? '| Value | Size | When |' : '| Value | When |', sized ? '|---|---|---|' : '|---|---|')
    for (const r of o.rows) out.push(sized ? `| \`${r.value}\` | ${r.size} | ${r.when}${tag(r)} |` : `| \`${r.value}\` | ${r.when}${tag(r)} |`)
    out.push('')
  }
  list('Rules', guide.rules.map((r) => r.text + tag(r)))
  list('Do / Don’t', (guide.doDont ?? []).map((d) => `Do: ${d.do} Don’t: ${d.dont}`))
  if (guide.debt?.length) list('Known debt (don’t fix in passing)', guide.debt)
  list('Hand-built copies to replace', (guide.replaces ?? []).map((r) => `${r.portal}, \`${r.built}\`: ${r.fix}${tag(r)}`))
  if (guide.related?.length) out.push(`Related: ${guide.related.map((slug) => `${nameOf(slug)} (\`${slug}\`)`).join(', ')}.`, '')
  return out.join('\n')
}

// ── Accessibility ──────────────────────────────────────────────────────────────────────────────
// Plain words on the page, no code. Exact props for agents live in `forClaude`, which only the AI
// files show. Do / Don't pairs are live visuals, keyed by slug in guide-demos.tsx (A11Y_DEMOS).

/** Each component's Accessibility tab, as fixed sections. */
export type ComponentA11y = {
  /** What the component already does for you. */
  builtIn: string[]
  /** What the designer and developer must still do. Most mistakes happen here. */
  yourJob: string[]
  /** Design specs: contrast, target size, focus, motion. */
  specs: { item: string; spec: string }[]
  /** Key → what happens. */
  keyboard: { key: string; does: string }[]
  /** Case → what a screen reader says, and whether that's right. */
  screenReader: { when: string; reads: string; ok: boolean }[]
  /** Do / Don't captions; the live visuals sit in guide-demos.tsx, in the same order. */
  doDont?: { do: string; dont: string }[]
  /** Gaps in the component itself. */
  gaps?: string[]
  /** Checks to run before shipping. */
  check: string[]
  /** Exact props and attributes, for the AI files only. */
  forClaude?: string[]
}

export const COMPONENT_A11Y: Record<string, ComponentA11y> = {
  avatar: {
    builtIn: [
      'Not focusable. Tab skips it, as it should for a picture.',
      'A photo is read out with the name you give it.',
      'The status dot has a white ring, so it shows on any photo.',
    ],
    yourJob: [
      'Name shown next to it? Hide the avatar from screen readers, so the name isn’t read twice.',
      'No name next to it? Give the avatar the person’s name.',
      'Showing a status? Say it in words too: “Online”, not just a green dot.',
      'Clickable? Put it inside a button or link, with a clear name.',
      'Custom colours? Check the initials against the fill.',
    ],
    specs: [
      { item: 'Initials contrast', spec: '4.5 : 1 or more' },
      { item: 'Status', spec: 'Dot + word. Never colour alone' },
      { item: 'Status dot ring', spec: '2px, page background colour' },
      { item: 'Tap target (clickable)', spec: '24 × 24px or more' },
      { item: 'Focus ring (clickable)', spec: '2px ring, 2px gap. Needs 3 : 1' },
      { item: 'Smallest initials', spec: '10px (xs). Don’t go smaller' },
      { item: 'Motion', spec: 'None needed. Group hover lift: 2px' },
    ],
    keyboard: [
      { key: 'Tab', does: 'Skips a plain avatar.' },
      { key: 'Tab', does: 'Clickable: moves focus to it, with a focus ring.' },
      { key: 'Enter', does: 'Clickable: opens what it links to.' },
    ],
    screenReader: [
      { when: 'Photo, no name given', reads: '“Avatar, image”', ok: false },
      { when: 'Photo, name given', reads: '“Maria Lopez, image”', ok: true },
      { when: 'Initials only', reads: 'The letters, e.g. “ML”', ok: false },
      { when: 'Person icon (no photo, no initials)', reads: 'Nothing', ok: false },
      { when: 'Status dot', reads: 'Nothing', ok: false },
      { when: 'Named as an image', reads: '“Maria Lopez, image”', ok: true },
      { when: 'Hidden, name shown beside it', reads: 'Just the name', ok: true },
    ],
    doDont: [
      { do: 'Status as dot + word.', dont: 'Status as a coloured dot only.' },
      { do: 'Initials at 4.5 : 1 or more.', dont: 'Initials that fade into the fill.' },
      { do: 'Clickable: visible focus ring.', dont: 'Clickable with no focus ring.' },
      { do: 'Name always on screen.', dont: 'Name only on hover.' },
    ],
    gaps: [
      'The default name is “Avatar”, which tells a screen reader nothing.',
      'With initials or the icon, the name you give is ignored.',
      'The status dot is never read out.',
      'In a group, “+3” isn’t read as “3 more people”.',
      'The group’s hover lift ignores the reduced-motion setting.',
    ],
    check: [
      'Screen reader on (Cmd + F5 on Mac), move over it: you hear the name once.',
      'Press Tab: a plain avatar is skipped; a clickable one shows a ring.',
      'View the screen in greyscale: the status still reads from the word.',
    ],
    forClaude: [
      'Name shown beside it: `aria-hidden="true"` on the Avatar.',
      'Alone: `role="img"` + `aria-label="<name>"` (with status: `"<name>, online"`). `alt` alone is not enough: it is ignored when initials or the icon show.',
      'Clickable: wrap in `<button>` or `<a>` with an accessible name; never `onClick` on the Avatar.',
      'Custom `tone`: initials need 4.5:1 on `tone.background`.',
      '`tone={avatarToneFromName(name)}` picks from 8 token pairs (`--avatar-tone-<hue>-bg/-fg`, light and dark), all checked at 4.5:1 by `npm run tokens:contrast`. Pass the company part of the name so every site shares a colour. The package is client-only, so call it in a client component.',
    ],
  },
}

/** The accessibility notes as markdown, for the AI files. */
export function a11yMarkdown(a: ComponentA11y, h: (level: number) => string): string {
  const out: string[] = [`${h(1)} Accessibility`, '']
  const list = (title: string, items: string[]) => {
    if (items.length) out.push(`${h(2)} ${title}`, '', ...items.map((item) => `- ${item}`), '')
  }
  list('Built in', a.builtIn)
  list('Your job', a.yourJob)
  list('How to do it (exact props)', a.forClaude ?? [])
  out.push(`${h(2)} Design specs`, '', '| Item | Spec |', '|---|---|', ...a.specs.map((x) => `| ${x.item} | ${x.spec} |`), '')
  out.push(`${h(2)} Keyboard`, '', '| Key | What happens |', '|---|---|', ...a.keyboard.map((k) => `| ${k.key} | ${k.does} |`), '')
  out.push(`${h(2)} Screen reader`, '', '| When | Reads | OK |', '|---|---|---|', ...a.screenReader.map((x) => `| ${x.when} | ${x.reads} | ${x.ok ? 'Yes' : 'No'} |`), '')
  list('Do / Don’t', (a.doDont ?? []).map((d) => `Do: ${d.do} Don’t: ${d.dont}`))
  list('Known gaps in the component', a.gaps ?? [])
  list('Check before shipping', a.check)
  return out.join('\n')
}

// ── Anatomy ────────────────────────────────────────────────────────────────────────────────────
// Numbered parts (the live diagram with markers sits in guide-demos.tsx, ANATOMY_DEMOS) and the
// measurements per size, read from the component's code.

export type ComponentAnatomy = {
  /** Diagrams in order; each lists its numbered parts. */
  diagrams: { title: string; parts: { name: string; note: string }[] }[]
  /** Measurement tables. */
  /** `code`: the first column holds prop values (shown as code). */
  specs: { title: string; columns: string[]; rows: string[][]; code?: boolean }[]
}

export const COMPONENT_ANATOMY: Record<string, ComponentAnatomy> = {
  avatar: {
    diagrams: [
      {
        title: 'Avatar',
        parts: [
          { name: 'Container', note: 'Circle, or 6px-corner square. Muted fill, or its own colour.' },
          { name: 'Content', note: 'Photo. If none: initials. If none: a person icon.' },
          { name: 'Status dot', note: 'Optional. A quarter of the avatar, with a 2px ring.' },
        ],
      },
      {
        title: 'Avatar group',
        parts: [
          { name: 'Overlap', note: 'Each avatar sits 8px over the next.' },
          { name: 'Overflow', note: 'Past the max, a “+N” circle at the same size.' },
        ],
      },
    ],
    specs: [
      {
        title: 'Sizes',
        code: true,
        columns: ['Size', 'Avatar', 'Initials', 'Status dot'],
        rows: [
          ['xs', '24px', '10px', '8px'],
          ['sm', '32px', '12px', '8px'],
          ['md', '40px', '14px', '10px'],
          ['lg', '48px', '16px', '12px'],
          ['xl', '64px', '18px', '16px'],
        ],
      },
      {
        title: 'Details',
        columns: ['Part', 'Value'],
        rows: [
          ['Initials weight', 'Medium (500). Plate finish: Semibold (600)'],
          ['Square corners', '6px'],
          ['Status dot ring', '2px, page background'],
          ['Status dot offset', '2px past the bottom-right edge'],
          ['Group overlap', '8px'],
          ['Overflow border', '2px'],
          ['Tone from a name', '8 hues: light fill, dark initials, light and dark mode'],
        ],
      },
    ],
  },
}

/** The anatomy as markdown, for the AI files. */
export function anatomyMarkdown(a: ComponentAnatomy, h: (level: number) => string): string {
  const out: string[] = [`${h(1)} Anatomy`, '']
  for (const d of a.diagrams) out.push(`${h(2)} ${d.title}`, '', ...d.parts.map((p, i) => `${i + 1}. **${p.name}**: ${p.note}`), '')
  for (const t of a.specs) {
    out.push(`${h(2)} ${t.title}`, '', `| ${t.columns.join(' | ')} |`, `|${t.columns.map(() => '---').join('|')}|`, ...t.rows.map((r) => `| ${r.join(' | ')} |`), '')
  }
  return out.join('\n')
}

// ── One file per component ─────────────────────────────────────────────────────────────────────

/** A component's three doc tabs, as one file in lib/guides/. */
export type ComponentDocs = { guide?: ComponentGuide; a11y?: ComponentA11y; anatomy?: ComponentAnatomy }

import { GUIDE_FILES } from './guides'

for (const [slug, docs] of Object.entries(GUIDE_FILES)) {
  if (docs.guide) COMPONENT_GUIDES[slug] = docs.guide
  if (docs.a11y) COMPONENT_A11Y[slug] = docs.a11y
  if (docs.anatomy) COMPONENT_ANATOMY[slug] = docs.anatomy
}
