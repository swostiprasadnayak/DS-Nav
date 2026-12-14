# Navanta Design System — Component Reference

> Auto-generated from the design-system component registry. Every component below ships from
> the published package **`@navanta-ai/design-system`**. This file lists each component, its
> import, what it's for, and its full prop surface + interactive knobs.

## Install & import

```bash
npm install @navanta-ai/design-system
```

```ts
// import components by name from the package root:
import { Button, DataTable, TableShell /* … */ } from '@navanta-ai/design-system'

// import the compiled styles ONCE at your app root (required — ships tokens + utilities):
import "@navanta-ai/design-system/styles.css"
```

The compiled `styles.css` is **self-contained**: it ships the design tokens (light **and**
dark), the theme scale, and every utility class the components use — with **no preflight**,
so importing it will not reset your app's base styles. Dark mode follows the token set (put
your app in its dark context and the DS tokens flip automatically).

## Conventions that persist across every component

- **Semantic tokens, not hardcoded color.** Components resolve to token vars
  (`--text-primary`, `--surface-base`, `--border-default`, …). Override the tokens to
  re-theme; don't override component internals.
- **Neutral UI, brand reserved for Christy (AI).** General text/icons/chrome use neutral
  + semantic tokens. Brand color/gradient is reserved for the Christy (AI) surfaces
  (`ChristySuggestions`, the `christy` Button variant, AI-star headings).
- **New props/variants are opt-in and backward-compatible** — adding a flag never changes
  existing behavior.
- **`DataTable` is the one standard table** (declarative `columns[]` + `data[]`; each
  `Column<T>` owns its header, `cell(row, ctx)`, width, `align`, and sort). The old
  compound `Table` is **deprecated** and is removed in **v0.5.0** — build new tables on
  `DataTable`.
- **Table alignment:** every column left by default (numbers included); only the last
  column right-aligns (`DataTable`: set `align: 'right'` on it). Two-line cells
  (id+subtitle, date+subtext) render gapless.
- **`TableShell` filtering uses the `facets` model** — search + dropdowns + chips +
  insight toggles as ONE `facets={[…]}` list. These behaviors are automatic when you pass
  `facets` (they do **not** apply to the deprecated `filters`/`filterChips`/`activeFilters`
  props):
  - An **applied-filters bar** ("Filtered by:" chips + Clear All) auto-renders whenever any
    facet has a value.
  - **Search stays left, filters stay right, one row**; below ~896px of band width all
    facets collapse into a single **"Filters"** popover so nothing clips.
  - Any filter value list longer than **7** auto-adds a search field.
- **`TableShell` Customize auto-reads your columns.** Pass the SAME `columns` your
  `DataTable` renders to `TableShell.columns`; the popover lists exactly those columns,
  the **first column is fixed**, and it emits `visibleKeys` — share that one state with the
  `DataTable`'s `visibleKeys`.
- **Overlays escape overflow + collide-adjust.** `Tooltip`, `Select`, `ColumnFilterMenu`,
  and the filter popovers portal out of clipped containers and flip/clamp to the viewport;
  they share one chrome (border + `--shadow-menu`).
- **KPI cards** have token-defined spacing/height (consistent footprint in a `KpiGrid`);
  the info affordance is always the standard `Info` glyph via the `info` prop.

## Components by category

**Forms** — [Button](#button) · [Input](#input) · [Textarea](#textarea) · [Checkbox](#checkbox) · [Radio](#radio) · [Switch](#switch) · [Segmented Control](#segmented-control) · [Select](#select) · [Slider](#slider) · [Date Picker](#datepicker) · [Dropzone](#dropzone) · [Number Stepper](#number-stepper)

**Data Display** — [Pill](#pill) · [Chip](#chip) · [Card](#card) · [Accordion](#accordion) · [Tabs](#tabs) · [Data Table](#data-table) · [Bar Chart](#bar-chart) · [Line Chart](#line-chart) · [Stacked Bar Chart](#stacked-bar-chart) · [Avatar](#avatar) · [Pagination](#pagination) · [KPI](#kpi) · [Table Shell](#table-shell) · [Panel Info Grid](#panel-info-grid) · [Panel Timeline](#panel-timeline) · [Status Stepper](#status-stepper) · [Selectable List](#selectable-list)

**Feedback** — [Dialog](#dialog) · [Popover](#popover) · [Toast](#toast) · [Tooltip](#tooltip) · [Skeleton](#skeleton) · [Progress](#progress) · [Empty State](#empty-state) · [Christy Suggestions](#christy-suggestions) · [Panel Alert](#panel-alert) · [Step Dots](#step-dots)

**Layout** — [Breadcrumbs](#breadcrumbs) · [Page Heading](#page-heading) · [Side Navigation](#side-nav) · [Detail Panel](#detail-panel)

**AI chat** — **V1 Right side panel (Primary, default):** [Agent Chat Panel](#agent-chat-panel) · [Agent Rail](#agent-rail) — **V2 Dock chat:** [Floating Atlas](#floating-atlas) · [Agent Ask Bar](#agent-ask-bar) · [Agent Explain Popover](#agent-explain-popover) — shared: [Agent Mascot](#agent-mascot) · [Agent Profiles](#agent-profiles) · [Agent Responses](#agent-responses)

---

## Forms

### Button

<a id="button"></a>
**Import:** `import { Button } from '@navanta-ai/design-system'`

Displays a button or a component that looks like a button. Supports multiple visual variants, sizes, and icon placements.

```tsx
import { Button } from '@navanta-ai/design-system'

export default function Example() {
  return <Button>Click me</Button>
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'destructive' \| 'link' \| 'christy'` | `'primary'` | Controls the visual style of the button. Use "christy" for the gradient Christy CTA. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | Controls the size of the button. Use "icon" for square icon-only buttons. |
| `iconLeft` | `ReactNode` | — | Icon or element rendered to the left of the label. |
| `iconRight` | `ReactNode` | — | Icon or element rendered to the right of the label. |
| `fullWidth` | `boolean` | `false` | Stretches the button to fill its container width. |
| `disabled` | `boolean` | `false` | Prevents interaction and applies muted styling. |
| `children` | `ReactNode` | — | Content rendered inside the button. |
| `className` | `string` | — | Additional CSS classes merged with the component styles. |

**Interactive knobs** (playground-configurable): `variant`, `size`, `disabled`

### Input

<a id="input"></a>
**Import:** `import { Input } from '@navanta-ai/design-system'`

A text input field with optional label, helper text, and error state support.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible label rendered above the input. |
| `placeholder` | `string` | — | Placeholder text displayed when the input is empty. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height of the input field: sm (28px), md (32px), lg (36px). |
| `error` | `string \| boolean` | — | Error state. Pass a string for an error message or true to apply error styling. |
| `helperText` | `string` | — | Supplementary text displayed below the input. |
| `disabled` | `boolean` | `false` | Prevents interaction and applies muted styling. |

**Interactive knobs** (playground-configurable): `label`, `placeholder`, `size`, `error`, `disabled`

### Textarea

<a id="textarea"></a>
**Import:** `import { Textarea } from '@navanta-ai/design-system'`

A multi-line text input field with auto-resizing capability.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible label rendered above the textarea. |
| `placeholder` | `string` | — | Placeholder text displayed when empty. |
| `error` | `string \| boolean` | — | Error state message or styling. |
| `helperText` | `string` | — | Supplementary text below the textarea. |
| `disabled` | `boolean` | `false` | Prevents interaction. |

**Interactive knobs** (playground-configurable): `label`, `placeholder`, `error`, `disabled`

### Checkbox

<a id="checkbox"></a>
**Import:** `import { Checkbox } from '@navanta-ai/design-system'`

A control that allows the user to toggle between checked and not checked.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Label rendered next to the checkbox. |
| `helperText` | `string` | — | Supplementary text below the label. |
| `error` | `string \| boolean` | — | Error state message or styling. |
| `indeterminate` | `boolean` | `false` | Mixed/partial state — e.g. a "select all" when only some rows are selected. Shows a dash and announces aria-checked="mixed". |
| `disabled` | `boolean` | `false` | Prevents interaction. |

**Interactive knobs** (playground-configurable): `label`, `indeterminate`, `error`, `disabled`

### Radio

<a id="radio"></a>
**Import:** `import { Radio } from '@navanta-ai/design-system'`

A control that allows the user to select a single option from a set.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Label rendered next to the radio (text). |
| `helperText` | `string` | — | Supplementary subtext below the label. |
| `card` | `boolean` | `false` | Render as a selectable card with text + subtext and a neutral tinted selected state. |
| `badge` | `ReactNode` | — | Optional badge rendered inline next to the label (card variant). |
| `error` | `string \| boolean` | — | Error state message or styling. |
| `disabled` | `boolean` | `false` | Prevents interaction. |

**Interactive knobs** (playground-configurable): `error`, `disabled`

### Switch

<a id="switch"></a>
**Import:** `import { Switch } from '@navanta-ai/design-system'`

A control that toggles a single setting on or off — a flat, fully-rounded track with a wide white pill knob (HMTX Portal / Apple HIG). On = info blue, off = neutral translucent gray. Use for instant on/off settings (for a form value that submits, prefer a Checkbox).

```tsx
import { Switch } from '@navanta-ai/design-system'
import * as React from 'react'

export default function Example() {
  const [on, setOn] = React.useState(true)
  return (
    <Switch
      label="Email notifications"
      helperText="Get notified when an order ships."
      checked={on}
      onCheckedChange={setOn}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Label rendered next to the switch. |
| `helperText` | `string` | — | Supplementary text below the label. |
| `error` | `string \| boolean` | — | Error state message or styling. |
| `disabled` | `boolean` | `false` | Prevents interaction. |
| `checked` | `boolean` | — | Controlled checked state of the switch. |
| `defaultChecked` | `boolean` | `false` | Initial checked state when uncontrolled. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Called when the switch is toggled. |

**Interactive knobs** (playground-configurable): `label`, `error`, `disabled`

### Segmented Control

<a id="segmented-control"></a>
**Import:** `import { SegmentedControl } from '@navanta-ai/design-system'`

A row of mutually-exclusive options in a pill track — pick one of a small set. The active segment lifts onto a white surface. Available in three sizes. Use for switching views/modes inline; for a longer list prefer Select, for form values prefer Radio.

```tsx
import { SegmentedControl } from '@navanta-ai/design-system'
import * as React from 'react'

export default function Example() {
  const [view, setView] = React.useState('list')
  return (
    <SegmentedControl
      aria-label="View"
      size="md"
      value={view}
      onValueChange={setView}
      options={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
        { value: 'calendar', label: 'Calendar' },
      ]}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SegmentedControlOption[]` | — | The selectable segments: { value, label, disabled? }. |
| `value` | `string` | — | Controlled selected value. |
| `defaultValue` | `string` | — | Initial value when uncontrolled (defaults to the first option). |
| `onValueChange` | `(value: string) => void` | — | Called when the selection changes. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Control size. |
| `radius` | `'full' \| 'lg' \| 'md' \| 'sm' \| 'none'` | `'full'` | Corner rounding of the track + segments (full = pill). |
| `fullWidth` | `boolean` | `false` | Stretch segments to equal widths across the container. |
| `disabled` | `boolean` | `false` | Disables the whole control. |
| `aria-label` | `string` | — | Accessible name for the group (recommended). |

**Interactive knobs** (playground-configurable): `size`, `radius`, `fullWidth`, `disabled`

### Select

<a id="select"></a>
**Import:** `import { Select } from '@navanta-ai/design-system'`

Displays a list of options for the user to pick from — triggered by a button.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Enable multi-select. When true, value/defaultValue/onValueChange become string[]; picking an option TOGGLES it and the menu stays open. The trigger shows the single label or "N selected". |
| `value` | `string \| string[]` | — | The controlled selected value — string in single mode, string[] when multiple. |
| `defaultValue` | `string \| string[]` | — | The default value when uncontrolled (string, or string[] when multiple). |
| `onValueChange` | `(value: string \| string[]) => void` | — | Fired when the selection changes — receives a string in single mode, the full string[] when multiple. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Trigger height — set on the Select root (inherited by SelectTrigger) or per-trigger on SelectTrigger. Matches the Input field sizes (sm=h-7, md=h-8, lg=h-9). |
| `disabled` | `boolean` | `false` | Prevents interaction. |
| `hideCheck` | `boolean` | `false` | Hide the selected-item checkmark (and its left gutter) in the dropdown list. |
| `searchable` | `boolean` | — | Show a search field at the top of the dropdown that filters options by label (query resets on close; empty groups + their labels hide; shows "No results"). Omit to auto-enable for lists longer than 7 options; set explicitly to force on/off. |
| `SelectItem icon` | `ReactNode` | — | Per-option leading glyph — pass a Phosphor icon with weight="duotone" (DS convention). Sized to the option text and mirrored on the trigger when that option is selected. |

**Interactive knobs** (playground-configurable): `size`, `searchable`, `disabled`, `hideCheck`

### Slider

<a id="slider"></a>
**Import:** `import { Slider } from '@navanta-ai/design-system'`

An input element where the user selects a value from within a given range.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number[]` | — | The controlled value array (e.g., [50] or [20, 80]). |
| `defaultValue` | `number[]` | `[0]` | The default value array. |
| `min` | `number` | `0` | The minimum allowed value. |
| `max` | `number` | `100` | The maximum allowed value. |
| `step` | `number` | `1` | The increment/decrement step. |
| `disabled` | `boolean` | `false` | Whether the slider is disabled. |
| `label` | `string` | — | An optional textual label. |
| `showValue` | `boolean` | `false` | Whether to display the exact selected value. |

**Interactive knobs** (playground-configurable): `circle`, `step`, `showValue`, `disabled`

### Date Picker

<a id="datepicker"></a>
**Import:** `import { DatePicker } from '@navanta-ai/design-system'`

A component that allows users to select a date from a calendar.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | — | The selected date. |
| `onChange` | `(date: Date \| null) => void` | — | Callback when date is selected. |
| `placeholder` | `string` | `'Select date'` | Placeholder for empty state. |
| `label` | `string` | — | Input label element. |
| `helperText` | `string` | — | Instructive text below the field. |
| `error` | `string \| boolean` | — | Error message and styling trigger. |
| `disabled` | `boolean` | `false` | Whether the picker is intractable. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Trigger dimensions height. |

**Interactive knobs** (playground-configurable): `size`, `disabled`, `error`, `helperText`

### Dropzone

<a id="dropzone"></a>
**Import:** `import { Dropzone } from '@navanta-ai/design-system'`

A drag-and-drop zone for uploading files.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'box' \| 'button'` | `'box'` | `'button'` renders an outline small upload Button (icon + label) over the same hidden file input; files can still be dropped on it. |
| `onFilesAdded` | `(files: File[]) => void` | — | Callback fired when files are selected or dropped. |
| `files` | `DropzoneFile[]` | — | List of currently selected files. |
| `onFileRemove` | `(id: string) => void` | — | Callback fired when a file is removed. |
| `multiple` | `boolean` | `true` | Whether multiple files can be selected. |
| `accept` | `string` | — | Comma-separated list of accepted file types (e.g., "image/*, .pdf"). |
| `maxSize` | `number` | — | Maximum file size in bytes. |
| `disabled` | `boolean` | `false` | Whether the dropzone is disabled. |
| `label` | `string` | `'Click or drag files to upload'` (box) / `'Upload'` (button) | Primary textual instruction. |
| `description` | `string` | — | Secondary instructional text. |

**Interactive knobs** (playground-configurable): `multiple`, `disabled`

---

## Data Display

### Pill

<a id="pill"></a>
**Import:** `import { Pill } from '@navanta-ai/design-system'`

A compact status tag — soft tinted background with strong tonal text and an optional leading icon. Four semantic variants (info=blue, danger=red, warning=amber, neutral=grey) across three sizes. Each variant is a 50/800 tonal pair; the danger pair is the exact Figma spec (Iris-Shareable "Stable Table Cell"). Use for status, counts, and labels — keep brand color reserved for Christy (AI) chrome.

```tsx
import { Pill } from '@navanta-ai/design-system'
// Pill icons use the Phosphor duotone weight.
import { WarningCircle } from '@phosphor-icons/react'

export default function Example() {
  return (
    <Pill variant="danger" size="sm" icon={<WarningCircle weight="duotone" />}>
      Critical
    </Pill>
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'info' \| 'danger' \| 'warning' \| 'neutral'` | `neutral` | Semantic tone — blue / red / amber / grey. |
| `size` | `'sm' \| 'md' \| 'lg'` | `sm` | Pill size. Small matches the Figma table-cell spec. |
| `icon` | `React.ReactNode` | — | Optional leading icon (SVG/Phosphor glyph); scales to the pill size. |
| `children` | `React.ReactNode` | — | The pill label. |

**Interactive knobs** (playground-configurable): `variant`, `size`, `label`, `icon`

### Chip

<a id="chip"></a>
**Import:** `import { Chip } from '@navanta-ai/design-system'`

A compact, toggleable filter/selection control in a fully-rounded shape. Unselected chips sit on a white surface with a default border; selecting fills with the secondary surface and a strong border. The leading icon is tinted by variant (blue/red/amber/grey) and the trailing count renders in its own rounded container. Used by TableShell’s filter chips, but standalone.

```tsx
import { Chip } from '@navanta-ai/design-system'
import { WarningCircle } from '@phosphor-icons/react'
import * as React from 'react'

export default function Example() {
  const [on, setOn] = React.useState(false)
  return (
    <Chip
      variant="danger"
      selected={on}
      count={4}
      icon={<WarningCircle weight="duotone" />}
      onClick={() => setOn((v) => !v)}
    >
      Critical
    </Chip>
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Selected/pressed state — shown with a strong border (aria-pressed). |
| `variant` | `'info' \| 'danger' \| 'warning' \| 'neutral'` | `neutral` | Tints the leading icon by semantic (blue/red/amber/grey). |
| `icon` | `React.ReactNode` | — | Leading icon — a duotone Phosphor glyph. |
| `count` | `number` | — | Optional trailing count — rendered in its own rounded container. |
| `children` | `React.ReactNode` | — | Chip label. |
| `onClick` | `() => void` | — | Toggle handler (Chip is a <button>). |

**Interactive knobs** (playground-configurable): `variant`, `selected`, `label`, `count`, `icon`

### Card

<a id="card"></a>
**Import:** `import { Card } from '@navanta-ai/design-system'`

A container component with header, content, and footer slots for grouping related content.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hoverable` | `boolean` | `false` | Adds a shadow lift effect on hover. |
| `padding` | `'default' \| 'compact' \| 'none'` | `'default'` | Spacing scale shared with CardHeader/CardContent/CardFooter: 24px (default), 16px outer + 12px between sections (compact), or none. |
| `shadow` | `'default' \| 'none'` | `'default'` | `'none'` drops the resting shadow for a flat, border-only card. |
| `borderTone` | `'default' \| 'strong'` | `'default'` | `'strong'` uses the darker form-control border (`--input`, zinc-300) instead of `--border`. |
| `CardContent flush` | `boolean` | `false` | Edge-to-edge content (tables): no horizontal padding; as the first/last section it also meets the card edge. Add `overflow-hidden` to the Card to clip to the radius. |
| `CardTitle size` | `'default' \| 'sm' \| 'xs'` | `'default'` | `'sm'` = 15px, `'xs'` = 14px (line-height 1.5); default inherits the surrounding size. |
| `CardDescription size` | `'default' \| 'sm' \| 'xs'` | `'default'` | `'sm'` = 12.5px, `'xs'` = 12px / 18px (default 14px). |
| `className` | `string` | — | Additional CSS classes for custom styling. |
| `children` | `ReactNode` | — | Content rendered inside the card. Use CardHeader, CardContent, CardFooter sub-components. |

**Interactive knobs** (playground-configurable): `view`, `hoverable`

### Accordion

<a id="accordion"></a>
**Import:** `import { Accordion } from '@navanta-ai/design-system'`

A vertically stacked set of interactive headings that each reveal a section of content.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `AccordionItem[]` | — | Array of items containing title, content, and disabled state. |
| `variant` | `'default' \| 'bordered' \| 'separated'` | `'default'` | Visual style of the accordion. |
| `multiple` | `boolean` | `false` | Allows multiple items to be open at once. |

**Interactive knobs** (playground-configurable): `variant`, `multiple`, `disabled`

### Tabs

<a id="tabs"></a>
**Import:** `import { Tabs } from '@navanta-ai/design-system'`

A set of layered sections of content—known as tab panels—that are displayed one at a time.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tabs` | `TabItem[]` | — | Array of tabs: { id, label, disabled?, badge?, isBadgeLoading?, icon?, tone? }. Set `isBadgeLoading` to show a circular loader in the count pill while the count is fetching (wins over `badge`). Pass `icon` (a Phosphor-style icon component) to render a leading icon alongside the label — supported in every variant. |
| `activeTab` | `string` | — | Id of the controlled active tab. |
| `onChange` | `(id: string) => void` | — | Callback fired when a tab is clicked. |
| `variant` | `'underline' \| 'pills' \| 'bordered'` | `'underline'` | Visual style of the tabs. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the tabs. |
| `fullWidth` | `boolean` | `false` | Stretches tabs to fill container width. |

**Interactive knobs** (playground-configurable): `variant`, `size`, `icons`, `fullWidth`, `disabled`

### Data Table

<a id="data-table"></a>
**Import:** `import { DataTable } from '@navanta-ai/design-system'`

The standard DS table — declarative `columns[]` + `data[]` as the single source of truth for headers and cells. Each column defines its own cell renderer, width, alignment, and sort. Supports row selection (checkbox slot), leading/trailing slot columns (star, actions), grouped rendering, client or controlled sort, loading/empty states, mobile cards, and footer. (Replaces the deprecated compound `Table`, removed in v0.5.0.)

```tsx
import { DataTable, type DataTableColumn } from '@navanta-ai/design-system'

type Order = { id: string; party: string; qty: number }

const columns: DataTableColumn<Order>[] = [
  { key: 'id', label: 'Order', cell: (r) => r.id },
  { key: 'party', label: 'Ship to', cell: (r) => r.party },
  { key: 'qty', label: 'Qty', align: 'right', sortable: true, cell: (r) => r.qty },
]

export default function Example() {
  return (
    <DataTable
      columns={columns}
      data={[{ id: 'PO-1001', party: 'Acme Co', qty: 12 }]}
      rowKey={(r) => r.id}
      sortMode="client"
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `Column<T>[]` | — | Declarative columns — single source of truth for header + cell. Each: key, label, cell(row, ctx) [required], width? (px \| "NN%"), minWidth?/maxWidth?, align? (left/right/center), sortable?, sortKey?, headerCell?, cellClassName?, wrapLines? (1\|2), caretSide?, alwaysVisible?. |
| `data` | `T[]` | — | Flat rows. Mutually exclusive with groups. |
| `groups` | `GroupConfig<T>[]` | — | Grouped/sectioned rows — a full-width band above each group, shared colgroup so columns align. |
| `rowKey` | `(row: T) => string` | — | Stable per-row key. Required. |
| `selection` | `SelectionConfig<T>` | — | { selected, onToggleRow, onToggleAll, isRowDisabled? } — adds a left checkbox slot column automatically. |
| `sort / onSortChange / sortMode` | `SortState, fn, 'client' \| 'controlled'` | — | Sorting. 'client' sorts flat data internally; 'controlled' (default) defers to the caller. |
| `leadingSlots / trailingSlots` | `SlotColumn<T>[]` | — | Non-data columns (star, expand chevron, actions menu) before/after the data columns. |
| `visibleKeys` | `string[]` | — | Ordered visible column keys — both filters AND reorders: columns render in this array’s order, not the columns[] order. Define columns once and swap visibleKeys per variant instead of building multiple column arrays. |
| `isRowExpanded / renderNestedRow / nestedRowClassName` | `(row) => boolean, (row, ctx) => ReactNode, string` | — | Expandable/nested rows: renderNestedRow is rendered as a full-colspan <tr> directly under any row where isRowExpanded returns true — for inline sub-row editors, detail panels, or nested content. nestedRowClassName styles that <td>. |
| `rowActions / alwaysShowRowActions` | `(row, ctx) => ReactNode, boolean` | — | Hover-reveal action cluster pinned to the row’s trailing edge (gradient-masked overlay in the last cell), shown on row hover/focus; alwaysShowRowActions keeps it visible. Clicks don’t bubble to onRowClick. |
| `renderBulkBar` | `(selectedRows: T[]) => ReactNode` | — | Sticky bulk-action bar rendered above the table whenever the selection is non-empty. Requires selection. |
| `Column.stopRowClick` | `boolean (per column)` | — | Set on a data column so clicks in that cell (a Select/dropdown, inline input) don’t bubble to onRowClick. |
| `GroupConfig.emptyState` | `ReactNode (per group)` | — | Rendered as a full-width row under a group’s band when that group has zero rows after filtering — per-group empty messaging. |
| `ColumnFilterMenu` | `component` | — | Column-header filter + sort popover (funnel icon → Sort A→Z/Z→A + a checkbox filter list), portaled with viewport flip/clamp and the shared DS Popover chrome (border + --shadow-menu). Lists longer than 7 values auto-gain a search field (list scrolls internally). Render it from a column’s headerCell. Fully controlled — bind its selected/onToggle/onClear to the same state as a TableShell toggle-group facet and the applied filter reflects in the filter band above the table. |
| `isLoading` | `boolean` | — | Initial-load state: skeleton rows (and skeleton cards on the mobile path) replace the data, emptyState/mobileEmpty are suppressed, the table is aria-busy and announces loadingLabel. Inside a TableShell it defaults to the shell’s isLoading (pass it here only to override). |
| `loadingRowCount` | `number` | — | Skeleton row count. Defaults to the rows on screen right before loading (no height jump), else the enclosing TableShell’s pageSize, else DATA_TABLE_DEFAULTS.loadingRowCount (8). |
| `loadingRow / loadingLabel` | `ReactNode, string` | `—, 'Loading…'` | loadingRow replaces the built-in skeleton row (rendered loadingRowCount times); loadingLabel is the screen-reader announcement. |
| `emptyState` | `ReactNode` | — | Renders when there are no rows and the table is neither loading nor fetching. |
| `onRowClick / isRowClickable / rowClassName / rowStyle / rowHoverColor` | `fns` | — | Per-row interactivity and styling hooks. |
| `rowHeight / headerHeight` | `number \| "auto", number` | — | Fixed row height (px) or "auto" for multi-line content. |
| `showHeader` | `boolean` | `true` | Set false to render no column-header row (key/value or breakdown tables). Pair with `ariaLabel`. |
| `ariaLabel` | `string` | — | Accessible name for the `<table>`. |
| `TwoLineCell` | `component` | — | Reusable value-over-caption cell: `title`, `subtitle`, `titleWeight` (`'regular' \| 'medium' \| 'semibold'`, default `'regular'`), `titleColor` (CSS colour, default `var(--text-primary)`), `align` (`'left' \| 'right'`, default `'left'`), `lineGap` (px, default 0), `lineHeight` (`'default'` 22/18 \| `'inherit'`), `truncate` (default false), `tabularNumbers` (default false). |
| `Table (compound) rowHeight / variant / Cell isRowHeader` | `number \| 'auto', 'default' \| 'borderless', boolean` | `56, 'default', false` | Deprecated compound Table: body row height; `'borderless'` drops row dividers and the white row fill; `isRowHeader` renders a `<th scope="row">`. |
| `renderMobileCard / mobileEmpty` | `(row, ctx) => ReactNode` | — | Responsive card layout below the table breakpoint. |
| `footer` | `ReactNode \| cells[]` | — | Footer row content (totals, etc.). |
| `appearance` | `headerVariant, headerBg, cellPaddingX, rowHoverBg, …` | — | Visual knobs to match house styles. headerVariant: 'default' \| 'filled' \| 'capsule'. |
| `columnGroups` | `DataTableColumnGroup[]` | — | Header bands over runs of adjacent columns: a band row above the headings (`<th colSpan scope="colgroup">`), 28px band + 1px line in the group's tone, icon + label at the band's start, and a divider down band, heading and body cells where a band starts after the first data column. Each: `key`, `label?`, `icon?` (Phosphor; drawn in the tone's gradient), `tone?` (`'neutral' \| 'blue' \| 'green' \| 'iris'`, default blue and green in turn), `columnKeys` (column keys and/or slot ids — `DATA_TABLE_SELECTION_SLOT_ID` for the checkboxes). Headings in no group span both header rows. With groups, `headerHeight` is the whole header's height. Independent of `groups`. |
| `edgePaddingX` | `number` | — | Inset (px) of the table's outer edges: the first cell's left and the last cell's right padding in every row (headings, slots, bands, nested rows, footer). |
| `stickyHeader` | `boolean` | `false` | Headings stay at the top of the table's scroll box, on the base surface, their bottom line (`--input`) drawn on the cells. Under `columnGroups` the headings stick below the band row. |
| `maxBodyHeight / minBodyHeight` | `number \| string` | — | Bound the table's scroll box (px or any CSS length); with `maxBodyHeight` it scrolls both ways. |
| `stickyLeadingColumnCount` | `number` | `0` | Pin the first N cells of every row (leading slots, then data columns) at the left edge on the base surface (the row's hover fill on hover). Each pinned cell but the last needs a px `width`, which it is then held to. |
| `scrollEdgeShadow` | `boolean` | `false` | With pinned columns, a soft 12px shadow off the last one once the table has scrolled from its start. |
| `pinnedActions` | `{ width, headerLabel?, buttonMaxWidth? }` | — | `rowActions` get their own trailing column (`DATA_TABLE_PINNED_ACTIONS_SLOT_ID`) pinned to the visible right edge: mid-scroll the cluster shows on hover over the last columns; scrolled to the end (or not scrolling) every row shows it, left-aligned under the `headerLabel` (`'Action'`) heading. `buttonMaxWidth` ends a longer button label in an ellipsis. Measured by the table itself. |
| `alwaysShowRowActions` | `boolean \| (row) => boolean` | `false` | Now also takes a per-row predicate (e.g. a total row whose one action stays up). |
| `isSummaryRow` | `(row) => boolean` | — | Rows drawn as a summary: `--surface-grey` on every cell and a `--border` rule under the row. |
| `rowHoverTransition` | `'default' \| 'none'` | `'default'` | `'none'` drops the row's 150ms hover fade and the actions' 120ms fade, so pinned cells and the row fill together. |
| `Column.subLabel / headerTooltip / headerIcon` | `string, { title, explanation }, ReactNode` | — | A richer heading: an 11.5px secondary line under the label (a sorting column then draws the 12px arrow pair, `#a1a1aa` idle — override with `--data-table-sort-idle-color`), a hover tooltip naming the figure, an icon before the label (e.g. `AiStar`). A leading caret sits 8px before the label. Ignored when `headerCell` is set. |
| `GroupConfig.bandAppearance / isCollapsible / isOpen / onToggle / isHeaderHidden` | `'custom' \| 'section', boolean, boolean, () => void, boolean` | `'custom', false, true, —, false` | `'section'`: a 32px `--surface-grey` band with a `--border` line, `header` as its 12px/500 secondary label held at the left edge while the columns scroll. `isCollapsible` makes the label a button with a caret and `aria-expanded`; a closed group renders no rows. `isHeaderHidden` renders no band. |

**Interactive knobs** (playground-configurable): `headerVariant`, `selectable`, `loading`

### Bar Chart

<a id="bar-chart"></a>
**Import:** `import { BarChart } from '@navanta-ai/design-system'`

A categorical bar graph for comparing values across labels.

```tsx
import { BarChart } from '@navanta-ai/design-system'

const data = [
  { label: 'Mon', value: 24 },
  { label: 'Tue', value: 18 },
  { label: 'Wed', value: 32 },
  { label: 'Thu', value: 28 },
  { label: 'Fri', value: 40 },
]

export default function Example() {
  return <BarChart data={data} color="var(--chart-2)" showValueLabels />
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `ChartDatum[]` | — | Data points containing label and numeric value. |
| `height` | `number` | `220` | Chart height in pixels. |
| `color` | `string` | `'var(--chart-2)'` | Bar fill color. |
| `accessibilityMode` | `'default' \| 'colorblind-safe'` | `'default'` | Applies pattern overlays and outlines for color-blind-safe readability. |
| `showGrid` | `boolean` | `true` | Shows horizontal grid lines. |
| `showYAxisLabels` | `boolean` | `true` | Shows Y-axis value labels. |
| `showValueLabels` | `boolean` | `false` | Shows values above bars. |

**Interactive knobs** (playground-configurable): `dataset`, `color`, `accessibilityMode`, `showGrid`, `showYAxisLabels`, `showValueLabels`

### Line Chart

<a id="line-chart"></a>
**Import:** `import { LineChart } from '@navanta-ai/design-system'`

A trend line graph for visualizing changes over time.

```tsx
import { LineChart } from '@navanta-ai/design-system'

const data = [
  { label: 'Jan', value: 18 },
  { label: 'Feb', value: 22 },
  { label: 'Mar', value: 28 },
  { label: 'Apr', value: 24 },
  { label: 'May', value: 34 },
  { label: 'Jun', value: 38 },
]

export default function Example() {
  return <LineChart data={data} lineColor="var(--chart-3)" showArea />
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `ChartDatum[]` | — | Data points containing label and numeric value. |
| `height` | `number` | `220` | Chart height in pixels. |
| `lineColor` | `string` | `'var(--chart-3)'` | Line stroke color. |
| `showArea` | `boolean` | `true` | Renders an area fill below the line. |
| `smooth` | `boolean` | `true` | Uses curved interpolation between points. |
| `showPoints` | `boolean` | `true` | Shows point markers on each data point. |

**Interactive knobs** (playground-configurable): `dataset`, `color`, `showGrid`, `showArea`, `smooth`, `showPoints`

### Stacked Bar Chart

<a id="stacked-bar-chart"></a>
**Import:** `import { StackedBarChart } from '@navanta-ai/design-system'`

A segmented bar graph to show part-to-whole composition inside each category.

```tsx
import { StackedBarChart } from '@navanta-ai/design-system'

const data = [
  {
    label: 'Claims Requested',
    segments: [
      { label: 'Damage', value: 3, color: 'var(--chart-1)' },
      { label: 'Warranty', value: 4, color: 'var(--chart-2)' },
      { label: 'Missing Items', value: 6, color: 'var(--chart-3)' },
    ],
  },
]

export default function Example() {
  return (
    <StackedBarChart
      data={data}
      showLegend
      showTotals
      accessibilityMode="colorblind-safe"
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `StackedChartDatum[]` | — | Array of bars; each bar has multiple labeled segments. |
| `height` | `number` | `240` | Chart height in pixels. |
| `showLegend` | `boolean` | `true` | Shows segment legend below chart. |
| `showTotals` | `boolean` | `false` | Shows total value above each stacked bar. |
| `showGrid` | `boolean` | `true` | Shows horizontal grid lines. |
| `accessibilityMode` | `'default' \| 'colorblind-safe'` | `'default'` | Applies patterns and outlines for color-blind-safe reading. |

**Interactive knobs** (playground-configurable): `dataset`, `showLegend`, `showTotals`, `showGrid`, `accessibilityMode`

### Avatar

<a id="avatar"></a>
**Import:** `import { Avatar } from '@navanta-ai/design-system'`

An image element with a fallback for representing the user.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — | The image source URL. |
| `alt` | `string` | `'Avatar'` | Alternative screen reader text. |
| `initials` | `string` | — | Initials to show if the image is missing. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Size of the avatar. |
| `shape` | `'circle' \| 'square'` | `'circle'` | Shape of the avatar. |
| `status` | `'online' \| 'offline' \| 'away' \| 'busy' \| 'none'` | — | An optional status indicator bubble. |

**Interactive knobs** (playground-configurable): `size`, `shape`, `status`

### Pagination

<a id="pagination"></a>
**Import:** `import { Pagination } from '@navanta-ai/design-system'`

Allows the user to select a specific page from a range of pages.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `total` | `number` | — | Total number of data items. |
| `page` | `number` | — | The current active page. |
| `onChange` | `(page: number) => void` | — | Callback fired when page changes. |
| `pageSize` | `number` | `10` | Number of items per page. |
| `siblingCount` | `number` | `1` | Number of pages to show around current page before folding. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size of the pagination items. |
| `showEdges` | `boolean` | `true` | Whether to show previous/next buttons. |

**Interactive knobs** (playground-configurable): `total`, `size`, `siblingCount`, `showEdges`

### KPI

<a id="kpi"></a>
**Import:** `import { KpiStatCard } from '@navanta-ai/design-system'`

Dashboard-ready key performance indicator cards for stat, progress, comparison, and breakdown use cases.

```tsx
import { KpiGrid, KpiProgressCard, KpiStatCard } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <KpiGrid columns={2}>
      <KpiStatCard
        title="Open Orders"
        value="$18"
        change="+3 vs last month"
        trend="up"
        info="More info"
      />

      <KpiProgressCard
        title="Credit Balance"
        value="$728K"
        subtitle="78.5% of $1M credit limit used"
        progress={78.5}
        progressGradient="linear-gradient(to left, #DE1010 0%, rgba(222,16,16,0.4) 17.788%, rgba(222,16,16,0.4) 100%)"
        info="More info"
      />
    </KpiGrid>
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `KpiStatCard` | `Component` | — | The breakdown-card composition (title + standard info icon, HERO value, token frame) with the up/down/neutral trend badge kept intact, bottom-pinned. `info` (boolean \| string) shows the standard Info icon; optional subtitle/sparkline row under the badge. `layout`/`compactAt` are deprecated. |
| `KpiProgressCard` | `Component` | — | The breakdown-card layout (title + standard info icon, value, single-line detail; token-defined padding/min-height/gap) with a progress bar as the bottom row. `info` (boolean \| string) shows the standard Info icon; tone/progressColor/progressGradient drive the bar. `layout`/`compactAt` are deprecated (always the vertical stack). |
| `KpiBreakdownCard` | `Component` | — | Vertical stack of title + value + a single-line breakdown/detail line (subtitle) in primary text. Token-defined padding/min-height/gap; `info` (boolean \| string) shows the standard, non-replaceable Info icon (string = tooltip). No trend or progress. |
| `KpiComparisonCard` | `Component` | — | Shows current value with a previous-period comparison row. |
| `KpiTrendBadge` | `Component` | — | Compact trend badge for up/down/neutral states. |
| `KpiGrid` | `Component` | — | Responsive KPI layout grid. `columns` (number, default 4): 1–4 collapse at breakpoints, any other count is a fixed `repeat(N, minmax(0, 1fr))`. `responsive` (default true): false keeps the column count at every width. `gap` (`'default'` 12px \| `'compact'` 8px). |
| `density` | `'default' \| 'compact'` (KpiStatCard, KpiBreakdownCard) | `'default'` | compact = the small fact card: 8px padding/radius, no min-height, 1px border (`borderColor`), no shadow, 12/18 label, 14/22/500 value. |
| `valueNext` | `string` (KpiStatCard, KpiBreakdownCard) | — | Renders value → valueNext: current value muted, next in `--text-accent`, arrow between. |
| `onValueClick` | `() => void` (KpiStatCard, KpiBreakdownCard) | — | Renders the value as a link-styled button (`--text-link`). |
| `borderColor` | `string` (compact density) | `var(--border)` | Border colour of the compact card (any CSS colour). |
| `isLoading` | `boolean (all KPI cards)` | `false` | Initial-load state: keeps the card chrome, title, info/icon and static labels and skeletonises the figures (value, trend badge, detail line, previous value, progress fill) at their real sizes. The card is aria-busy and reads "Loading…" in place of the value. |

**Interactive knobs** (playground-configurable): `variant`, `cardWidth`, `trend`, `label`, `number`, `percentage`, `progressColor`, `showInfo`, `loading`

### Table Shell

<a id="table-shell"></a>
**Import:** `import { TableShell } from '@navanta-ai/design-system'`

Reusable table chrome — a titled container with a unified filter bar (search + dropdowns + chips + insight filters via the `facets` model), a table body, and a footer with item count, pagination, and page-size controls. Saved-view tabs stay a separate axis.

```tsx
import { TableShell, Table, Input } from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'
import * as React from 'react'

export default function Example() {
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)
  return (
    <TableShell
      title="Open Orders"
      icon={Package}
      totalItems={orders.length}
      currentPage={page}
      onPageChange={setPage}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
    >
      <Table>{/* ...rows */}</Table>
    </TableShell>
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Table title shown in the header. |
| `icon` | `Icon` | — | Phosphor icon rendered next to the title. |
| `totalItems` | `number` | — | Total filtered item count (drives pagination). |
| `currentPage` | `number` | — | Current page (1-based). |
| `onPageChange` | `(page: number) => void` | — | Page change handler. |
| `pageSize` | `number` | — | Items per page. |
| `onPageSizeChange` | `(size: number) => void` | — | Page size change handler. |
| `pageSizeOptions` | `number[]` | `[10, 25, 50]` | Available page size options. |
| `searchValue / onSearchChange` | `string / (v) => void` | — | Providing onSearchChange renders the built-in toolbar search (consumer owns filtering). |
| `searchPlaceholder` | `string` | `'Search'` | Placeholder for the built-in search field. |
| `facets` | `FilterFacet[]` | — | UNIFIED filter bar (recommended) — search + dropdowns + chips + insight filters as ONE band. A FilterFacet is kind:"select" (single-select, reuses Select), kind:"toggle-group" (multi-select chips), or kind:"toggle" (a boolean insight like "High demand"/"This week"). promoted shows inline; the rest auto-collapse into a "More filters" popover. Array order = layout order; group sections the popover. Consumer-declared insight facets need zero component changes. When set, the legacy filters/filterChips/activeFilters props are ignored. |
| `maxInlineChips` | `number` | `5` | Max inline filter CONTROLS before the rest demote into the "More filters" dropdown — a multi-select group counts one control per option. |
| `moreFiltersLabel` | `ReactNode` | `'More filters'` | Trigger label for the overflow popover. |
| `filters` | `ReactNode` | — | DEPRECATED (prefer facets). Filter controls at the right of the toolbar (e.g. Select dropdowns). |
| `activeFilters` | `ActiveFilter[]` | — | DEPRECATED (prefer facets). Active filters as removable pills. Each item has key, label, value, onRemove. |
| `onClearAllFilters` | `() => void` | — | Called when "Clear all" is clicked (also fired for facets after each facet is reset). |
| `filterChips` | `FilterChip[]` | — | DEPRECATED (prefer a facets toggle-group). Open pill-style toggle chips. Each chip has key, label, variant?, icon?, count?, active, onToggle. |
| `filterChipsLabel` | `ReactNode` | — | DEPRECATED. Optional leading label for the legacy filter chip row. |
| `tabs / activeTab / onTabChange` | `TabItem[] / string / (id) => void` | — | Optional tab row for quick filtering, with count badges (TabItem.badge). |
| `customize` | `boolean` | `true` | The Customize action (gear) is integral to the heading and shown by default. Set false to omit it. |
| `columns` | `readonly TableColumn[]` | — | Provide columns to get the BUILT-IN Customize popover (per-column show/hide + drag-reorder), auto-populated from this list — pass the SAME columns your table renders (a DataTable’s Column[] is assignable directly: shared key/label/alwaysVisible). The FIRST column is FIXED (always shown, not reorderable). TableColumn = { key, label, hideable?, hidden?, alwaysVisible? }. |
| `visibleKeys / onVisibleKeysChange` | `string[] / (keys) => void` | — | STANDARD controlled model, shared with DataTable’s visibleKeys: Customize edits emit the next ordered visible keys — feed the same state to your DataTable. Visibility = membership; order = the array (hidden columns listed after). Prefer this over onColumnsChange. |
| `onColumnsChange` | `(cols: TableColumn[]) => void` | — | LEGACY alternative to visibleKeys — emits the columns with mutated hidden flags + new order. Used only when visibleKeys is not set. Reflect the order + hidden flags when you render the header + cells. |
| `onCustomize / customizeLabel` | `() => void / string` | — | customizeLabel sets the button text. onCustomize is the fallback handler used only when columns is NOT provided. |
| `header` | `ReactNode` | — | Extra header slot above the body (filter chips, banners). |
| `emptyState / noResultsState` | `ReactNode` | — | INTEGRAL empty handling. When totalItems === 0, TableShell paints the screen centered with column headers still visible — emptyState for no data, noResultsState when isFiltered. Pass an <EmptyState>; render just the header (no rows) in children. |
| `isFiltered` | `boolean` | — | Whether search/filters are active — selects noResultsState over emptyState. |
| `isLoading` | `boolean` | `false` | The query is in flight. emptyState/noResultsState are never shown, the body is aria-busy and announces loadingLabel, the toolbar stays usable; with an unknown total (totalItems === 0) the footer count is a skeleton and pagination is hidden instead of "No results". A DataTable in children inherits it (skeleton rows sized to the rows on screen, else pageSize) — pass isLoading once, on the shell. |
| `loadingLabel` | `string` | `'Loading…'` | Screen-reader announcement while isLoading. |
| `children` | `ReactNode` | — | The table — a <Table> with header + rows. When totalItems === 0, render just the header; TableShell shows emptyState/noResultsState. (Table.Empty still works for fully custom bodies.) |
| `isHeadingHidden` | `boolean` | `false` | Render no heading row (title + Customize) — for a table the window or tab above already names. |
| `headingActions` | `ReactNode` | — | Controls in the heading row, at its end just before Customize (4px clear of it), e.g. a Filters button. |
| `tabsAccessory` | `ReactNode` | — | Content at the right end of the tabs row (gap 8px between items, 12px from the tabs), e.g. a status pill and an action. |
| `toolbarPaddingTop` | `number` | `16` | Top padding (px) of the search/filters toolbar. |
| `isPagerHidden` | `boolean` | `false` | Render no footer (count, pagination, page size). |
| `bodyMinHeight` | `number` | `320` | The body's minimum height (px); `0` lets a short table hug its rows. |
| `customizeListOptions` | `ColumnCustomizeListOptions` | — | Passed to the built-in Customize list: `headingLabel`, `headingCase`, `fixedLabel`, `suggestions`, `suggestionsHeading`, `suggestionsHeadingColor`, `suggestionAddLabel`, `children`. |
| `ColumnCustomizeList` | `component` | — | The Customize list, exported for a Customize that lives elsewhere: `columns`, `visibleKeys` + `onVisibleKeysChange` (or legacy `onChange`), `headingLabel` (`'Customize columns'`), `headingCase` (`'upper'` 11px semibold capitals \| `'sentence'` 12px medium), `fixedLabel` (`'Fixed'`), `suggestions` (`{ key, reason }[]`: hidden columns offered apart with an add button), `suggestionsHeading` (`'Suggested'`), `suggestionsHeadingColor` (`var(--text-accent)`), `suggestionAddLabel` (`'Add'`), `children`. The first column is fixed. |

### Panel Info Grid

<a id="panel-info-grid"></a>
**Import:** `import { PanelInfoGrid } from '@navanta-ai/design-system'`

A label-value grid for detail panels, with optional leading icons and clickable link values.

```tsx
import { PanelInfoGrid } from '@navanta-ai/design-system'
import { Package, Truck } from '@phosphor-icons/react'

export default function Example() {
  return (
    <PanelInfoGrid
      title="Order details"
      rows={[
        { label: 'Order', value: 'ORD-1847', icon: Package },
        { label: 'Carrier', value: 'FedEx', icon: Truck },
        { label: 'Tracking', value: 'Open', link: true, href: '#' },
      ]}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Section title above the grid. |
| `rows` | `InfoRow[]` | — | Rows with label, value, optional icon, and optional link/href. |

### Panel Timeline

<a id="panel-timeline"></a>
**Import:** `import { PanelTimeline } from '@navanta-ai/design-system'`

A vertical status timeline for detail panels, with colour-coded milestone dots, connectors, dates, and event notes.

```tsx
import { PanelTimeline } from '@navanta-ai/design-system'

const milestones = [
  { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
  { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 7', events: [{ type: 'In transit', date: 'May 7', severity: 'warning', note: 'Weather delay' }] },
  { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
]

export default function Example() {
  return <PanelTimeline title="Delivery progress" milestones={milestones} />
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `'Delivery Status'` | Section title above the timeline. |
| `milestones` | `TimelineMilestone[]` | — | Ordered milestones with status, date, and events. |
| `idPrefix` | `string` | `'ptl'` | Unique prefix for SVG gradient ids to avoid collisions. |

---

## Feedback

### Dialog

<a id="dialog"></a>
**Import:** `import { Dialog } from '@navanta-ai/design-system'`

A modal window that overlays either the primary window or another dialog window.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Controlled open state. |
| `onClose` | `function` | — | Callback fired when the dialog should close. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Maximum width of the dialog. |
| `closeOnOverlay` | `boolean` | `true` | Closes dialog when clicking overlay. |
| `closeOnEscape` | `boolean` | `true` | Closes dialog when pressing Escape. With dialogs stacked, only the topmost closes. |
| `showCloseButton` | `boolean` | `true` | Shows an optional close button in the top-right corner. |
| `maxWidth` | `number` | size preset | Any maximum width in px, overriding the size preset width (the preset still drives header/footer layout). |
| `height` | `number` | content height | Pins the panel to min(height, 100vh − 48px); the body scrolls. |
| `backdrop` | `'default' \| 'light'` | `'default'` | `'light'` = rgba(15,16,35,0.55) with no blur (default black/80 + 1px blur). |
| `withinPortal` | `boolean` | `false` | Render the overlay into `document.body`. |
| `zIndex` | `number` | `z-50` | Overlay stacking order. |
| `headerVariant` | `'default' \| 'compact'` | `'default'` | `'compact'` = 12/24px × 12/16px padding, transparent background, 18px icon in `--text-primary`, 15/18px title at line-height 1.44, a 14px subtitle in `--text-secondary` at line-height 1.5, no gap between the title block and the header actions. Applies to compound DialogHeader/Title/Description/Icon too. |
| `headerLeading` | `ReactNode` | — | Convenience mode: content before the icon/title (e.g. a back button). |
| `headerActions` | `ReactNode` | — | Convenience mode: controls at the end of the header row (e.g. prev/next navigation). |
| `closeButtonPlacement` | `'corner' \| 'header'` | `'corner'` | `'header'` renders the close control as a ghost icon button at the end of the header row (convenience mode). |
| `bodyPadding` | `boolean` | `true` | Set false for an unpadded, edge-to-edge body. |
| `footerVariant` | `'default' \| 'compact'` | `'default'` | `'compact'` = auto height, 12/24px × 12/16px padding, `--surface-sunken` fill (default: fixed 60px bar). |
| `footerAlign` | `'end' \| 'between'` | `'end'` | `'between'` spreads footer children to both ends (context left, buttons right). Ignored for size sm. |
| `hasBorder` | `boolean` | `true` | Draw the panel's 1px border. |
| `shadow` | `'lg' \| 'modal'` | `'lg'` | Panel elevation; `'modal'` reads `--shadow-modal`. |
| `animation` | `'scale' \| 'fade-up'` | `'scale'` | `'fade-up'`: the backdrop shows at once, the panel rises 8px as it fades in over 220ms (none under reduced motion), and closing is immediate. |
| `maxHeight` | `number \| string` | `90vh` | Tallest the panel grows before its body scrolls. |
| `viewportMargin` | `{ x, y }` | — | Space (px) between the panel and the viewport's edges at every width; the overlay drops its own padding. |
| `overlayInsetRight` | `string` | — | Stop the overlay short of the right edge (e.g. `var(--modal-inset-right, 0px)`) to leave a docked panel uncovered. |
| `isHidden` | `boolean` | `false` | Stay mounted but out of sight (e.g. under a dialog opened over it); takes no keys and returns focus while hidden. |
| `closeLabel` | `string` | `'Close dialog'` | Accessible name of the close button. |
| `ariaLabel` | `string` | — | The panel's `aria-label`. |
| `keepInitialFocus` | `boolean` | `false` | On open, leave focus where the content put it (`autoFocus`); otherwise focus the first enabled, visible control, links included. |
| `headerContent` | `ReactNode` | — | Convenience mode: replaces the icon/title/subtitle block in the header row. |

**Interactive knobs** (playground-configurable): `size`, `closeOnOverlay`

### Popover

<a id="popover"></a>
**Import:** `import { Popover } from '@navanta-ai/design-system'`

A non-modal panel anchored to a trigger (or pinned to a viewport corner) — focuses its first control, traps Tab, and closes on Escape or an outside click.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `(props: PopoverTriggerProps) => ReactNode` | — | Renders the trigger; spread `triggerProps` onto your `<button>`. Optional when controlled and opened from elsewhere (`anchorRef`). |
| `children` | `ReactNode \| ({ close }) => ReactNode` | — | Panel content; the function form receives `close`. |
| `align` | `'start' \| 'end'` | `'end'` | Horizontal alignment of an anchored panel relative to the trigger. |
| `label` | `string` | — | Accessible label for the panel (`role="dialog"`). |
| `open / onOpenChange` | `boolean, (open: boolean) => void` | uncontrolled | Controlled open state and its change callback. |
| `anchorRef` | `RefObject<HTMLElement>` | — | The element that opens a trigger-less popover: excluded from the outside-click close, and focus returns to it on Escape. |
| `viewportPosition` | `{ top?, right?, bottom?, left? }` (px) | anchored below the trigger | Pins the panel with `position: fixed` at these viewport offsets (`align` is then ignored). |
| `width` | `number` | content width | Panel width in px. |
| `minWidth` | `number` | `240` | Panel minimum width in px. |
| `radius` | `number` | `10` | Panel corner radius in px. |
| `shadow` | `'menu' \| 'dropdown'` | `'menu'` | Panel elevation: `--shadow-menu` or the heavier `--shadow-dropdown`. |
| `className / panelClassName` | `string` | — | Classes for the wrapper / the panel. |

**Interactive knobs** (playground-configurable): `align`

### Toast

<a id="toast"></a>
**Import:** `import { Toast } from '@navanta-ai/design-system'`

A succinct message that is displayed temporarily.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | Visual intent of the toast. |
| `title` | `string` | — | Primary title. |
| `message` | `string` | — | Sub-message or description. |
| `duration` | `number` | `5000` | Milliseconds before auto-dismissal. 0 to disable. |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'top-center' \| 'bottom-center'` | `'bottom-right'` | Screen position where the toast appears. |
| `onClose` | `function` | — | Callback fired when dismissed. |

**Interactive knobs** (playground-configurable): `type`, `title`, `message`, `duration`, `position`

### Tooltip

<a id="tooltip"></a>
**Import:** `import { Tooltip } from '@navanta-ai/design-system'`

A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | — | The content to display inside the tooltip. |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | The preferred side of the trigger to render against when open. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | The preferred alignment against the trigger. |
| `delay` | `number` | `300` | Duration in milliseconds before the tooltip appears. |
| `variant` | `'default' \| 'inverse'` | `'default'` | Both use the theme-inverse surface (dark bubble in light theme, light in dark theme). inverse adds the HMTX curved pointer aimed at the trigger (SideNav rail style); default is a plain bubble. The tooltip is portaled to <body>, so an overflow:hidden ancestor never clips it. |

**Interactive knobs** (playground-configurable): `variant`, `side`, `align`, `delay`

### Skeleton

<a id="skeleton"></a>
**Import:** `import { Skeleton, SkeletonGroup } from '@navanta-ai/design-system'`

Displays a placeholder preview of content before the data gets loaded to reduce load-time frustration. Blocks are decorative (aria-hidden); wrap a loading region in SkeletonGroup to announce it. DataTable, TableShell and the KPI cards have their own isLoading built on this primitive.

```tsx
import { Card, CardContent, CardHeader, CardTitle, Skeleton, SkeletonGroup } from '@navanta-ai/design-system'

// Keep the real chrome and skeleton only the content, laid out like the loaded state.
<Card>
  <CardHeader><CardTitle>Supplier</CardTitle></CardHeader>
  <CardContent>
    {isLoading ? (
      <SkeletonGroup label="Loading supplier…" className="flex items-center gap-3">
        <Skeleton variant="circular" />
        <div className="flex-1"><Skeleton count={2} /></div>
      </SkeletonGroup>
    ) : (
      <SupplierSummary supplier={supplier} />
    )}
  </CardContent>
</Card>
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'circular' \| 'rectangular' \| 'rounded'` | `'text'` | The visual style of the skeleton. |
| `width` | `string \| number` | — | Overrides the default width. |
| `height` | `string \| number` | — | Overrides the default height. |
| `count` | `number` | `1` | Number of repeating skeleton lines to render. |
| `animate` | `boolean` | `true` | Whether to show the pulse animation. The pulse only runs under prefers-reduced-motion: no-preference (motion-safe), so reduced-motion users get a static block. |
| `SkeletonGroup` | `component` | — | Accessible wrapper for a loading region. Renders role="status" + aria-live="polite" + aria-busy="true" with a visually hidden label; the Skeleton blocks inside stay aria-hidden. Mount it in place of the content, laid out like the loaded state, and unmount it when the data lands. |
| `SkeletonGroup.label` | `string` | `'Loading…'` | What is loading, read by screen readers (e.g. "Loading orders…"). |

**Interactive knobs** (playground-configurable): `variant`, `animate`

### Progress

<a id="progress"></a>
**Import:** `import { Progress } from '@navanta-ai/design-system'`

Displays an indicator showing the completion progress of a task.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The progress value. |
| `max` | `number` | `100` | The maximum progress value. |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'neutral'` | `'default'` | Visual style of the progress bar (neutral = black/charcoal). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height of the linear progress track. |
| `indeterminate` | `boolean` | `false` | Whether the progress is indeterminate. |
| `showLabel` | `boolean` | `false` | Whether to display the percentage label. |
| `striped` | `boolean` | `false` | Adds zebra stripes to the linear progress bar. |
| `disabled` | `boolean` | `false` | Muted, non-interactive state — fill switches to the neutral grey gradient. |

**Interactive knobs** (playground-configurable): `variant`, `size`, `circularSize`, `striped`, `indeterminate`, `disabled`, `showLabel`

### Empty State

<a id="empty-state"></a>
**Import:** `import { EmptyState } from '@navanta-ai/design-system'`

A centered "nothing here" screen with an optional nested-ring icon, title, description, an optional inline link, and an action. Use it for first-time/empty states (offer a primary CTA) and no-results states (offer a way to clear). TableShell renders it automatically when a table is empty.

```tsx
import { EmptyState, Button } from '@navanta-ai/design-system'
import { Package } from '@phosphor-icons/react'

export default function Example() {
  return (
    <EmptyState
      icon={<Package />}
      title="No orders yet"
      description="When orders come in, they'll appear here."
      action={<Button size="sm">New order</Button>}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `ReactNode` | — | Optional icon shown inside concentric rings (pass a sized node, e.g. <Star weight="duotone" />). Rendered at 32px. |
| `title` | `string` | — | Headline (18px semibold). |
| `description` | `ReactNode` | — | Supporting line(s) below the title (14px). |
| `link` | `{ label: string; onClick?: () => void; href?: string }` | — | A text link rendered directly under the description (medium, underlined, --text-link). Use for "search instead" affordances; for a Button CTA use action. |
| `action` | `ReactNode` | — | Optional separated action area below — typically a Button (primary CTA or "Clear filters"). |
| `size` | `'sm' \| 'md'` | `'md'` | Vertical padding scale. |

### Christy Suggestions

<a id="christy-suggestions"></a>
**Import:** `import { ChristySuggestions } from '@navanta-ai/design-system'`

An AI recommendation card branded with Christy. Supports selection (radio cards), static, and confirmed states, with optional reasoning and summary.

```tsx
import { ChristySuggestions } from '@navanta-ai/design-system'
import * as React from 'react'

export default function Example() {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  return (
    <ChristySuggestions
      mode="selection"
      summary="Christy recommends expediting through the secondary vendor."
      options={[
        { label: 'Expedite via Globex', detail: '+$120 freight · arrives Fri', credit: 'Recommended' },
        { label: 'Wait for primary vendor', detail: 'No added cost · arrives next Wed' },
      ]}
      recommendedIdx={0}
      selectedIdx={selectedIdx}
      onSelect={setSelectedIdx}
      onConfirm={() => {}}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'selection' \| 'static' \| 'confirmed'` | — | Which state the card renders. |
| `options` | `SuggestionOption[]` | — | Selectable options (selection mode). |
| `selectedIdx` | `number` | — | Currently selected option index (selection mode). |
| `onSelect` | `(idx: number) => void` | — | Called when an option is selected. |
| `onConfirm` | `() => void` | — | Called when the confirm button is pressed. |
| `recommendedIdx` | `number` | — | Index of the recommended option (highlighted). |
| `confirmLabel` | `string` | `'Confirm Selection'` | Confirm button label. |
| `phase` | `'idle' \| 'confirming' \| 'confirmed'` | `'idle'` | Confirmation phase for loading/success states. |
| `reasoning` | `string[]` | — | Reasoning lines shown below the recommendation. |
| `summary` | `string` | — | Summary text describing the recommendation. |
| `confirmedLabel` | `string` | — | What was confirmed (confirmed mode). |

### Panel Alert

<a id="panel-alert"></a>
**Import:** `import { PanelAlert } from '@navanta-ai/design-system'`

A colour-coded alert block for detail panels, with an icon, title, and description.

```tsx
import { PanelAlert } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <PanelAlert
      type="warning"
      title="Shipment delayed"
      description="Carrier reported a weather hold in transit."
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'danger' \| 'warning' \| 'info' \| 'success' \| 'cancelled'` | — | Severity, which drives colour and icon. |
| `title` | `string` | — | Alert title. |
| `description` | `string` | — | Description text below the title. |

**Interactive knobs** (playground-configurable): `type`

---

## Layout

### Breadcrumbs

<a id="breadcrumbs"></a>
**Import:** `import { Breadcrumbs } from '@navanta-ai/design-system'`

Displays the path to the current resource using a hierarchy of links.

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | — | Array of items with label, href, and onClick handler. |
| `maxItems` | `number` | — | Maximum number of items to show before collapsing inner items with ellipsis. |
| `separator` | `ReactNode` | — | Custom separator element. |

**Interactive knobs** (playground-configurable): `maxItems`

### Page Heading

<a id="page-heading"></a>
**Import:** `import { PageHeading } from '@navanta-ai/design-system'`

A page header with the large Christy AI star (single four-point spark, AiStar variant="large"), a neutral title, and a subtitle. Used at the top of a view.

```tsx
import { PageHeading } from '@navanta-ai/design-system'

export default function Example() {
  return <PageHeading title="Order Dashboard" subtitle="Track shipments and resolve claims in one place" />
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Page title (neutral text-primary). |
| `subtitle` | `string` | — | Subtitle below the title (neutral text-secondary). |

**Interactive knobs** (playground-configurable): `title`, `subtitle`

### Side Navigation

<a id="side-nav"></a>
**Import:** `import { SideNav } from '@navanta-ai/design-system'`

The standard portal side navigation (from the HMTX portal): a 48px collapsed icon rail with tooltips that is always visible, plus a 256px expanded panel that slides over it with a backdrop. Grouped sections with uppercase labels, Phosphor icons (bold at rest, fill when active), a settings gear, and a user block that anchors a profile menu.

```tsx
import { SideNav } from '@navanta-ai/design-system'
import { SquaresFour, Package } from '@phosphor-icons/react'
import * as React from 'react'

export default function Example() {
  const [activeKey, setActiveKey] = React.useState('dashboard')
  return (
    <SideNav
      sections={[
        {
          label: 'Core Operations',
          items: [
            { key: 'dashboard', label: 'Dashboard', icon: SquaresFour },
            { key: 'orders', label: 'Order Tracking', icon: Package, href: '/orders' },
          ],
        },
      ]}
      activeKey={activeKey}
      onNavigate={(item) => setActiveKey(item.key)}
      user={{ name: 'John Smith', description: 'Portal Admin', initials: 'JS' }}
      onUserClick={(anchor) => {/* open profile dropdown */}}
      onSettingsClick={() => {/* go to account settings */}}
    />
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sections` | `SideNavSection[]` | — | Grouped nav items: { label?, items: { key, label, icon, href? }[] }. Icons are Phosphor components (rendered bold; fill when active). |
| `activeKey` | `string` | — | key of the active item — gets the active fill and icon treatment. |
| `onNavigate` | `(item: SideNavItem) => void` | — | Called on item click (also collapses the expanded panel). |
| `expanded` | `boolean` | — | Controlled expanded state; pair with onExpandedChange. Omit for uncontrolled (defaultExpanded). |
| `defaultExpanded` | `boolean` | `false` | Uncontrolled initial expanded state. |
| `onExpandedChange` | `(expanded: boolean) => void` | — | Fires when the panel expands/collapses. |
| `logo` | `React.ReactNode` | — | Expanded-panel logo (full wordmark). |
| `logoCollapsed` | `React.ReactNode` | — | Rail logo (monogram). |
| `user` | `SideNavUser` | — | { name, description?, initials?, avatarSrc?, color? } — renders the bottom user block. |
| `onUserClick` | `(anchor: 'rail' \| 'panel') => void` | — | User block click — anchor tells which surface to anchor a profile dropdown to. |
| `onSettingsClick` | `() => void` | — | Renders the gear button on the rail when provided. |
| `overlayIn` | `'viewport' \| 'container'` | `'viewport'` | Whether the expanded panel + backdrop overlay the viewport (fixed) or the nearest positioned ancestor (absolute). |

**Interactive knobs** (playground-configurable): `expanded`, `user`, `settings`

### Detail Panel

<a id="detail-panel"></a>
**Import:** `import { DetailPanelShell } from '@navanta-ai/design-system'`

A slide-out right-side panel (drawer) with a header, optional actions and status row, scrollable content, and a sticky footer. Compose panel parts inside it.

```tsx
import { DetailPanelShell, PanelInfoGrid, Button } from '@navanta-ai/design-system'
import * as React from 'react'

export default function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>View order</Button>
      <DetailPanelShell
        open={open}
        onClose={() => setOpen(false)}
        title="ORD-1847"
        subtitle="Delivery Tracking · $4,980.00"
      >
        <PanelInfoGrid title="Order details" rows={[{ label: 'Carrier', value: 'FedEx' }]} />
      </DetailPanelShell>
    </>
  )
}
```

**Props**

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Controls panel visibility. |
| `onClose` | `() => void` | — | Called on close button or backdrop click. |
| `title` | `string` | — | Panel header title. |
| `subtitle` | `string` | — | Subtitle line below the title. |
| `externalHref` | `string` | — | Shows an external-link icon in the header. |
| `width` | `number` | `400` | Panel width in px. |
| `actions` | `ReactNode` | — | Action buttons rendered below the header. |
| `statusRow` | `ReactNode` | — | Compact status row below the actions. |
| `children` | `ReactNode` | — | Main scrollable content. |
| `footer` | `ReactNode` | — | Sticky footer (e.g. a confirm button). |

**Interactive knobs** (playground-configurable): `width`

---

---

## Steppers, progress dots and the master/detail list

Added for the client portal, which hand-built each of these. Category in brackets.

### Step Dots

<a id="step-dots"></a>
**Import:** `import { StepDots } from '@navanta-ai/design-system'` (Feedback)

How far along a run of steps is, as a row of dots: every step reached (the current one included) is a filled success dot, every step still ahead a 1.5px outline. 8px dots, 3px apart. Colour is never the only signal — filled vs outlined carries it.

```tsx
<span className="flex flex-col items-start" style={{ gap: 4 }}>
  <StepDots count={5} reached={2} />
  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Shipped · lands 4 Nov</span>
</span>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | — | How many steps — one dot each. |
| `reached` | `number` | — | Index of the step reached; every step up to and including it is filled. `-1` for none. |
| `size` | `number` | `8` | Dot diameter (px). |
| `label` | `string` | — | With it the dots are one `role="img"` with this name; without it they are `aria-hidden` and the caller's caption carries the meaning. |

Theme hooks: `--step-dots-reached-color` (default `#008234`), `--step-dots-ahead-color` (default `--text-secondary`).

### Status Stepper

<a id="status-stepper"></a>
**Import:** `import { StatusStepper, type StatusStepperStep } from '@navanta-ai/design-system'` (Data Display)

Where a tracked thing has got to, as a card: a heading (icon + title + "N Items"), then 44px nodes — filled green with a check when `completed`, a blue ring when `active` and a red ring on `error` (each with the step's `count` inside), a hairline ring when `pending` — joined by connectors drawn behind the circles: green where the left step is complete, blue where both ends are reached but the left is still running, dashed grey into anything pending. Labels are anchored (first hangs right, last hangs left, the rest centred) so any length stays in the card; every column reserves a second line when any step has a date.

```tsx
<StatusStepper
  title="PO Status"
  icon={Receipt}
  totalItems={lines.length}
  steps={[
    { label: 'Raised', status: 'completed', date: '2 Sep' },
    { label: 'Confirmed', status: 'active', count: 4, date: '3 Sep' },
    { label: 'Delivered', status: 'pending' },
  ]}
>
  <PanelAlert … /> {/* optional footer; supplies its own bottom edge */}
</StatusStepper>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `StatusStepperStep[]` | — | `{ label, status: 'completed' \| 'active' \| 'error' \| 'pending', date?, count? }`, first to last. |
| `totalItems` | `number` | — | Shown beside the title as "N Item" / "N Items". |
| `title` | `string` | `'Order Status'` | Card heading. |
| `icon` | Phosphor icon | — | Duotone icon before the title. |
| `children` | `ReactNode` | — | Footer content under the steps. |
| `className` | `string` | — | Extra class on the card. |

Accessibility: the steps are an `<ol>` named by the title; each step reads its status ("Packed, in progress"), the active one has `aria-current="step"`, and the drawing is `aria-hidden`.

### Number Stepper

<a id="number-stepper"></a>
**Import:** `import { NumberStepper } from '@navanta-ai/design-system'` (Forms)

A minus · value · plus field, 28px high with an 8px radius: 28px buttons divided off by hairlines and a 56px centred tabular-number field. The text stays the person's own while they type; the buttons and ArrowUp / ArrowDown move it by `step`, held to `minimum`–`maximum` (a step under 1 formats to one decimal). An empty field means no value; a press on it starts from `startValue`. The buttons keep focus in the field, and the whole control shows one focus ring.

```tsx
const [weeks, setWeeks] = useState('4')
<NumberStepper value={weeks} onChange={setWeeks} step={1} minimum={0} maximum={52} unitSuffix="wks" label="Target weeks of supply" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The field text; empty means no value. |
| `onChange` | `(value: string) => void` | — | Typed text, or a step formatted to the step's decimals. |
| `step` | `number` | — | How far a press moves the value. |
| `minimum` / `maximum` | `number` | — | Bounds; the minus / plus button disables at its bound. |
| `label` | `string` | — | The field's accessible name; buttons read "Less · label" / "More · label". |
| `unitSuffix` | `string` | — | Unit after the control. |
| `startValue` | `number` | `minimum` | Where a press on an empty field starts. |
| `isDisabled` | `boolean` | `false` | Disables the field and buttons. |
| `className` | `string` | — | Extra class on the wrapper. |

Theme hooks: `--number-stepper-focus-border` (`#18181b`), `--number-stepper-focus-ring` (`rgba(24,24,27,0.12)`), `--number-stepper-button-hover` (`rgba(24,24,27,0.06)`).

### Selectable List

<a id="selectable-list"></a>
**Import:** `import { SelectableList, SelectableListItem } from '@navanta-ai/design-system'` (Data Display)

A master/detail list pane: each row a button with a name over a muted line and trailing pills, the selected one filled and marked `aria-current="true"`. ArrowUp / ArrowDown (Home / End) move focus between rows, Enter / Space selects, every row stays in the Tab order. Rows scroll inside `maxHeight`; `footer` adds a muted count line under them.

```tsx
<nav aria-label="SKUs">
  <SelectableList selectedId={selectedSkuId} onSelect={setSelectedSkuId} footer={`First ${skus.length} of ${total} — search to narrow`}>
    {skus.map((sku) => (
      <SelectableListItem key={sku.id} itemId={sku.id} primary={sku.code} secondary={sku.context} trailing={<Pill size="sm" variant="warning">Short</Pill>} />
    ))}
  </SelectableList>
</nav>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedId` | `string \| null` | — | The selected item's `itemId`. |
| `onSelect` | `(itemId: string) => void` | — | Click, Enter or Space on a row. |
| `appearance` | `'divided' \| 'inset'` | `'divided'` | `divided`: full-width 10/14px rows on a hairline, soft blue selected fill. `inset`: 8px rounded rows in a 6px-padded body, quiet hover, the selected row filled on a 1px ring with a 180ms fade (none under reduced motion). |
| `maxHeight` | `number \| string` | `640` | Scroll height; `'none'` lets it grow. |
| `footer` | `ReactNode` | — | Muted line under the list. |
| `shouldDeferSelection` | `boolean` | `false` | Shows the new selection at once and runs `onSelect` as a React transition. |
| `SelectableListItem` | component | — | `itemId`, `primary`, `secondary?`, `leading?`, `trailing?`, `primaryColor?`, `isPrimaryEmphasized?` (600 weight); other button attributes pass through. |

Theme hook: `--selectable-list-selected-background` (default `rgba(47,91,211,0.08)`).

## Charts — `@navanta-ai/design-system/charts`

A recharts-based chart family in its **own entry point**, so an app that never draws a chart never
loads recharts. `recharts` (`^3.8.1`) is an **optional peer dependency** — install it in the app
that imports this entry. The SVG `BarChart` / `LineChart` / `StackedBarChart` above are unchanged.

```bash
npm install recharts@^3.8.1
```

```ts
import { ChartBar, ChartLine, ChartComposed, ChartColor } from '@navanta-ai/design-system/charts'
```

Defaults reproduce the portal's chart look: 11px ticks in `ChartColor.AxisText`, a
`ChartColor.AxisLine` baseline, horizontal `ChartColor.Grid` lines, bars with 2px top corners and a
40px maximum width, no entry animation, and the light tooltip card. Colours are `--chart-*` tokens
(light and dark) exposed as `ChartColor`. Charts are keyboard-operable as in the portal today:
the SVG is focusable (`role="application"`, `tabIndex=0`) and the arrow keys move the tooltip. It is
named by a visually hidden `title` (`aria-labelledby`) and described by a visually hidden
`description` (`aria-describedby`).

### Shared props (`ChartFrameProps<Row>`)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly Row[]` | — | One row per category, in axis order. |
| `categoryKey` | `keyof Row` | — | The row field naming each category (x axis). |
| `title` | `string` | — | Accessible name. |
| `description` | `string` | — | Accessible description (visually hidden). |
| `height` | `number \| string` | `220` | Pixels, or a CSS length such as `'100%'` to fill a sized parent. |
| `margin` | `ChartMargin` | `{ top: 8, right: 8, bottom: 0, left: 0 }` | Space around the plot; merged over the default. |
| `showGrid` | `boolean` | `true` | Horizontal grid lines. |
| `categoryAxis` | `ChartCategoryAxis` | — | `interval`, `tickFormatter`, `renderTick` (e.g. `ChartTwoLineTick`), `height`, `tickMargin`, `tickFontSize` (11), `tickColor`, `showAxisLine` (true). |
| `valueAxis` | `ChartValueAxis` | — | `domain`, `ticks`, `tickFormatter`, `width`, `allowDecimals`, `tickFontSize` (11), `tickColor`, `showAxisLine` (false). |
| `tooltip` | `ChartTooltipOptions<Row> \| false` | light tooltip | `variant` (`Light` \| `Dark`), `cursor` (`Band` \| `Line` \| `DashedLine` \| `None`), `cursorColor`, `formatTitle(context)`, `formatEntry(entry)`, `isEntryShown(entry)`, `showSwatches`, `renderContent(context)`. |
| `referenceLines` | `ChartReferenceLine[]` | — | `{ value }` (horizontal) or `{ category }` (vertical); `color` (`ChartColor.Reference`), `dashPattern` (`'4 4'`), `label { text, position, color, fontSize }`, `renderLabel(viewBox)`, `showValueInAxisGutter` (value printed colour-matched in the axis gutter, nudged clear of its neighbours). |
| `referenceAreas` | `ChartReferenceArea[]` | — | `fromCategory`/`toCategory` and/or `fromValue`/`toValue`; `fill`, `fillOpacity`, `extendsDomain`, `renderLabel(viewBox)`. |
| `isAnimated` | `boolean` | `false` | Animates the series in; honours `prefers-reduced-motion`. |
| `className` | `string` | — | On the sized wrapper. |

### ChartBar

One series, grouped series, or stacked series (series sharing a `stackId`). Default cursor: `Band`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `series` | `ChartBarSeries<Row>[]` | — | `dataKey`, `name`, `fill` (colour or `{ pattern: ChartPattern.DiagonalHatch, color }`), `pointFill(row, index)` (per-bar fill), `stackId`, `radius` (2), `maxBarSize` (40; `null` = none), `barSize`, `valueLabel { format, color, fontWeight, fontSize }`. |
| `barGap` | `number` | `4` | Space between bars of one category. |
| `barCategoryGap` | `number \| string` | `'10%'` | Space between categories. |

### ChartLine

Default cursor: a thin `Line`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `series` | `ChartLineSeries<Row>[]` | — | `dataKey`, `name`, `color`, `curve` (`Linear` \| `Monotone`), `strokeWidth` (2), `dot` (`Filled` \| `Hollow` \| `None`), `dotRadius` (3), `activeDotRadius`, `connectNulls` (false). |

### ChartComposed

Bars and lines on one plot. Default cursor: `DashedLine`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `series` | `ChartComposedSeries<Row>[]` | — | `{ kind: ChartSeriesKind.Bar, …ChartBarSeries }` or `{ kind: ChartSeriesKind.Line, …ChartLineSeries }`; later series paint on top. |
| `barGap` / `barCategoryGap` | as `ChartBar` | | |

### Building blocks

| Export | Use |
| --- | --- |
| `ChartLegend` | HTML key beside a chart: `items[{ key, label, fill, shape }]` (`Square` or `Line`; a pattern fill draws its texture), `swatchSize` (10), `itemGap` (14), `justify`. |
| `ChartTooltipCard` | The tooltip shell (`variant`) to wrap custom `renderContent`. |
| `ChartTwoLineTick` | A category over a short explanation (`primaryLabel`, `secondaryLabel`, colours); give the axis `height: 40`. |
| `ChartReferencePill` | A rounded pill on a dashed stem above a vertical reference line (e.g. "Now · 31 Oct"); needs top margin. |
| `ChartReferenceCaption` | A caption above a reference area (`align` `Start` \| `Middle`); needs top margin. |
| `ChartColor`, `CHART_SERIES_PALETTE` | Token-backed colours; series without a colour take the palette in order (Blue, Sky, Iris, IrisLight, Orange, Amber). |

---

## Store planner kit — new components

Added for the client portal's store planner screens, which hand-built each of these; every default reproduces the portal's rendering (pixel-compared in the portal page). Category in brackets.

[Tone Icon](#tone-icon) · [Text Link Button](#text-link-button) · [Form Field](#form-field) · [Bulk Action Bar](#bulk-action-bar) · [Pick Select](#pick-select) · [Applied Filter Bar](#applied-filter-bar) · [Swap Button](#swap-button) · [Two Pane Layout](#two-pane-layout) · [Spec Card](#spec-card) · [KPI Figure Tile](#kpi-figure-tile) · [Settings Card](#settings-card) · [Menu Item](#menu-item)

### Tone Icon

<a id="tone-icon"></a>
**Import:** `import { ToneIcon, ToneIconTile } from '@navanta-ai/design-system'` (Data Display)

A Phosphor glyph in colour: its duotone body in a light-to-deep gloss of three hues at full strength, its outline in a deep shade of the last, a faint drop shadow, no tile. `ToneIconTile` centres one (16px) on a round 32px `--muted` tile. Decorative (`aria-hidden`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | Phosphor `Icon` | — | Drawn with its duotone weight. |
| `tone` | `'iris' \| 'rose' \| 'blue' \| 'amber' \| 'green'` | — | iris pink→violet, rose amber→rose, blue mint→sky, amber lemon→orange, green lime→green. |
| `size` | `number` | `18` | Glyph size. `ToneIconTile`: `size` (tile, 32) and `iconSize` (16). |

### Text Link Button

<a id="text-link-button"></a>
**Import:** `import { TextLinkButton } from '@navanta-ai/design-system'` (Forms)

A `<button>` that reads as a link: `--text-link` text, no box, underline on hover, one truncated line by default (`max-width: 100%`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` / `weight` | `number` | `14` / `500` | Font size and weight. |
| `isTruncated` | `boolean` | `true` | Cut with "…"; pass `title` for the whole text. |
| `focusIndicator` | `'underline' \| 'outline'` | `'underline'` | Keyboard focus underlines (no ring), or shows the browser's outline. |

### Form Field

<a id="form-field"></a>
**Import:** `import { FormField } from '@navanta-ai/design-system'` (Forms)

A control with its name: the label 12/18/400 in `--text-secondary`, over the control (4px) or before it (`orientation="horizontal"`, 8px, centred). `isRequired` adds a red `*` (`--form-field-required-color`, `#b91c1c`). Without `htmlFor` a vertical field is a wrapping `<label>` (or a `<div>` with `isLabelWrapper={false}`); with `htmlFor` the label is `<label htmlFor>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | The name. |
| `children` | `ReactNode` | — | The control. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | |
| `isRequired` | `boolean` | `false` | Red `*` after the label. |
| `htmlFor` | `string` | — | The control's id. |
| `isLabelWrapper` | `boolean` | `true` | Vertical, no `htmlFor`: `<label>` or `<div>`. |

### Bulk Action Bar

<a id="bulk-action-bar"></a>
**Import:** `import { BulkActionBar } from '@navanta-ai/design-system'` (Data Display)

For `DataTable`'s `renderBulkBar`: the selection's count (14/500, tabular) left; a ghost small "Clear" and the actions right; 8/12px padding on `--surface-grey`, a `--border` hairline under it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedLabel` | `ReactNode` | — | "3 selected · 120 units". |
| `onClear` | `() => void` | — | Given, the Clear button shows. |
| `clearLabel` | `string` | `'Clear'` | |
| `children` | `ReactNode` | — | The actions. |

### Pick Select

<a id="pick-select"></a>
**Import:** `import { PickSelect } from '@navanta-ai/design-system'` (Forms)

A single-pick `Select` (md trigger, `w-auto`) over a multi-value filter: "All …" when none is picked, the value when one is, "N …" (a disabled row) when several were picked elsewhere. Choosing an option picks it alone; the first clears.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name. |
| `everyOptionLabel` / `severalPickedLabel` | `string` / `(count) => string` | — | |
| `options` | `PickSelectOption<Value>[]` | — | `value`, `label`, `icon?`. |
| `picked` / `onPickedChange` | `Value[]` / `(Value[]) => void` | — | Controlled. |
| `minWidth` | `number` | — | Trigger minimum width. |

### Applied Filter Bar

<a id="applied-filter-bar"></a>
**Import:** `import { AppliedFilterBar } from '@navanta-ai/design-system'` (Data Display)

The filters on, in a band (`role="group"`, name it with `aria-label`); nothing renders with no chips. `'default'` is TableShell's band markup (6px-radius white chips, "Filtered by:", link "Clear All"). `'pill'`: 10/16/12px padding over a `--border-light` hairline, 13/500 "Filtered by", 28px full-round chips (max 280px, `--surface-grey`, `--border`) split into an open part (12/500, truncating) and a 26px cross, each with a `--muted` hover, then a ghost small "Clear all".

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `chips` | `AppliedFilterChip[]` | — | `id`, `label`, `onRemove`, `removeLabel?` ("Remove <label>"); pill: `onOpen?`, `openTitle?`, `openButtonProps?` (e.g. a `data-*` marker). |
| `onClearAll` | `() => void` | — | |
| `appearance` | `'default' \| 'pill'` | `'default'` | |
| `label` / `clearAllLabel` | `string` | per appearance | |

### Swap Button

<a id="swap-button"></a>
**Import:** `import { SwapButton } from '@navanta-ai/design-system'` (Forms)

30px round white button (`--border`, `0 1px 3px` shadow, `--text-secondary` arrows; hover `--input` edge and primary arrows). Disabled: solid grey (`--muted` fill, `#a1a1ab` arrows, `--swap-button-disabled-color`), tooltip gives the reason. A click turns the arrows half a turn (480ms, `cubic-bezier(0.45,0,0.25,1)`; none under reduced motion) and runs `onSwap` two frames later. `'edge'`: absolute, 13px down, centred 8px past the holding card's right edge; hidden under 1100px and while a TwoPaneLayout list is folded.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `canSwap` | `boolean` | — | |
| `onSwap` | `() => void` | — | |
| `label` / `disabledReason` | `string` | — | Accessible name + tooltip / disabled tooltip. |
| `placement` | `'edge' \| 'inline'` | `'edge'` | |

### Two Pane Layout

<a id="two-pane-layout"></a>
**Import:** `import { TwoPaneLayout, TwoPaneListBody, TwoPaneCard } from '@navanta-ai/design-system'` (Layout)

A grid of a sticky list card (`<nav>`, 300px, `top: 24px`, `calc(100vh - 96px)` high, 12px radius, soft two-layer shadow) and a detail column (`<section>`, 16px gaps, `isolation: isolate`). Folding: the column closes to 0 (0.24s), the card fades and moves 16px left and goes `inert`/`aria-hidden`. Under 1100px: one column, the list static at 420px, a folded list not drawn. `TwoPaneListBody` is the scrolling body (6px padding, 1px gaps); `TwoPaneCard` a detail card.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `list` / `listLabel` | `ReactNode` / `string` | — | |
| `detail` / `detailLabel` | `ReactNode` / `string` | — | |
| `isListOpen` | `boolean` | `true` | |
| `swap` | `ReactNode` | — | A `SwapButton` (edge). |
| `listWidth` / `stickyTop` | `number` | `300` / `24` | |
| `listHeight` | `string` | `'calc(100vh - 48px - 48px)'` | |

### Spec Card

<a id="spec-card"></a>
**Import:** `import { SpecCard, SpecList } from '@navanta-ai/design-system'` (Data Display)

`SpecCard`: lead · title (14/600) + tag · truncated 12px subtitle, then the body, 10px apart. `SpecList`: a `<dl>` grid (`auto 1fr`, gaps 4/12, 12px tabular), labels `--text-secondary`, values 500 `--text-primary`; null values are left out; `isRuledAbove` adds 10px and an `--input` hairline above.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lead` / `title` / `tag` / `subtitle` / `children` | `ReactNode` | — | SpecCard. |
| `rows` | `[label, value \| null][]` | — | SpecList; labels unique. |
| `isRuledAbove` | `boolean` | `false` | SpecList. |

### KPI Figure Tile

<a id="kpi-figure-tile"></a>
**Import:** `import { KpiFigureTile } from '@navanta-ai/design-system'` (Data Display)

A 16px-padded tile, 12px radius, `--input` edge, 8px gaps: label 13/600, figure 24/600 tabular, foot 12px (label and foot truncate, whole on hover). `isLead`: iris edge and a 160° iris wash. `onOpen`: `role="button"` named "label: value", Enter/Space, pointer, hover shadow `0 1px 4px`, 2px focus ring offset 2. `isLoading`: "…", no foot, `aria-busy`, no action.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` / `value` / `foot` | `string` | — | |
| `tone` | `'neutral' \| 'positive' \| 'warning'` | `'neutral'` | Primary / `--text-success-vivid` (#10b981) / `--text-warning-dark` (#92400e). |
| `isLead` | `boolean` | `false` | |
| `onOpen` | `() => void` | — | |
| `isLoading` | `boolean` | `false` | |

### Settings Card

<a id="settings-card"></a>
**Import:** `import { SettingsCard, SettingsRow, ValueChip } from '@navanta-ai/design-system'` (Data Display)

`SettingsCard`: a `<section>` (12px radius, `--border` edge, no shadow); header 12/14px padding: icon, `<h3>` 14/600/22 over a 12/18 subtitle, `action` at the right; rows; optional `footer` note on a grey band. `SettingsRow`: min 52px, 0/14px padding, 16px gaps: 230px name (14px), description (12/18, secondary), controls (12px apart). `ValueChip`: 32px, min 78px, 8px radius, 13px tabular.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` / `title` / `subtitle` / `action` / `footer` | `ReactNode` | — | SettingsCard. |
| `name` / `description` / `children` | `ReactNode` | — | SettingsRow. |

Theme hooks: `--settings-card-text-color` (#181a1b), `--settings-card-secondary-text-color` (#52525c), `--settings-card-footer-text-color` (#a1a1ab), `--settings-card-hairline-color` (#f1f3f5), `--settings-card-border-color` (#e4e4e7), `--settings-card-quiet-background` (#fafafa).

### Menu Item

<a id="menu-item"></a>
**Import:** `import { MenuItem, MenuItemRadio, MenuSeparator } from '@navanta-ai/design-system'` (Feedback)

Rows for a `role="menu"` panel. Full-width buttons, 6px radius, 150ms colour transition. `'default'`: lead · title (14px, 1.5) over description (12/500, 1.5), centred, 10px gaps, 6/8px padding, hover `--sidebar-hover-bg`; a selected radio shows a 14px bold check at the end in iris 700. `'option'`: a 16×20 check column, title 14/20 over description 12/16 (1px apart), top-aligned, 8px gaps, 6/10px padding, pointer, hover `--surface-hover`; the check in `--text-primary`. `MenuSeparator`: 1px `--border`, 6px above and below, `role="separator"`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` / `leading` / `trailing` | `ReactNode` | — | |
| `appearance` | `'default' \| 'option'` | `'default'` | |
| `isSelected` | `boolean` | — | `MenuItemRadio`: `aria-checked` + check. |

## Store planner kit — parameters added to existing components

Every parameter below is optional and defaults to the component's existing look.

| Component | Parameter | Type | Default | What it does |
| --- | --- | --- | --- | --- |
| `SelectableListItem` | `hasTabularFigures` | `boolean` | `true` | Both lines in tabular figures; `false` keeps proportional figures. |
| `SelectableListItem` | `serialNumber` | `number` | — | The row's place: a muted 12px numeral in a 22px column before `leading`. |
| `SelectableListItem` | `details` / `detailsLabel` | `ReactNode` / `string` | — / `'Details'` | Info button at the row end opening a 300px popover beside the row (portalled, held 8px inside the window, fade-up, closes on Escape / outside press / page scroll; focus returns to the button). |
| `SelectTrigger` | `appearance` | `'field' \| 'heading' \| 'quiet'` | `'field'` | `heading`: the value as a 14/600 heading with no box, soft fill on hover/open, chevron after the words at 0.6 (pull back with `-ml-1.5` to align the words). `quiet`: 12px secondary text, no box, 26px tall (a sort menu). |
| `SelectTrigger` | `leadingIcon` | `ReactNode` | — | Fixed icon before the content, 7px from it, in `--text-secondary`. |
| `Pill` | `variant` | adds `'success'` | `'neutral'` | Green 50 / 800 pair. |
| `Pill` | `shape` | `'rounded' \| 'full'` | `'rounded'` | Capsule ends (at `sm`: 1px pad around an 18px line, still 20px tall). |
| `Pill` | `fill` | `'soft' \| 'light'` | `'soft'` | Lighter tint of the same hue (`--pill-<variant>-bg-light`). |
| `Popover` | `padding` / `zIndex` | `number` | `8` / `50` | Panel padding and stacking order. |
| `Popover` | `withinPortal` | `boolean` | `false` | Renders the panel into `document.body`. |
| `Popover` | `viewportPadding` | `number` | — | Keeps a `viewportPosition` panel this far inside the window. |
| `Popover` | `shouldCloseOnScroll` | `boolean` | `false` | Closes when anything outside the panel scrolls. |
| `Popover` | `enterAnimation` | `'none' \| 'fade-up'` | `'none'` | Rises 8px as it fades in (0.14s; none under reduced motion). |
| `Popover` | `initialFocus` | `'first-focusable' \| 'panel'` | `'first-focusable'` | What takes focus on open. |
| `KpiStatCard` / `KpiBreakdownCard` | `valueUnit` | `string` | — | A unit after the figure (14/22/500 muted, baseline, 6px gap). Default density. |
| `KpiStatCard` / `KpiBreakdownCard` | `valueNextColor` | `string` | `var(--text-accent)` | Colour of `valueNext`. |
| `KpiStatCard` / `KpiBreakdownCard` | `nextCaption` / `headerAside` / `valueSlot` | `string` / `ReactNode` / `ReactNode` | — | Compact density: caption under a value → next pair; content at the label row's end; content in place of the value (row ≥ 28px). Compact text now reads `--text-primary` / `--text-secondary`. |
| `KpiGrid` | `columns` | `number \| { base?, sm?, md?, lg?, xl? }` | `4` | A count per breakpoint sets the layout exactly. |
| `Card` | `radius` | `'lg' \| 'xl'` | `'xl'` | 8px or 12px corners. |
| `Card` | `padding` | adds `number` | `'default'` | A px padding on all four sides; sections add no inset, flush content bleeds over it. |
| `NumberStepper` | `valuePrefix`, `inputWidth`, `height`, `stepGlyphSize`, `decimalPlaces` | `string`, `number`… | —, `56`, `28`, `11`, derived | Prefix before a left-aligned value; field width; control height; glyph size; step formatting. |
| `NumberStepper` | `decreaseLabel` / `increaseLabel` | `string` | `'Less · <label>'` / `'More · <label>'` | Button names. |
| `NumberStepper` | `onFieldKeyDown`, `isInvalid`, `autoFocus`, `isFittingContainer` | | —, `false`, `false`, `false` | Field key hook (before arrow stepping), `aria-invalid`, focus on mount, shrink-to-fit. |
| `SideNav` | `railLabels` | `'none' \| 'words'` | `'none'` | One word under each rail icon (`item.railWord`, else `label`); rail 72px, buttons 56px wide. |
| `SideNavItem` | `badge` / `railWord` | `number` / `string` | — | A count on the icon (above 0; `--side-nav-badge-background` / `-foreground`); the rail word. |
| `SideNav` | (markup) | | | Rail and panel carry `data-side-nav="rail"` / `"panel"` as styling hooks. |
| `Avatar` | `appearance` | `'flat' \| 'plate'` | `'flat'` | Glass-plate finish. |
| `Avatar` | `tone` | `{ background, foreground }` | — | Disc fill and initials colour. |
| `Button` | `size` | adds `'icon-sm'` | `'md'` | 28px square icon-only button. |
| `Popover` | `initialFocus` | adds `'none'` | `'first-focusable'` | Focus stays where it is (a field inside with `autoFocus` keeps it). |
| `Popover` | `borderColor` | `string` | `--border-default` | Panel border colour. |
| `Popover` | `dismissExemptSelector` | `string` | `'[role="listbox"],[role="menu"],[role="dialog"]'` | Presses outside the panel inside a match do not close it; `'[role="listbox"]'` lets a press elsewhere in a surrounding dialog close it. |
| `NumberStepper` | `isSnappedToStep` | `boolean` | `false` | A press (or arrow key) moves to the next multiple of `step`, so a value off the grid lands back on it. |
| `NumberStepper` | `isValueAccepted` | `boolean` | not given | When given, − and + disable at a bound only while it is `true`, so a value typed past a bound (or rejected by the caller's rule) can still be stepped back. Not given: they disable at a bound as before. |

## Store planner kit — pickers, editors, windows and bands

Built on the kit above and the parameters added to existing components; every default reproduces the client portal's rendering (swapped into the live portal page and pixel-compared).

[Pick Popover](#pick-popover) · [Editable Figure](#editable-figure) · [Filter Builder Window](#filter-builder-window) · [AI Recommendation Band](#ai-recommendation-band)

### Pick Popover

<a id="pick-popover"></a>
**Import:** `import { PickPopover } from '@navanta-ai/design-system'` (Forms)

A 320×48 bordered box (10px radius, `--border`) naming the current choice — the caller's mark and two lines, then a 14px chevron — opening a `Popover` (start-aligned) with a 360px, max 420px panel: a search field (14px, magnifier, `--border` rule under it) over a `role="listbox"` of options (10px gaps, 6/8px padding, 6px radius, `--surface-hover` on hover; 14/500 label over 12px caption, a 14px `--text-link` check on the current one); "No … matches" when the search finds none. Hover (not open, not focused): `--input` edge and a `0 1px 3px` shadow; open or focused: `--text-primary` edge and a 3px 10% ring (outline reset `!important`); press: scale 0.985 (none under reduced motion). Fewer than two options: a static box, no chevron.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | The box's content. |
| `options` | `PickPopoverOption[]` | — | `value`, `label`, `caption?`, `leading?`. |
| `value` / `onPick` | `string` / `(value) => void` | — | The current option; called only for a different one. |
| `label` | `string` | — | Box tooltip and panel name. |
| `searchLabel` / `listLabel` / `noMatchLabel` | `string` | — | |
| `isStatic` | `boolean` | `options.length < 2` | |

### Editable Figure

<a id="editable-figure"></a>
**Import:** `import { EditableFigure } from '@navanta-ai/design-system'` (Forms)

The figure (14px tabular, 600 once adjusted or in danger, `--pill-danger-fg` in danger) and a 13px pencil in a 6px-radius button that takes an `--input` edge on a white fill when hovered or open, over a 12px note. A press opens a controlled `Popover` (portalled, 280px, 10px radius, `--border` edge, `--shadow-dropdown`, no padding, z 110) 6px under the figure, its left edge kept 296px from the window's right; it follows the figure on scroll and resize. Three parts: heading (13/600 title, 12px "Adjusted … · original …" / "Original … · not adjusted"; 10/14px padding); fields (12/14px, 8px gaps: a 32px `NumberStepper` with a 64px field, 12px glyphs, snapped steps and autofocus, "Use original …" in 13px link text once moved; `fieldBeforeReason`; "Reason" + `Select` (+ "Say why" `Input` for the other reason) unless returning to the original; a 12px hint, `#dc2626` with the range or the broken rule when invalid); footer (10/14px on `--surface-grey`, Cancel · Apply small buttons). Opening one closes any other.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` / `value` / `originalValue` / `note` | `string` / `number` / `number` / `ReactNode` | — | |
| `spec` | `EditableFigureSpec` | — | `figureName`, `decimalPlaces`, `minimum`, `maximum`, `formatValue`, `step?`, `validate?`. |
| `hint` | `string \| (value) => string` | — | |
| `reasons` / `otherReason` / `backToOriginalReason` | `string[]` / `string` / `string` | — / `'Other'` / `'Back to the original'` | |
| `onApply` | `(value \| null, reason) => void` | — | `null`: back to the original. |
| `isDanger` | `boolean` | `false` | |
| `fieldBeforeReason` / `onOpen` / `className` | | — | |

Theme hook: `--editable-figure-error-color` (`#dc2626`).

### Filter Builder Window

<a id="filter-builder-window"></a>
**Import:** `import { FilterBuilderWindow, FILTER_COMPARISON } from '@navanta-ai/design-system'` (Forms)

A non-modal `role="dialog"` portalled to `document.body`: fixed, `min(560px, 100vw − 16px)`, `--input` edge, 16px radius, `--shadow-modal`, z 70, rising 8px as it fades in (0.22s; none under reduced motion), its height capped to the window. Heading (44px, 0/8/0/10px, `--border` rule): grip, 16px duotone funnel, 14/600 title, the loaded saved filter (13px secondary, max 180px) with a warning `Pill` "Edited"; a 28px "Saved" menu button (count badge) opening a 320px list (name over description, a check or "Edited" on the loaded one, a 26px bin on hover); a ghost "Clear all"; a 28px close. Body (14/16px, 10px gaps, scrolls): two pane pickers (13/500 name, 12px note, full-width md `Select`) with a 32px outline switch between, a full-bleed rule; "Where" (+ "Every filter must hold"); with no rows, 28px dashed full-round quick chips; rows on `--surface-grey` (8px radius and padding): field `Select` (150px, grouped, figures last), comparison (124px), value multi-`Select` or a number `Input`, a 28px bin. Two or more rows: 40px indent, a 1px `--input` line from the first row's middle to the last's, a 24px branch to each row, "And" pills on the line. Footer (min 56px, white, `--border` rule): primary "Add filter", outline "Update" (when the loaded filter is edited), ghost "Save filter" / "Save as new" (the name field with Cancel · Save in its place while naming), and the AI way in (secondary, `AiStar`). Dragging the heading moves it (pointer capture, held 8px inside the window); a double-click sends it home; Escape (unless a list inside is open) or a press outside (not in a listbox, not on `triggerSelector`) closes it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `homePosition` / `onClose` | `{ x, y }` / `() => void` | — | |
| `fields` / `figures` / `quickFieldKeys` | `FilterField[]` / `FilterFigure[]` / `string[]` | — | A field: `key`, `label`, `icon`, `group`, `options` (`value`, `label`, `note?`, `caption?`), `formatValue?`, `renderValueIcon?`, `renderOptionLeading?`. |
| `conditions` / `onConditionsChange` | `FilterCondition[]` / `(next) => void` | — | `id`, `field`, `comparison`, `value`, `values`. Id `PLACEHOLDER_FILTER_CONDITION_ID` (0) marks a placeholder row. |
| `panes` | `FilterBuilderPanes` | — | `list`, `table` (`label`, `note`, `value`, `options`, `onChange`), `onSwap?`, `swapDisabledReason`. |
| `saved` | `FilterBuilderSaved` | — | `entries`, `loadedId`, `isLoadedEdited`, `canSave`, `suggestName`, `onSave`, `onUpdate`, `onUse`, `onForget`. |
| `createWithAi` | `{ label, onCreate }` | — | |
| `title` / `triggerSelector` / `zIndex` | `string` / `string` / `number` | `'Filters'` / `'[data-filter-builder-trigger]'` / `70` | |

### AI Recommendation Band

<a id="ai-recommendation-band"></a>
**Import:** `import { AiRecommendationBand } from '@navanta-ai/design-system'` (Data Display)

A 12px-radius band on `#f5efff`: a 12px-padded body (8px gaps; `isBare`: no tint, 1/1/12px padding) with the heading (the `leading` mark and 14/500/22 title, `aside` at the right — shown with a `summary` or an `aside`), the summary (14/22, 4px side padding), `belowSummary`, `meta`, `facts`; then, with an `actionLine`, a footer (12px padding, 12px gaps, wrapping) on the lavender gradient: a 12/18 `#59349c` caption ("Recommended action · Confidence N%", or the confidence alone once `isDecided`) over the 14/500/22 action line, and the buttons (8px apart): an outline small 32px override, `secondaryActions`, a christy small 32px confirm. An open override's panel replaces the footer on the base surface.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `leading` / `title` / `summary` / `aside` / `belowSummary` / `meta` / `facts` | `ReactNode` | — | |
| `isBare` | `boolean` | `false` | |
| `actionLine` / `confidencePercent` / `isDecided` / `recommendationLabel` | | — / — / `false` / `'Recommended action'` | |
| `confirmLabel` / `onConfirm` | `string` / `() => void` | — | |
| `override` | `{ label?, isOpen, onOpen, panel }` | — | |
| `secondaryActions` | `ReactNode` | — | |

Theme hooks: `--ai-recommendation-band-background` (`#f5efff`), `--ai-recommendation-band-footer-background` (`linear-gradient(90deg, #f3ecfe 0%, #ebdfff 72.227%)`), `--ai-recommendation-band-caption-color` (`#59349c`), `--ai-recommendation-band-heading-color` (`#181a1b`).

## AI chat experience

Two versions:

1. **V1 Right side panel — Primary / default.** `AgentChatPanel` docked full height on the right, opened from
   `AgentRail`. Header: the agent's logo and purple name, history, close. The agent's orb centred, "Hi, {userName}. I'm
   here to help.", the seat's line, prompt buttons with icons, the composer (attach, send) and the grey disclaimer. The
   reference is Iris on Fossil (Britney: "13 SKUs need their weeks of supply raised. Ask me:" — Cover the gap, Weeks of
   supply, Transfer options, Recent activity); Tova on Logistics is the same layout. This is what you get with no
   options: `AgentChatProvider` defaults to `layout: "right"`, `roams` defaults to false.
2. **V2 Dock chat.** `FloatingAtlas` puts the mascot in a bottom ask bar (`AgentAskBar`) that expands into the panel
   (`roams`), which floats and moves or docks left / right; `AgentExplainPopover` explains a card.

Storybook: **Components / AI chat / V1 Right side panel (primary)** (Iris first, then Tova and the others, Personas), then
**Components / AI chat / V2 Dock chat**.

Ported from the supply-chain portal (Navanta-AI/navanta-supply-chain, `demo` @ `ff3f33c`): `ChatPanel.tsx`,
`ChatHistoryList.tsx`, `FloatingAtlas.tsx`, `GlobeMascot.tsx`, `ChatPanelContext.tsx` and their CSS. Markup, classes and
behaviour are the portal's; persona, route, company and data became props. Two agent identities: a **logo** agent
(Tova, `logoSrc`) with the rail and docked column, and a **mascot** agent (Atlas, `mascot` + `roams`) that walks the page
with `FloatingAtlas` and whose chat docks right, left or floats.

Setup: wrap in `AgentChatProvider`; import `@navanta-ai/design-system/styles.css` (it carries the chat and mascot CSS);
serve the mascot sprite folders (`atlas-v2`, `atlas-v2-nowatch`, `mercer-v3`, …) under `/mascot` or set `assetBase`
(or `AgentMascotAssets`); mark the page area with `data-page-area` / `data-page-scroll` for `FloatingAtlas`.

```tsx
<AgentChatProvider>
  <main data-page-area data-page-scroll>…</main>
  <AgentChatPanel
    agentName="Tova"
    userName="Terrence"
    logoSrc="/brand/agents/tova.png"
    contextLine="6 loads need you. Ask me:"
    suggestions={[{ label: 'Reconcile ETAs', icon: MapPinLine }]}
    messages={messages}
    isThinking={isThinking}
    onSend={ask}
  />
</AgentChatProvider>
```

### Agent Chat Panel
<a id="agent-chat-panel"></a>
**Import:** `import { AgentChatPanel, AgentChatProvider, useAgentChat } from '@navanta-ai/design-system'` (Layout)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agentName` / `userName` | `string` | — | |
| `contextLine` | `ReactNode` | — | Under the greeting. |
| `suggestions` / `onSuggestionSelect` | `{ label, icon }[]` / `(label) => void` | `[]` / sends | |
| `messages` | `{ id, kind: 'user' \| 'agent', text } \| { id, kind: 'card', node }` | — | |
| `isThinking` | `boolean` | `false` | |
| `onSend` | `(text) => void` | — | Composer, prompts, ask bar. |
| `onNewChat` / `threads` / `onReopen` / `onRecentActivity` | | — | New and the history. |
| `onAttach` | `(names) => void` | — | |
| `logoSrc` / `mascot` / `mascotAssetBase` | | — | The agent's mark. |
| `roams` | `boolean` | `false` | Mascot agent: no rail, dock / float toggle, options menu. |
| `disclaimer` | `string` | `"{agentName} is AI and can make mistakes…"` | |

`AgentChatProvider`: `defaultOpen` (`false`), `defaultLayout` (`'right'`), `onOpenChange`, `onLayoutChange`.

### Agent Rail
<a id="agent-rail"></a>
**Import:** `import { AgentRail } from '@navanta-ai/design-system'` (Layout) — `agentName`, `onOpen`, `logoSrc` / `mascot`, `animate`. The panel renders it while closed.

### Agent Ask Bar
<a id="agent-ask-bar"></a>
**Import:** `import { AgentAskBar } from '@navanta-ai/design-system'` (Forms) — `agentName`, `onSend`, `onExpand`, `mascot`, `threadTitle`, `placement` / `onPlacementChange` (`'left' | 'centre' | 'right'`), `isFixed` (`false`), `width` (`470`). Mic uses the browser's speech recognition where it exists.

### Agent Explain Popover
<a id="agent-explain-popover"></a>
**Import:** `import { AgentExplainPopover } from '@navanta-ai/design-system'` (Feedback) — `agentName`, `subject`, `answer`, `thinkMs` (`1500`), `onFollowUp`, `triggerLabel` (`'Explain'`).

### Agent Mascot
<a id="agent-mascot"></a>
**Import:** `import { AgentMascot, AgentMascotAssets } from '@navanta-ai/design-system'` (Data Display) — `mascot` (`'atlas' | 'mercer' | 'iris' | 'christy'`), `variant` (`'face' | 'full'`), `size`, `interactive`, `inspecting`, `assetBase` (`'/mascot'`), `wearsWatch`, `alt`.

### Floating Atlas
<a id="floating-atlas"></a>
**Import:** `import { FloatingAtlas } from '@navanta-ai/design-system'` (Layout) — `agentName`, `mascot`, `assetBase`, `wearsWatch`. The roaming mascot with its ask bar; needs `AgentChatProvider`.

### Agent Profiles
<a id="agent-profiles"></a>
**Import:** `import { AGENT_PROFILES, agentProfile } from '@navanta-ai/design-system'` — the portal's six agents: name, role,
seat, one line on what it does, logo path (`brand/agents/<key>.png`), mascot (or null) and marble tint.

| Agent | Role · seat | Mark | Mascot wears |
|---|---|---|---|
| Atlas | Executive agent · executive | logo + `atlas` mascot | watch on Fossil only (`wearsWatch`) |
| Mercer | Buying agent · buyer | logo + `mercer` mascot | cowboy hat; binoculars |
| Iris | Planning agent · planner | logo + `iris` mascot | phone (typing); Fossil keeps the logo |
| Christy | Service agent · CSR | logo + `christy` mascot | headset |
| Tova | Logistics coordinator · logistics | logo only | — |
| Sawyer | Scheduling agent · plant | logo only | — |

Serve `brand/agents/*.png` and the sprite folders `atlas-v2`, `atlas-v2-nowatch`, `mercer-v3`, `iris`, `christy` (Iris and
Christy use AVIF strips). Storybook: every agent in **V1 Right side panel (primary)** and **V2 Dock chat**; **Personas** (in V1)
shows every seat on every company pack (and Baladna's Plant 3 app) with its real greeting and prompts.

### Agent Responses
<a id="agent-responses"></a>
**Import:** `import { AgentMessageBubble, AgentMarkdown, AgentRunCard, … } from '@navanta-ai/design-system'` — the
transcript pieces the portals' agents answer with (supply chain, Allison, W&B, Baladna AP, Shaw), as prop-driven cards that
render in `AgentChatPanel` as `{ kind: 'card', node }`: `AgentMessageBubble` (+ `AgentTypingDots`), `AgentMarkdown`,
`AgentCitationChips`, `AgentFollowUpChips`, `AgentAnswerNotice`, `AgentRunCard` (+ `AgentRunOutcomeCard`,
`AgentAttentionNote`), `AgentClaimFlow`, `AgentCallCard`, `AgentWaterfallCard`, `AgentMessageCard`, `AgentEmailThread`,
`AgentPoStateCard`, `AgentFormCard` (override value / option, build), `AgentArtifactCard`, `AgentFactCard`,
`AgentSummaryCard`, `AgentHandOff` (the agent passes the case to a person), `AgentDraftWindow` (the agent-drafted
message window: the portal's SuggestionModal / ContactModal draft), plus `AgentStatusChip` and `AgentStepper`. The chat
turn, typing dots, history list (`ChatHistoryList`), options menu, edge resizer and AI disclaimer are part of `AgentChatPanel`. Storybook: **Components / AI chat / AgentResponses**, one
story per card and a real conversation per agent.

## Unreleased: components and options brought over from the portals

See DESIGN-CHANGES.md "Unreleased" for why and where.

- in the AI Recommendation Band section, add the props `reasons / reasonsLabel / defaultReasonsOpen`,
- in the Pill section, variant type `'info' | 'danger' | 'warning' | 'neutral' | 'success' | 'ai'`,
- **Agent mark and name tag.** `import { AgentMark, AgentNameTag } from '@navanta-ai/design-system'` (Data
- **Agent ask card.** `import { AgentAskCard } from '@navanta-ai/design-system'` (Feedback). Ask the agent
- **MessageThread** — `import { MessageThread } from '@navanta-ai/design-system'`. The emails, calls and notes behind a record, newest first: each entry a card with a sent / received / call / note icon, who, when, subject and body; calls carry their outcome and a folded transcript. Opt-in: `groupBySubject` (one group per subject, "Re:" ignored, or an explicit `topic`), note entries, `compose` with a reply box (`onSend`, `replyTo`, `draft`) and an add-note box (`onAddNote`) at the top, `isSending` / `error` / `isDisabled`, `isLoading` placeholders and `emptyText`. Add the sent reply or note to `entries` yourself. `tone="agent"` marks the agent's own mail and calls in the AI tint; `AgentEmailThread` is exactly that.
- **Donut Chart** — `import { ChartDonut } from '@navanta-ai/design-system/charts'` (needs recharts).
- add Dialog prop rows: `pills` (ReactNode) status pills beside the title · `meta` (ReactNode) facts row
- Page Heading props: `subtitle` becomes optional ("Leave it out unless people act on it"); add
- ### Record Page — **Import:** `import { RecordPage } from '@navanta-ai/design-system'` (Layout). A full
- under Detail Panel, add: "Open from the address: `useUrlPanel()` keeps the open record in `?panel=<id>`
- ### Copy Button — `import { CopyButton } from '@navanta-ai/design-system'` (Data Display). A small icon
- under ### Panel Info Grid, add to the description: "`layout="stacked"` puts each label over its value in a
- under ### Pagination, add a prop row `showRange` (`boolean`, `false`): "21–40 of 312" on the left,
- under ### Avatar, add: "`tone={avatarToneFromName(name)}` gives a name the same colour everywhere, from
- ### Money — `import { Money } from '@navanta-ai/design-system'` (Data Display). An amount as tables and
- ### Product Cell — `import { ProductCell } from '@navanta-ai/design-system'` (Data Display). An item as a
- **RadioCardGroup** — Pick one of 2–5 options shown as cards, each with a line on what it does or costs. A `role="radiogroup"` named by its 12px label (`isLabelHidden` for screen readers only), of `button role="radio"` cards with a roving tabIndex: Tab lands on the picked card or the first; arrows move and pick, wrapping and skipping disabled cards; Home / End go to the ends. Cards: 12px corners, 12 × 8px padding, 8px apart, `columns` 1–3; a 16px circle (1.5px ring, a 6px hole when picked), 14px medium label with an optional `badge`, 12px muted `detail`. Picked: `--primary` edge on `--accent`, or with `tone="ai"` (agent options only) `--ai-ink` on `--ai-surface`. `error` gives red edges and, as a string, a message read with the group; `disabled` dims every card to 60%. Controlled (`value`, null for none; `onChange`); empty `options` renders nothing.
- **ReasonPicker** — Why someone rejects, parks or overrides something: a reason from a short list, and a note when it is "Other". A flex column, 4px gaps: a 12px medium label (a red `*` with `isRequired`), an md (32px) `Select` of `reasons` (placeholder "Choose a reason", named by the label), an md `Input` note (placeholder "Say why", named "Note") only once `otherReason` (default "Other") is picked, and a 12px `--destructive` error line. `error` puts the red edge and `aria-invalid` on the missing part: the note for "Other" with no note, else the list. Controlled (`value` "" for none, `onChange`, `note`, `onNoteChange`); `disabled` locks both. The field only: the host owns Cancel and Confirm and gates Confirm on `getPickedReason(reason, note, otherReason?)`, which returns the trimmed note for "Other", else the reason, and "" until complete. EditableFigure renders its reason with it.
