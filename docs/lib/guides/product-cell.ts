import type { ComponentDocs } from '../component-guides'

// ProductCell is new (Dec 2026), from the supply-chain demo's ProductCell (14 uses). 32px thumbnail (8px corners),
// 10px gap, TwoLineCell: the code at 14/500 tabular (link blue when it opens) over the name at 12px grey, truncated.
export const productCell: ComponentDocs = {
  guide: {
    useFor: ['The item column of a table: its picture, its code, its name.'],
    avoid: [
      { when: 'A person or a company', use: 'Avatar beside the name', slug: 'avatar', source: 'proposed' },
      { when: 'Two lines with no code or picture', use: 'Data Table’s two-line cell', slug: 'data-table', source: 'code' },
    ],
    options: [
      { title: 'Link', rows: [
        { value: 'href', when: 'The item has its own page.', source: 'code' },
        { value: 'onOpen', when: 'The item opens in a panel or window.', source: 'code' },
        { value: 'href + onOpen', when: 'Opens in place; cmd-click opens the page.', source: 'code' },
        { value: 'neither', when: 'The code is plain text.', source: 'code' },
      ] },
      { title: 'Thumbnail', rows: [
        { value: 'imageSrc', when: 'A photo of the item.', source: 'code' },
        { value: 'thumbnail', when: 'Your own mark: a drawn swatch, an icon tile.', source: 'code' },
      ] },
    ],
    rules: [
      { text: 'The code leads, as the link; the name sits under it.', source: 'team' },
      { text: 'Every row has a thumbnail, or none does.', source: 'proposed' },
      { text: 'Long codes and names cut with “…”; hover shows the whole name.', source: 'code' },
      { text: 'A click on the code doesn’t open the row.', source: 'code' },
    ],
    doDont: [{ do: 'Code as the link, name under it.', dont: 'Name as the link, no code.' }],
    replaces: [
      { portal: 'Supply chain demo', built: 'ProductCell', fix: '`ProductCell`. The drawn swatch stays local and goes in `thumbnail`.', source: 'code' },
      { portal: 'Supply chain demo', built: 'SkuLink', fix: '`ProductCell` without a thumbnail.', source: 'proposed' },
    ],
    related: ['data-table', 'text-link-button', 'avatar'],
  },
  a11y: {
    builtIn: [
      'The code is a real link, or a button when it opens in place.',
      'The picture is hidden from screen readers. The code and name say what it is.',
      'A photo that fails to load turns into a package icon.',
      'Loading is read as “Loading item”.',
    ],
    yourJob: ['Opens a panel? Move focus into it.', 'Use a code people know, so the link makes sense on its own.'],
    specs: [
      { item: 'Thumbnail', spec: '32px, 8px corners' },
      { item: 'Code', spec: '14px, 500, link blue' },
      { item: 'Name', spec: '12px grey' },
      { item: 'Focus', spec: 'The code underlines' },
    ],
    keyboard: [{ key: 'Tab', does: 'Moves to the code.' }, { key: 'Enter', does: 'Opens the item.' }],
    screenReader: [
      { when: 'Code with a page', reads: '“SKU-48213, link”', ok: true },
      { when: 'Code that opens in place', reads: '“SKU-48213, button”', ok: true },
      { when: 'Name', reads: '“Oak side table, natural”', ok: true },
    ],
    doDont: [{ do: 'The code underlines on focus.', dont: 'Focus you can’t see.' }],
    check: ['Tab to the code: it underlines. Enter opens the item.', 'With a page and a panel: cmd-click opens the page in a new tab.'],
    forClaude: [
      '`<ProductCell code="SKU-48213" name="Oak side table" imageSrc={url} href={itemUrl} onOpen={openItem} />`. Own mark: `thumbnail={<Swatch />}`.',
      'Use it in a DataTable column `cell`. The code calls `stopPropagation`, so row clicks stay separate. No `next/link`: pass `href`, and `onOpen` for client routing.',
      '`isLoading` shows placeholders with `aria-busy`.',
      'A photo that failed before hydration is caught on mount by `complete && naturalWidth === 0`; an SVG photo needs `width` and `height` set, or it reads as failed.',
    ],
  },
  anatomy: {
    diagrams: [{ title: 'Product Cell', parts: [
      { name: 'Thumbnail', note: 'A photo, your mark, or a package icon.' },
      { name: 'Code', note: '14px, 500. Link blue when it opens something.' },
      { name: 'Name', note: '12px grey, cut with “…”.' },
    ] }],
    specs: [{ title: 'Details', columns: ['Part', 'Value'], rows: [['Thumbnail', '32 × 32px, 8px corners'], ['Gap', '10px'], ['Code', '14px, 500, tabular figures, 22px line'], ['Name', '12px, grey, 18px line']] }],
  },
}
