export type PropDef = {
  name: string
  type: string
  default?: string
  description: string
}

export type KnobDef = {
  name: string
  type: 'select' | 'boolean' | 'text'
  options?: string[]
  default: string | boolean
}

export type ComponentMeta = {
  slug: string
  name: string
  description: string
  category: 'Forms' | 'Data Display' | 'Feedback' | 'Layout'
  props: PropDef[]
  knobs: KnobDef[]
  importName: string
  /** The entry `importName` comes from, when it isn't the main one (e.g. '@navanta-ai/design-system/charts'). */
  importPath?: string
  /** Optional custom usage code block shown in the Usage section. Falls back to a generic template if omitted. */
  usageExample?: string
  /** Markdown or raw string for custom guidelines. */
  guidelines?: string
  /** Markdown or raw string for accessibility notes. */
  accessibility?: string
}

export const CATEGORIES: ComponentMeta['category'][] = [
  'Forms',
  'Data Display',
  'Feedback',
  'Layout',
]

export const componentRegistry: ComponentMeta[] = [
  {
    slug: 'button',
    name: 'Button',
    description:
      'Displays a button or a component that looks like a button. Supports multiple visual variants, sizes, and icon placements.',
    category: 'Forms',
    importName: 'Button',
    usageExample: `import { Button } from '@navanta-ai/design-system'

export default function Example() {
  return <Button>Click me</Button>
}`,
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link' | 'christy'",
        default: "'primary'",
        description: 'Controls the visual style of the button. Use "christy" for the gradient Christy CTA.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'",
        default: "'md'",
        description: 'Controls the size of the button. Use "icon" (32px) or "icon-sm" (28px, beside sm buttons) for square icon-only buttons.',
      },
      {
        name: 'iconLeft',
        type: 'ReactNode',
        description: 'Icon or element rendered to the left of the label.',
      },
      {
        name: 'iconRight',
        type: 'ReactNode',
        description: 'Icon or element rendered to the right of the label.',
      },
      {
        name: 'fullWidth',
        type: 'boolean',
        default: 'false',
        description: 'Stretches the button to fill its container width.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Prevents interaction and applies muted styling.',
      },
      {
        name: 'children',
        type: 'ReactNode',
        description: 'Content rendered inside the button.',
      },
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes merged with the component styles.',
      },
    ],
    knobs: [
      {
        name: 'variant',
        type: 'select',
        options: ['primary', 'secondary', 'outline', 'ghost', 'destructive', 'link', 'christy'],
        default: 'primary',
      },
      {
        name: 'size',
        type: 'select',
        options: ['sm', 'md', 'lg', 'icon'],
        default: 'md',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: false,
      },
    ],
  },
  {
    slug: 'pill',
    name: 'Pill',
    description:
      'A compact status tag — soft tinted background with strong tonal text and an optional leading icon. Five semantic variants (info=blue, danger=red, warning=amber, neutral=grey, success=green) across three sizes, plus ai (lavender, for what the agent did or said). Each variant is a 50/800 tonal pair; the danger pair is the exact Figma spec (Iris-Shareable "Stable Table Cell"). Use for status, counts, and labels — keep brand color reserved for Christy (AI) chrome.',
    category: 'Data Display',
    importName: 'Pill',
    usageExample: `import { Pill } from '@navanta-ai/design-system'
// Pill icons use the Phosphor duotone weight.
import { WarningCircle } from '@phosphor-icons/react'

export default function Example() {
  return (
    <Pill variant="danger" size="sm" icon={<WarningCircle weight="duotone" />}>
      Critical
    </Pill>
  )
}`,
    props: [
      { name: 'variant', type: `'info' | 'danger' | 'warning' | 'neutral' | 'success' | 'ai'`, default: 'neutral', description: 'Semantic tone — blue / red / amber / grey / green; ai = lavender (--pill-ai-bg / --pill-ai-fg), for agent content, never a status.' },
      { name: 'shape', type: `'rounded' | 'full'`, default: 'rounded', description: 'full = capsule ends (at sm: 1px pad around an 18px line, still 20px tall).' },
      { name: 'fill', type: `'soft' | 'light'`, default: 'soft', description: 'light = a lighter tint of the same hue (#fff0f2 / #fff8de / #f0f6ff / #f4f4f5; override with --pill-<variant>-bg-light), for grey rows and dense tables.' },
      { name: 'size', type: `'sm' | 'md' | 'lg'`, default: 'sm', description: 'Pill size. Small matches the Figma table-cell spec.' },
      { name: 'icon', type: 'React.ReactNode', description: 'Optional leading icon (SVG/Phosphor glyph); scales to the pill size.' },
      { name: 'children', type: 'React.ReactNode', description: 'The pill label.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['info', 'danger', 'warning', 'neutral', 'ai'], default: 'danger' },
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'sm' },
      { name: 'label', type: 'text', default: 'Critical' },
      { name: 'icon', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'chip',
    name: 'Chip',
    description:
      'A compact, toggleable filter/selection control in a fully-rounded shape. Unselected chips sit on a white surface with a default border; selecting fills with the secondary surface and a strong border. The leading icon is tinted by variant (blue/red/amber/grey) and the trailing count renders in its own rounded container. Used by TableShell’s filter chips, but standalone.',
    category: 'Data Display',
    importName: 'Chip',
    usageExample: `import { Chip } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'selected', type: 'boolean', default: 'false', description: 'Selected/pressed state — shown with a strong border (aria-pressed).' },
      { name: 'variant', type: `'info' | 'danger' | 'warning' | 'neutral'`, default: 'neutral', description: 'Tints the leading icon by semantic (blue/red/amber/grey).' },
      { name: 'icon', type: 'React.ReactNode', description: 'Leading icon — a duotone Phosphor glyph.' },
      { name: 'count', type: 'number', description: 'Optional trailing count — rendered in its own rounded container.' },
      { name: 'children', type: 'React.ReactNode', description: 'Chip label.' },
      { name: 'onClick', type: '() => void', description: 'Toggle handler (Chip is a <button>).' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['info', 'danger', 'warning', 'neutral'], default: 'danger' },
      { name: 'selected', type: 'boolean', default: true },
      { name: 'label', type: 'text', default: 'Critical' },
      { name: 'count', type: 'text', default: '4' },
      { name: 'icon', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    description:
      'A text input field with optional label, helper text, and error state support.',
    category: 'Forms',
    importName: 'Input',
    props: [
      {
        name: 'label',
        type: 'string',
        description: 'Accessible label rendered above the input.',
      },
      {
        name: 'placeholder',
        type: 'string',
        description: 'Placeholder text displayed when the input is empty.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        description: 'Height of the input field: sm (28px), md (32px), lg (36px).',
      },
      {
        name: 'error',
        type: 'string | boolean',
        description:
          'Error state. Pass a string for an error message or true to apply error styling.',
      },
      {
        name: 'helperText',
        type: 'string',
        description: 'Supplementary text displayed below the input.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Prevents interaction; applies a defined grey fill (--surface-grey) + muted text (not a flat opacity fade).',
      },
      {
        name: 'iconLeft / iconRight',
        type: 'ReactNode',
        description: 'Icon rendered inside the field at the start / end (muted, ~14px). iconRight yields to the clear ✕ when clearable has a value.',
      },
      {
        name: 'prefix / suffix',
        type: 'ReactNode',
        description: 'Inline text (or node) INSIDE the bordered field before / after the input — e.g. prefix="$", suffix="kg", or prefix="https://" + suffix=".com". Muted + non-selectable; the field owns the border and focus ring (via focus-within). Composable with clearable.',
      },
      {
        name: 'clearable / onClear',
        type: 'boolean / () => void',
        description: 'Shows a clear ✕ button while the input has a value; onClear fires when clicked (value resets + input refocuses).',
      },
    ],
    knobs: [
      {
        name: 'label',
        type: 'text',
        default: 'Email',
      },
      {
        name: 'placeholder',
        type: 'text',
        default: 'you@example.com',
      },
      {
        name: 'size',
        type: 'select',
        options: ['sm', 'md', 'lg'],
        default: 'md',
      },
      {
        name: 'error',
        type: 'text',
        default: '',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: false,
      },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    description:
      'A container component with header, content, and footer slots for grouping related content.',
    category: 'Data Display',
    importName: 'Card',
    props: [
      {
        name: 'hoverable',
        type: 'boolean',
        default: 'false',
        description: 'Adds a shadow lift effect on hover.',
      },
      {
        name: 'padding',
        type: "'default' | 'compact' | 'none' | number",
        default: "'default'",
        description:
          "Spacing scale shared with CardHeader/CardContent/CardFooter: 24px (default), 16px outer + 12px between sections (compact), or none — or a px number padding the card evenly (sections add no inset; flush content bleeds over it).",
      },
      {
        name: 'radius',
        type: "'lg' | 'xl'",
        default: "'xl'",
        description: "Corner radius: 12px (xl) or 8px (lg, an inline panel inside a window or another card).",
      },
      {
        name: 'shadow',
        type: "'default' | 'none'",
        default: "'default'",
        description: "'none' drops the resting shadow for a flat, border-only card.",
      },
      {
        name: 'borderTone',
        type: "'default' | 'strong'",
        default: "'default'",
        description: "'strong' uses the darker form-control border (--input, zinc-300) instead of --border.",
      },
      {
        name: 'CardContent flush',
        type: 'boolean',
        default: 'false',
        description:
          'Edge-to-edge content (tables): no horizontal padding; as the first/last section it also meets the card edge. Add overflow-hidden to the Card to clip to the radius.',
      },
      {
        name: 'CardTitle size',
        type: "'default' | 'sm' | 'xs'",
        default: "'default'",
        description: "'sm' = 15px, 'xs' = 14px (line-height 1.5); default inherits the surrounding size.",
      },
      {
        name: 'CardDescription size',
        type: "'default' | 'sm' | 'xs'",
        default: "'default'",
        description: "'sm' = 12.5px, 'xs' = 12px / 18px (default 14px).",
      },
      {
        name: 'className',
        type: 'string',
        description: 'Additional CSS classes for custom styling.',
      },
      {
        name: 'children',
        type: 'ReactNode',
        description:
          'Content rendered inside the card. Use CardHeader, CardContent, CardFooter sub-components.',
      },
    ],
    knobs: [
      {
        name: 'view',
        type: 'select',
        options: ['form', 'media'],
        default: 'form',
      },
      {
        name: 'hoverable',
        type: 'boolean',
        default: false,
      },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    description: 'A multi-line text input field with auto-resizing capability.',
    category: 'Forms',
    importName: 'Textarea',
    props: [
      { name: 'label', type: 'string', description: 'Accessible label rendered above the textarea.' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text displayed when empty.' },
      { name: 'error', type: 'string | boolean', description: 'Error state message or styling.' },
      { name: 'helperText', type: 'string', description: 'Supplementary text below the textarea.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
    ],
    knobs: [
      { name: 'label', type: 'text', default: 'Bio' },
      { name: 'placeholder', type: 'text', default: 'Tell us about yourself...' },
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    description: 'A control that allows the user to toggle between checked and not checked.',
    category: 'Forms',
    importName: 'Checkbox',
    props: [
      { name: 'label', type: 'string', description: 'Label rendered next to the checkbox.' },
      { name: 'helperText', type: 'string', description: 'Supplementary text below the label.' },
      { name: 'error', type: 'string | boolean', description: 'Error state message or styling.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Mixed/partial state — e.g. a "select all" when only some rows are selected. Shows a dash and announces aria-checked="mixed".' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
    ],
    knobs: [
      { name: 'label', type: 'text', default: 'Accept terms and conditions' },
      { name: 'indeterminate', type: 'boolean', default: false },
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'radio',
    name: 'Radio',
    description: 'A control that allows the user to select a single option from a set.',
    category: 'Forms',
    importName: 'Radio',
    props: [
      { name: 'label', type: 'string', description: 'Label rendered next to the radio (text).' },
      { name: 'helperText', type: 'string', description: 'Supplementary subtext below the label.' },
      { name: 'card', type: 'boolean', default: 'false', description: 'Render as a selectable card with text + subtext and a neutral tinted selected state.' },
      { name: 'badge', type: 'ReactNode', description: 'Optional badge rendered inline next to the label (card variant).' },
      { name: 'error', type: 'string | boolean', description: 'Error state message or styling.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
    ],
    knobs: [
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'radio-card-group',
    name: 'Radio Card Group',
    description:
      'Pick one of a few options shown as cards, each with a line on what it does or costs. A radio group with one tab stop: arrow keys move and pick, wrapping and skipping disabled cards. The picked card is neutral, or in the AI colours for options an agent put forward.',
    category: 'Forms',
    importName: 'RadioCardGroup',
    usageExample: `import { RadioCardGroup } from '@navanta-ai/design-system'

export function ShipBy() {
  const [shipBy, setShipBy] = React.useState<string | null>('sea')
  return (
    <RadioCardGroup
      label="How to ship"
      options={[
        { value: 'air', label: 'Ship by air', detail: 'Arrives Tue. Costs $1,240 more.' },
        { value: 'sea', label: 'Ship by sea', detail: 'Arrives in 3 weeks. No extra cost.' },
      ]}
      value={shipBy}
      onChange={setShipBy}
    />
  )
}`,
    props: [
      { name: 'label', type: 'string', description: 'The question the cards answer. Names the group; shown over it (12px) unless isLabelHidden.' },
      { name: 'options', type: 'RadioCardOption[]', description: 'Each: value, label, detail? (ReactNode, under the label), badge? (beside the label), disabled?. Empty: nothing renders.' },
      { name: 'value / onChange', type: 'string | null / (value) => void', description: 'Controlled. null = nothing picked; Tab then lands on the first card.' },
      { name: 'columns', type: '1 | 2 | 3', default: '1', description: 'Cards per row, 8px apart.' },
      { name: 'tone', type: "'neutral' | 'ai'", default: "'neutral'", description: 'Picked card: --primary edge on --accent, or --ai-ink edge on --ai-surface. ai only for agent options.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Every card shows at 60% and none can be picked.' },
      { name: 'error', type: 'string | boolean', description: 'Red card edges; a string also shows under the cards and is read with the group.' },
      { name: 'isLabelHidden', type: 'boolean', default: 'false', description: 'Keep the label for screen readers only.' },
    ],
    knobs: [
      { name: 'tone', type: 'select', options: ['neutral', 'ai'], default: 'neutral' },
      { name: 'columns', type: 'select', options: ['1', '2', '3'], default: '1' },
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
    accessibility: 'role="radiogroup" named by its label (aria-labelledby); each card is a button role="radio" with aria-checked and a roving tabIndex (the picked card, else the first enabled). Arrow keys move and pick, Home / End go to the ends; a string error is linked by aria-describedby with aria-invalid. Focus: 2px outline in the text colour.',
  },
  {
    slug: 'switch',
    name: 'Switch',
    description: 'A control that toggles a single setting on or off — a flat, fully-rounded track with a wide white pill knob (HMTX Portal / Apple HIG). On = info blue, off = neutral translucent gray. Use for instant on/off settings (for a form value that submits, prefer a Checkbox).',
    category: 'Forms',
    importName: 'Switch',
    usageExample: `import { Switch } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'label', type: 'string', description: 'Label rendered next to the switch.' },
      { name: 'helperText', type: 'string', description: 'Supplementary text below the label.' },
      { name: 'error', type: 'string | boolean', description: 'Error state message or styling.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
      { name: 'checked', type: 'boolean', description: 'Controlled checked state of the switch.' },
      { name: 'defaultChecked', type: 'boolean', default: 'false', description: 'Initial checked state when uncontrolled.' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called when the switch is toggled.' },
    ],
    knobs: [
      { name: 'label', type: 'text', default: 'Enable notifications' },
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'segmented-control',
    name: 'Segmented Control',
    description: 'A row of mutually-exclusive options in a rounded track — pick one of a small set. The active segment lifts onto a white surface, and the pill SLIDES smoothly between segments on change (honors prefers-reduced-motion). Softened rounded-rect by default (radius="full" for a pill). Available in three sizes. Use for switching views/modes inline; for a longer list prefer Select, for form values prefer Radio.',
    category: 'Forms',
    importName: 'SegmentedControl',
    usageExample: `import { SegmentedControl } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'options', type: 'SegmentedControlOption[]', description: 'The selectable segments: { value, label, disabled? }.' },
      { name: 'value', type: 'string', description: 'Controlled selected value.' },
      { name: 'defaultValue', type: 'string', description: 'Initial value when uncontrolled (defaults to the first option).' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the selection changes.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Control size.' },
      { name: 'radius', type: "'full' | 'lg' | 'md' | 'sm' | 'none'", default: "'lg'", description: 'Corner rounding of the track + segments. lg = softened rounded-rect (default); full = pill.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Stretch segments to equal widths across the container.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the whole control.' },
      { name: 'aria-label', type: 'string', description: 'Accessible name for the group (recommended).' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'radius', type: 'select', options: ['full', 'lg', 'md', 'sm', 'none'], default: 'lg' },
      { name: 'fullWidth', type: 'boolean', default: false },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    description: 'Displays a list of options for the user to pick from — triggered by a button.',
    category: 'Forms',
    importName: 'Select',
    props: [
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Enable multi-select. When true, value/defaultValue/onValueChange become string[]; picking an option TOGGLES it and the menu stays open. The trigger shows the single label or "N selected".' },
      { name: 'value', type: 'string | string[]', description: 'The controlled selected value — string in single mode, string[] when multiple.' },
      { name: 'defaultValue', type: 'string | string[]', description: 'The default value when uncontrolled (string, or string[] when multiple).' },
      { name: 'onValueChange', type: '(value: string | string[]) => void', description: 'Fired when the selection changes — receives a string in single mode, the full string[] when multiple.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Trigger height — set on the Select root (inherited by SelectTrigger) or per-trigger on SelectTrigger. Matches the Input field sizes (sm=h-7, md=h-8, lg=h-9).' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
      { name: 'hideCheck', type: 'boolean', default: 'false', description: 'Hide the selected-item checkmark (and its left gutter) in the dropdown list.' },
      { name: 'searchable', type: 'boolean', description: 'Show a search field at the top of the dropdown that filters options by label (query resets on close; empty groups + their labels hide; shows "No results"). Omit to auto-enable for lists longer than 7 options; set explicitly to force on/off.' },
      { name: 'SelectItem icon', type: 'ReactNode', description: 'Per-option leading glyph — pass a Phosphor icon with weight="duotone" (DS convention). Sized to the option text and mirrored on the trigger when that option is selected.' },
      { name: 'SelectTrigger appearance', type: "'field' | 'heading' | 'quiet'", default: "'field'", description: "heading: the value as a 14/600 heading, no box, soft fill on hover/open, chevron after the words at 0.6 (28px; pull back 6px with -ml-1.5 to align). quiet: 12px secondary text, no box, 26px, soft fill + primary text on hover/open (a sort menu)." },
      { name: 'SelectTrigger leadingIcon', type: 'ReactNode', description: 'A fixed icon before the content, 7px from it, in the secondary text colour (a toolbar scope glyph). Unlike SelectItem icon it does not follow the selection.' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'searchable', type: 'boolean', default: true },
      { name: 'disabled', type: 'boolean', default: false },
      { name: 'hideCheck', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    description: 'A modal window that overlays either the primary window or another dialog window.',
    category: 'Feedback',
    importName: 'Dialog',
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state.' },
      { name: 'onClose', type: 'function', description: 'Callback fired when the dialog should close.' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'full'", default: "'md'", description: 'Maximum width of the dialog.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', description: 'Closes dialog when clicking overlay.' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', description: 'Closes dialog when pressing Escape. With dialogs stacked, only the topmost closes.' },
      { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Shows an optional close button in the top-right corner.' },
      { name: 'maxWidth', type: 'number', default: 'size preset', description: 'Any maximum width in px, overriding the size preset width (the preset still drives header/footer layout).' },
      { name: 'height', type: 'number', default: 'content height', description: 'Pins the panel to min(height, 100vh − 48px); the body scrolls.' },
      { name: 'backdrop', type: "'default' | 'light'", default: "'default'", description: "'light' = rgba(15,16,35,0.55) with no blur (default black/80 + 1px blur)." },
      { name: 'withinPortal', type: 'boolean', default: 'false', description: 'Render the overlay into document.body.' },
      { name: 'zIndex', type: 'number', default: 'z-50', description: 'Overlay stacking order.' },
      { name: 'headerVariant', type: "'default' | 'compact'", default: "'default'", description: "'compact' = 12/24px × 12/16px padding, transparent background, 18px icon, 15/18px title at line-height 1.44. Applies to compound DialogHeader/Title/Icon too." },
      { name: 'headerLeading', type: 'ReactNode', description: 'Convenience mode: content before the icon/title (e.g. a back button).' },
      { name: 'headerActions', type: 'ReactNode', description: 'Convenience mode: controls at the end of the header row (e.g. prev/next navigation).' },
      { name: 'closeButtonPlacement', type: "'corner' | 'header'", default: "'corner'", description: "'header' renders the close control as a ghost icon button at the end of the header row (convenience mode)." },
      { name: 'bodyPadding', type: 'boolean', default: 'true', description: 'Set false for an unpadded, edge-to-edge body.' },
      { name: 'footerVariant', type: "'default' | 'compact'", default: "'default'", description: "'compact' = auto height, 12/24px × 12/16px padding, --surface-sunken fill (default: fixed 60px bar)." },
      { name: 'footerAlign', type: "'end' | 'between'", default: "'end'", description: "'between' spreads footer children to both ends (context left, buttons right). Ignored for size sm." },
      { name: 'hasBorder', type: 'boolean', default: 'true', description: "Draw the panel's 1px border." },
      { name: 'shadow', type: "'lg' | 'modal'", default: "'lg'", description: "Panel elevation; 'modal' reads --shadow-modal." },
      { name: 'animation', type: "'scale' | 'fade-up'", default: "'scale'", description: "'fade-up': backdrop at once, panel rises 8px as it fades in over 220ms, closes immediately." },
      { name: 'maxHeight', type: 'number | string', default: '90vh', description: 'Tallest the panel grows before its body scrolls.' },
      { name: 'viewportMargin', type: '{ x, y }', description: "Space (px) between the panel and the viewport's edges at every width." },
      { name: 'overlayInsetRight', type: 'string', description: 'Stop the overlay short of the right edge, leaving a docked panel uncovered.' },
      { name: 'isHidden', type: 'boolean', default: 'false', description: 'Stay mounted but out of sight; takes no keys and returns focus while hidden.' },
      { name: 'closeLabel', type: 'string', default: "'Close dialog'", description: 'Accessible name of the close button.' },
      { name: 'ariaLabel', type: 'string', description: "The panel's aria-label." },
      { name: 'keepInitialFocus', type: 'boolean', default: 'false', description: 'On open, leave focus where the content put it; otherwise the first enabled, visible control.' },
      { name: 'headerContent', type: 'ReactNode', description: 'Convenience mode: replaces the icon/title/subtitle block in the header row.' },
      { name: 'pills', type: 'ReactNode', description: 'Convenience mode: status pills beside the title; they wrap under it when the row is full.' },
      { name: 'meta', type: 'ReactNode', description: 'Convenience mode: a wrapping row of short facts (ids, amount, dates) under the title and subtitle, 13px grey.' },
      { name: 'pager', type: 'RecordPager', description: 'Convenience mode: { index, count, onPrevious?, onNext?, previousLabel?, nextLabel?, formatPosition? }. Previous / next with "3 of 7" at the end of the header row; hidden below 2 records; an arrow is off (aria-disabled, still focusable) without its handler or at the ends. With a pager the close moves into the header row after a divider, and paging scrolls the body to the top.' },
      { name: 'pinnedTop', type: 'ReactNode', description: 'Convenience mode: content pinned between the header and the scrolling body (a summary band, a stepper, tabs).' },
      { name: 'footerNote', type: 'ReactNode', description: 'Convenience mode: one line of context at the footer\'s start, 13px grey; the footer buttons sit at the end and the footer grows to fit.' },
      { name: 'scrollKey', type: 'string | number', description: 'Convenience mode: when it changes the body scrolls back to the top (e.g. `${recordId}:${tab}`).' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg', 'full'], default: 'md' },
      { name: 'closeOnOverlay', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    description: 'A succinct message that is displayed temporarily.',
    category: 'Feedback',
    importName: 'Toast',
    props: [
      { name: 'type', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Visual intent of the toast.' },
      { name: 'title', type: 'string', description: 'Primary title.' },
      { name: 'message', type: 'string', description: 'Sub-message or description.' },
      { name: 'duration', type: 'number', default: '5000', description: 'Milliseconds before auto-dismissal. 0 to disable.' },
      { name: 'position', type: "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'", default: "'bottom-right'", description: 'Screen position where the toast appears.' },
      { name: 'onClose', type: 'function', description: 'Callback fired when dismissed.' },
    ],
    knobs: [
      { name: 'type', type: 'select', options: ['info', 'success', 'warning', 'error'], default: 'info' },
      { name: 'title', type: 'text', default: 'Profile Updated' },
      { name: 'message', type: 'text', default: 'Your changes were saved successfully.' },
      { name: 'duration', type: 'select', options: ['3000', '5000', '0'], default: '5000' },
      { name: 'position', type: 'select', options: ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'], default: 'bottom-right' },
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    description: 'A vertically stacked set of interactive headings that each reveal a section of content.',
    category: 'Data Display',
    importName: 'Accordion',
    props: [
      { name: 'items', type: 'AccordionItem[]', description: 'Array of items containing title, content, and disabled state.' },
      { name: 'variant', type: "'default' | 'bordered' | 'separated'", default: "'default'", description: 'Visual style of the accordion.' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allows multiple items to be open at once.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['default', 'bordered', 'separated'], default: 'default' },
      { name: 'multiple', type: 'boolean', default: false },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    description: 'A set of layered sections of content—known as tab panels—that are displayed one at a time.',
    category: 'Data Display',
    importName: 'Tabs',
    props: [
      { name: 'tabs', type: 'TabItem[]', description: 'Array of tabs: { id, label, disabled?, badge?, isBadgeLoading?, icon?, tone? }. Set `isBadgeLoading` to show a circular loader in the count pill while the count is fetching (wins over `badge`). Pass `icon` (a Phosphor-style icon component) to render a leading icon alongside the label — supported in every variant.' },
      { name: 'activeTab', type: 'string', description: 'Id of the controlled active tab.' },
      { name: 'onChange', type: '(id: string) => void', description: 'Callback fired when a tab is clicked.' },
      { name: 'variant', type: "'underline' | 'pills' | 'bordered'", default: "'underline'", description: 'Visual style of the tabs.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Size of the tabs.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Stretches tabs to fill container width.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['underline', 'pills', 'bordered'], default: 'underline' },
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'icons', type: 'boolean', default: false },
      { name: 'fullWidth', type: 'boolean', default: false },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'data-table',
    name: 'Data Table',
    description:
      'The standard DS table — declarative `columns[]` + `data[]` as the single source of truth for headers and cells. Each column defines its own cell renderer, width, alignment, and sort. Supports row selection (checkbox slot), leading/trailing slot columns (star, actions), grouped rendering, client or controlled sort, loading/empty states, mobile cards, and footer. (Replaces the deprecated compound `Table`, removed in v0.5.0.)',
    category: 'Data Display',
    importName: 'DataTable',
    usageExample: `import { DataTable, type DataTableColumn } from '@navanta-ai/design-system'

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
}`,
    props: [
      { name: 'columns', type: 'Column<T>[]', description: 'Declarative columns — single source of truth for header + cell. Each: key, label, cell(row, ctx) [required], width? (px | "NN%"), minWidth?/maxWidth?, align? (left/right/center), sortable?, sortKey?, headerCell?, cellClassName?, wrapLines? (1|2), caretSide?, alwaysVisible?.' },
      { name: 'data', type: 'T[]', description: 'Flat rows. Mutually exclusive with groups.' },
      { name: 'groups', type: 'GroupConfig<T>[]', description: 'Grouped/sectioned rows — a full-width band above each group, shared colgroup so columns align.' },
      { name: 'rowKey', type: '(row: T) => string', description: 'Stable per-row key. Required.' },
      { name: 'selection', type: 'SelectionConfig<T>', description: '{ selected, onToggleRow, onToggleAll, isRowDisabled? } — adds a left checkbox slot column automatically.' },
      { name: 'sort / onSortChange / sortMode', type: "SortState, fn, 'client' | 'controlled'", description: "Sorting. 'client' sorts flat data internally; 'controlled' (default) defers to the caller." },
      { name: 'leadingSlots / trailingSlots', type: 'SlotColumn<T>[]', description: 'Non-data columns (star, expand chevron, actions menu) before/after the data columns.' },
      { name: 'visibleKeys', type: 'string[]', description: 'Ordered visible column keys — both filters AND reorders: columns render in this array’s order, not the columns[] order. Define columns once and swap visibleKeys per variant instead of building multiple column arrays.' },
      { name: 'isRowExpanded / renderNestedRow / nestedRowClassName', type: '(row) => boolean, (row, ctx) => ReactNode, string', description: 'Expandable/nested rows: renderNestedRow is rendered as a full-colspan <tr> directly under any row where isRowExpanded returns true — for inline sub-row editors, detail panels, or nested content. nestedRowClassName styles that <td>.' },
      { name: 'rowActions / alwaysShowRowActions', type: '(row, ctx) => ReactNode, boolean', description: 'Hover-reveal action cluster pinned to the row’s trailing edge (gradient-masked overlay in the last cell), shown on row hover/focus; alwaysShowRowActions keeps it visible. Clicks don’t bubble to onRowClick.' },
      { name: 'renderBulkBar', type: '(selectedRows: T[]) => ReactNode', description: 'Sticky bulk-action bar rendered above the table whenever the selection is non-empty. Requires selection.' },
      { name: 'Column.stopRowClick', type: 'boolean (per column)', description: 'Set on a data column so clicks in that cell (a Select/dropdown, inline input) don’t bubble to onRowClick.' },
      { name: 'GroupConfig.emptyState', type: 'ReactNode (per group)', description: 'Rendered as a full-width row under a group’s band when that group has zero rows after filtering — per-group empty messaging.' },
      { name: 'ColumnFilterMenu', type: 'component', description: 'Column-header filter + sort popover (funnel icon → Sort A→Z/Z→A + a checkbox filter list), portaled with viewport flip/clamp and the shared DS Popover chrome (border + --shadow-menu). Lists longer than 7 values auto-gain a search field (list scrolls internally). Render it from a column’s headerCell; its clicks (label, funnel, menu) stay inside it, so a sortable header only sorts from the menu’s Sort rows. Fully controlled — bind its selected/onToggle/onClear to the same state as a TableShell toggle-group facet and the applied filter reflects in the filter band above the table.' },
      { name: 'isLoading', type: 'boolean', description: 'Initial-load state: skeleton rows (and skeleton cards on the mobile path) replace the data, emptyState/mobileEmpty are suppressed, the table is aria-busy and announces loadingLabel. Inside a TableShell it defaults to the shell’s isLoading (pass it here only to override).' },
      { name: 'loadingRowCount', type: 'number', description: 'Skeleton row count. Defaults to the rows on screen right before loading (no height jump), else the enclosing TableShell’s pageSize, else DATA_TABLE_DEFAULTS.loadingRowCount (8).' },
      { name: 'loadingRow / loadingLabel', type: "ReactNode, string", default: "—, 'Loading…'", description: 'loadingRow replaces the built-in skeleton row (rendered loadingRowCount times); loadingLabel is the screen-reader announcement.' },
      { name: 'emptyState', type: 'ReactNode', description: 'Renders when there are no rows and the table is neither loading nor fetching.' },
      { name: 'onRowClick / isRowClickable / rowClassName / rowStyle / rowHoverColor', type: 'fns', description: 'Per-row interactivity and styling hooks.' },
      { name: 'rowHeight / headerHeight', type: 'number | "auto", number', description: 'Fixed row height (px) or "auto" for multi-line content.' },
      { name: 'showHeader', type: 'boolean', default: 'true', description: 'Set false to render no column-header row (key/value or breakdown tables). Pair with ariaLabel.' },
      { name: 'ariaLabel', type: 'string', description: 'Accessible name for the <table>.' },
      { name: 'TwoLineCell', type: 'component', description: "Reusable value-over-caption cell: title, subtitle, titleWeight ('regular' | 'medium' | 'semibold', default 'regular'), titleColor (CSS colour, default var(--text-primary)), align ('left' | 'right'), lineGap (px, default 0), lineHeight ('default' 22/18 | 'inherit'), truncate (default false), tabularNumbers (default false)." },
      { name: 'Table (compound) rowHeight / variant / Cell isRowHeader', type: "number | 'auto', 'default' | 'borderless', boolean", default: "56, 'default', false", description: "Deprecated compound Table: body row height; 'borderless' drops row dividers and the white row fill; isRowHeader renders a <th scope=\"row\">." },
      { name: 'renderMobileCard / mobileEmpty', type: '(row, ctx) => ReactNode', description: 'Responsive card layout below the table breakpoint.' },
      { name: 'footer', type: 'ReactNode | cells[]', description: 'Footer row content (totals, etc.).' },
      { name: 'appearance', type: 'headerVariant, headerBg, cellPaddingX, rowHoverBg, …', description: "Visual knobs to match house styles. headerVariant: 'default' | 'filled' | 'capsule'." },
      { name: 'columnGroups', type: 'DataTableColumnGroup[]', description: "Header bands over runs of adjacent columns, drawn as a band row above the headings (<th colSpan scope=\"colgroup\">). Each: key, label?, icon? (Phosphor, drawn in the tone's gradient), tone? ('neutral' | 'blue' | 'green' | 'iris'; default blue and green in turn), columnKeys (data column keys and/or slot ids — DATA_TABLE_SELECTION_SLOT_ID for the checkboxes). A band starting after the first data column draws a divider down its band, heading and cells; a heading in no group spans both header rows. With groups, headerHeight is the whole header's height. Independent of groups (row groups)." },
      { name: 'edgePaddingX', type: 'number', description: "Inset (px) of the table's outer edges: the first cell's left and the last cell's right padding in every row." },
      { name: 'stickyHeader', type: 'boolean', default: 'false', description: "Headings stay at the top of the table's scroll box on the base surface, their bottom line (--input) drawn on the cells." },
      { name: 'maxBodyHeight / minBodyHeight', type: 'number | string', description: "Bound the table's scroll box (px or any CSS length); with maxBodyHeight it scrolls both ways." },
      { name: 'stickyLeadingColumnCount / scrollEdgeShadow', type: 'number, boolean', default: '0, false', description: 'Pin the first N cells of every row at the left edge (each pinned cell but the last needs a px width); scrollEdgeShadow adds a soft 12px edge once the table scrolls.' },
      { name: 'pinnedActions', type: '{ width, headerLabel?, buttonMaxWidth? }', description: "rowActions get their own trailing column pinned to the visible right edge: on hover mid-scroll, on every row (under the 'Action' heading) once scrolled to the end. buttonMaxWidth ends a longer label in an ellipsis." },
      { name: 'alwaysShowRowActions', type: 'boolean | (row) => boolean', default: 'false', description: 'Now also a per-row predicate (e.g. a total row whose one action stays up).' },
      { name: 'isSummaryRow', type: '(row) => boolean', description: 'Rows drawn as a summary: --surface-grey on every cell and a --border rule under the row.' },
      { name: 'rowHoverTransition', type: "'default' | 'none'", default: "'default'", description: "'none' drops the row's hover fade and the actions' fade, so pinned cells and the row fill together." },
      { name: 'Column.subLabel / headerTooltip / headerIcon', type: 'string, { title, explanation }, ReactNode', description: 'A richer heading: an 11.5px secondary line under the label (sorting then draws the 12px arrow pair), a hover tooltip naming the figure, an icon before the label. Ignored when headerCell is set.' },
      { name: 'GroupConfig.bandAppearance / isCollapsible / isOpen / onToggle / isHeaderHidden', type: "'custom' | 'section', boolean, boolean, () => void, boolean", default: "'custom', false, true, —, false", description: "'section' draws a 32px grey band with a hairline and header as its label, held at the left edge; isCollapsible makes it an accordion button (a closed group renders no rows); isHeaderHidden renders no band." },
    ],
    knobs: [
      { name: 'headerVariant', type: 'select', options: ['default', 'filled', 'capsule'], default: 'default' },
      { name: 'selectable', type: 'boolean', default: false },
      { name: 'loading', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'bar-chart',
    name: 'Bar Chart',
    description: 'A categorical bar graph for comparing values across labels.',
    category: 'Data Display',
    importName: 'BarChart',
    usageExample: `import { BarChart } from '@navanta-ai/design-system'

const data = [
  { label: 'Mon', value: 24 },
  { label: 'Tue', value: 18 },
  { label: 'Wed', value: 32 },
  { label: 'Thu', value: 28 },
  { label: 'Fri', value: 40 },
]

export default function Example() {
  return <BarChart data={data} color="var(--chart-2)" showValueLabels />
}`,
    props: [
      { name: 'data', type: 'ChartDatum[]', description: 'Data points containing label and numeric value.' },
      { name: 'height', type: 'number', default: '220', description: 'Chart height in pixels.' },
      { name: 'color', type: 'string', default: "'var(--chart-2)'", description: 'Bar fill color.' },
      { name: 'accessibilityMode', type: "'default' | 'colorblind-safe'", default: "'default'", description: 'Applies pattern overlays and outlines for color-blind-safe readability.' },
      { name: 'showGrid', type: 'boolean', default: 'true', description: 'Shows horizontal grid lines.' },
      { name: 'showYAxisLabels', type: 'boolean', default: 'true', description: 'Shows Y-axis value labels.' },
      { name: 'showValueLabels', type: 'boolean', default: 'false', description: 'Shows values above bars.' },
    ],
    knobs: [
      { name: 'dataset', type: 'select', options: ['weekly', 'monthly'], default: 'weekly' },
      { name: 'color', type: 'select', options: ['chart-1', 'chart-2', 'chart-3', 'success', 'warning'], default: 'chart-2' },
      { name: 'accessibilityMode', type: 'select', options: ['default', 'colorblind-safe'], default: 'default' },
      { name: 'showGrid', type: 'boolean', default: true },
      { name: 'showYAxisLabels', type: 'boolean', default: true },
      { name: 'showValueLabels', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'line-chart',
    name: 'Line Chart',
    description: 'A trend line graph for visualizing changes over time.',
    category: 'Data Display',
    importName: 'LineChart',
    usageExample: `import { LineChart } from '@navanta-ai/design-system'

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
}`,
    props: [
      { name: 'data', type: 'ChartDatum[]', description: 'Data points containing label and numeric value.' },
      { name: 'height', type: 'number', default: '220', description: 'Chart height in pixels.' },
      { name: 'lineColor', type: 'string', default: "'var(--chart-3)'", description: 'Line stroke color.' },
      { name: 'showArea', type: 'boolean', default: 'true', description: 'Renders an area fill below the line.' },
      { name: 'smooth', type: 'boolean', default: 'true', description: 'Uses curved interpolation between points.' },
      { name: 'showPoints', type: 'boolean', default: 'true', description: 'Shows point markers on each data point.' },
    ],
    knobs: [
      { name: 'dataset', type: 'select', options: ['weekly', 'monthly'], default: 'monthly' },
      { name: 'color', type: 'select', options: ['chart-1', 'chart-2', 'chart-3', 'success', 'warning'], default: 'chart-3' },
      { name: 'showGrid', type: 'boolean', default: true },
      { name: 'showArea', type: 'boolean', default: true },
      { name: 'smooth', type: 'boolean', default: true },
      { name: 'showPoints', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'donut-chart',
    name: 'Donut Chart',
    description: 'A part-to-whole ring with a figure in the middle and a legend that gives each part its value. From the chart set (needs recharts).',
    category: 'Data Display',
    importName: 'ChartDonut',
    importPath: '@navanta-ai/design-system/charts',
    usageExample: `// npm install @navanta-ai/design-system recharts
import { ChartColor, ChartDonut } from '@navanta-ai/design-system/charts'

const cases = [
  { key: 'done', label: 'Done', value: 18, fill: ChartColor.Blue },
  { key: 'waiting', label: 'Waiting', value: 12, fill: ChartColor.Sky },
  { key: 'returned', label: 'Returned', value: 10, fill: ChartColor.Orange },
]

export default function Example() {
  return <ChartDonut title="Cases by state" centerLabel="cases" slices={cases} />
}`,
    props: [
      { name: 'slices', type: 'ChartDonutSlice[]', description: 'The parts in ring order, clockwise from twelve o’clock: key, label, value, fill? (default: the chart palette by position). Negative values count as 0.' },
      { name: 'title / description', type: 'string / string', description: 'The ring’s accessible name (read with the centre figure) and an optional longer description.' },
      { name: 'total', type: 'number', default: 'the sum of the slices', description: 'The whole. More than the sum: the rest of the ring is a --chart-grid track. Less than the sum is ignored.' },
      { name: 'centerValue / centerLabel', type: 'string / string', default: 'the whole / none', description: 'The 24px figure in the middle, and a 12px line over it.' },
      { name: 'formatValue', type: '(value: number) => string', default: '"1,240"', description: 'Formats the centre figure and the legend values.' },
      { name: 'legendValue', type: "'value' | 'share' | 'of-total'", default: "'value'", description: 'What follows each legend label: 18, 45% or 18/40 (read “18 of 40”).' },
      { name: 'legendPosition', type: "'bottom' | 'right' | 'left'", default: "'bottom'", description: 'Under the ring in a row, or beside it in a column with each value at the line’s end.' },
      { name: 'showLegend', type: 'boolean', default: 'true', description: 'false hides the legend; its list stays for screen readers.' },
      { name: 'size / thickness', type: 'number / number', default: '168 / 18', description: 'The ring’s outer diameter and width, in px.' },
      { name: 'arc', type: 'number (0.25–1)', default: '1', description: 'How much of the circle the ring takes; below 1 it opens at the upper left.' },
      { name: 'isLoading', type: 'boolean', default: 'false', description: 'A grey ring, centre and legend; the chart is aria-busy and named “… Loading…”.' },
      { name: 'isAnimated', type: 'boolean', default: 'false', description: 'Animates the slices in, honouring prefers-reduced-motion.' },
    ],
    knobs: [
      { name: 'legendPosition', type: 'select', options: ['bottom', 'right', 'left'], default: 'bottom' },
      { name: 'legendValue', type: 'select', options: ['value', 'share', 'of-total'], default: 'value' },
      { name: 'arc', type: 'select', options: ['1', '0.75'], default: '1' },
      { name: 'showLegend', type: 'boolean', default: true },
      { name: 'loading', type: 'boolean', default: false },
    ],
    accessibility: 'The ring is one role="img" named "<title>. <centre figure> <centre label>"; the legend is a list with each value. With showLegend={false} the list stays, visually hidden. Nothing in the chart takes focus.',
  },
  {
    slug: 'breadcrumbs',
    name: 'Breadcrumbs',
    description: 'Displays the path to the current resource using a hierarchy of links.',
    category: 'Layout',
    importName: 'Breadcrumbs',
    props: [
      { name: 'items', type: 'BreadcrumbItem[]', description: 'Array of items with label, href, and onClick handler.' },
      { name: 'maxItems', type: 'number', description: 'Maximum number of items to show before collapsing inner items with ellipsis.' },
      { name: 'separator', type: 'ReactNode', description: 'Custom separator element.' },
    ],
    knobs: [
      { name: 'maxItems', type: 'select', options: ['0', '3'], default: '0' },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    description: 'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
    category: 'Feedback',
    importName: 'Tooltip',
    props: [
      { name: 'content', type: 'ReactNode', description: 'The content to display inside the tooltip.' },
      { name: 'side', type: "'top' | 'right' | 'bottom' | 'left'", default: "'top'", description: 'The preferred side of the trigger to render against when open.' },
      { name: 'align', type: "'start' | 'center' | 'end'", default: "'center'", description: 'The preferred alignment against the trigger.' },
      { name: 'delay', type: 'number', default: '300', description: 'Duration in milliseconds before the tooltip appears.' },
      { name: 'variant', type: "'default' | 'inverse'", default: "'default'", description: 'Both use the theme-inverse surface (dark bubble in light theme, light in dark theme). inverse adds the HMTX curved pointer aimed at the trigger (SideNav rail style); default is a plain bubble. The tooltip is portaled to <body>, so an overflow:hidden ancestor never clips it.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['default', 'inverse'], default: 'default' },
      { name: 'side', type: 'select', options: ['top', 'right', 'bottom', 'left'], default: 'top' },
      { name: 'align', type: 'select', options: ['start', 'center', 'end'], default: 'center' },
      { name: 'delay', type: 'select', options: ['0', '300', '700'], default: '300' },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    description: 'An image element with a fallback for representing the user.',
    category: 'Data Display',
    importName: 'Avatar',
    props: [
      { name: 'src', type: 'string', description: 'The image source URL.' },
      { name: 'alt', type: 'string', default: "'Avatar'", description: 'Alternative screen reader text.' },
      { name: 'initials', type: 'string', description: 'Initials to show if the image is missing.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Size of the avatar.' },
      { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Shape of the avatar.' },
      { name: 'status', type: "'online' | 'offline' | 'away' | 'busy' | 'none'", description: 'An optional status indicator bubble.' },
      { name: 'appearance', type: "'flat' | 'plate'", default: "'flat'", description: 'plate = a small glass plate: lit top, shaded bottom, a glint inside the rim, a tight drop shadow, initials in 600 centred on their capitals.' },
      { name: 'tone', type: '{ background: string; foreground: string }', description: 'The disc fill and initials colour (any CSS colour, e.g. a color-mix of two shades).' },
      { name: 'avatarToneFromName(name)', type: '(name: string) => AvatarTone', description: 'A stable tone for a name (trimmed, any case) from 8 token pairs, light and dark: blue, sky, cyan, teal, green, amber, orange, slate. avatarTones holds the set.' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'md' },
      { name: 'shape', type: 'select', options: ['circle', 'square'], default: 'circle' },
      { name: 'status', type: 'select', options: ['none', 'online', 'offline', 'away', 'busy'], default: 'none' },
    ],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    description: 'Displays a placeholder preview of content before the data gets loaded to reduce load-time frustration. Blocks are decorative (aria-hidden); wrap a loading region in SkeletonGroup to announce it. DataTable, TableShell and the KPI cards have their own isLoading built on this primitive.',
    category: 'Feedback',
    importName: 'Skeleton',
    props: [
      { name: 'variant', type: "'text' | 'circular' | 'rectangular' | 'rounded'", default: "'text'", description: 'The visual style of the skeleton.' },
      { name: 'width', type: 'string | number', description: 'Overrides the default width.' },
      { name: 'height', type: 'string | number', description: 'Overrides the default height.' },
      { name: 'count', type: 'number', default: '1', description: 'Number of repeating skeleton lines to render.' },
      { name: 'animate', type: 'boolean', default: 'true', description: 'Whether to show the pulse animation. The pulse only runs under prefers-reduced-motion: no-preference (motion-safe), so reduced-motion users get a static block.' },
      { name: 'SkeletonGroup', type: 'component', description: 'Accessible wrapper for a loading region. Renders role="status" + aria-live="polite" + aria-busy="true" with a visually hidden label; the Skeleton blocks inside stay aria-hidden. Mount it in place of the content, laid out like the loaded state, and unmount it when the data lands.' },
      { name: 'SkeletonGroup.label', type: 'string', default: "'Loading…'", description: 'What is loading, read by screen readers (e.g. "Loading orders…").' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['text', 'circular', 'rectangular', 'rounded'], default: 'text' },
      { name: 'animate', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    description: 'Displays an indicator showing the completion progress of a task.',
    category: 'Feedback',
    importName: 'Progress',
    props: [
      { name: 'value', type: 'number', description: 'The progress value.' },
      { name: 'max', type: 'number', default: '100', description: 'The maximum progress value.' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error' | 'neutral'", default: "'default'", description: 'Visual style of the progress bar (neutral = black/charcoal).' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Height of the linear progress track.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Whether the progress is indeterminate.' },
      { name: 'showLabel', type: 'boolean', default: 'false', description: 'Whether to display the percentage label.' },
      { name: 'striped', type: 'boolean', default: 'false', description: 'Adds zebra stripes to the linear progress bar.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Muted, non-interactive state — fill switches to the neutral grey gradient.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['default', 'success', 'warning', 'error', 'neutral'], default: 'default' },
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'circularSize', type: 'select', options: ['48', '64', '80'], default: '48' },
      { name: 'striped', type: 'boolean', default: false },
      { name: 'indeterminate', type: 'boolean', default: false },
      { name: 'disabled', type: 'boolean', default: false },
      { name: 'showLabel', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    description: 'Allows the user to select a specific page from a range of pages.',
    category: 'Data Display',
    importName: 'Pagination',
    props: [
      { name: 'total', type: 'number', description: 'Total number of data items.' },
      { name: 'page', type: 'number', description: 'The current active page.' },
      { name: 'onChange', type: '(page: number) => void', description: 'Callback fired when page changes.' },
      { name: 'pageSize', type: 'number', default: '10', description: 'Number of items per page.' },
      { name: 'siblingCount', type: 'number', default: '1', description: 'Number of pages to show around current page before folding.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Size of the pagination items.' },
      { name: 'showEdges', type: 'boolean', default: 'true', description: 'Whether to show previous/next buttons.' },
      { name: 'showRange', type: 'boolean', default: 'false', description: '"21–40 of 312" on the left, pages on the right; read out when the page changes. formatPageRange(page, pageSize, total) gives the same text.' },
    ],
    knobs: [
      { name: 'total', type: 'select', options: ['10', '50', '100', '1000'], default: '100' },
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'siblingCount', type: 'select', options: ['0', '1', '2'], default: '1' },
      { name: 'showEdges', type: 'boolean', default: true },
      { name: 'showRange', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'kpi',
    name: 'KPI',
    description: 'Dashboard-ready key performance indicator cards for stat, progress, comparison, and breakdown use cases.',
    category: 'Data Display',
    importName: 'KpiStatCard',
    usageExample: `import { KpiGrid, KpiProgressCard, KpiStatCard } from '@navanta-ai/design-system'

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
}`,
    props: [
      { name: 'KpiStatCard', type: 'Component', description: 'The breakdown-card composition (title + standard info icon, HERO value, token frame) with the up/down/neutral trend badge kept intact, bottom-pinned. `info` (boolean | string) shows the standard Info icon; optional subtitle/sparkline row under the badge. `layout`/`compactAt` are deprecated.' },
      { name: 'KpiProgressCard', type: 'Component', description: 'The breakdown-card layout (title + standard info icon, value, single-line detail; token-defined padding/min-height/gap) with a progress bar as the bottom row. `info` (boolean | string) shows the standard Info icon; tone/progressColor/progressGradient drive the bar. `layout`/`compactAt` are deprecated (always the vertical stack).' },
      { name: 'KpiBreakdownCard', type: 'Component', description: 'Vertical stack of title + value + a single-line breakdown/detail line (subtitle) in primary text. Token-defined padding/min-height/gap; `info` (boolean | string) shows the standard, non-replaceable Info icon (string = tooltip). No trend or progress.' },
      { name: 'KpiComparisonCard', type: 'Component', description: 'Shows current value with a previous-period comparison row.' },
      { name: 'KpiTrendBadge', type: 'Component', description: 'Compact trend badge for up/down/neutral states.' },
      { name: 'KpiGrid', type: 'Component', description: 'Responsive KPI layout grid. columns (number, default 4): 1–4 collapse at breakpoints, any other count is a fixed repeat(N, minmax(0, 1fr)). responsive (default true): false keeps the column count at every width. gap (\'default\' 12px | \'compact\' 8px).' },
      { name: 'density', type: "'default' | 'compact' (KpiStatCard, KpiBreakdownCard)", default: "'default'", description: 'compact = the small fact card: 8px padding/radius, no min-height, 1px border (borderColor), no shadow, 12/18 label, 14/22/500 value.' },
      { name: 'valueNext', type: 'string (KpiStatCard, KpiBreakdownCard)', description: 'Renders value → valueNext: current value muted, next in --text-accent, arrow between.' },
      { name: 'onValueClick', type: '() => void (KpiStatCard, KpiBreakdownCard)', description: 'Renders the value as a link-styled button (--text-link).' },
      { name: 'borderColor', type: 'string (compact density)', default: 'var(--border)', description: 'Border colour of the compact card (any CSS colour).' },
      { name: 'valueNextColor', type: 'string (KpiStatCard, KpiBreakdownCard)', default: 'var(--text-accent)', description: 'Colour of valueNext (any CSS colour).' },
      { name: 'valueUnit', type: 'string (default density)', description: 'A smaller unit after the value — "5 stores": 14/22/500 muted, on the figure baseline, 6px after it.' },
      { name: 'nextCaption', type: 'string (compact density)', description: 'Caption under a value → valueNext pair (only with valueNext).' },
      { name: 'headerAside', type: 'ReactNode (compact density)', description: 'Content at the end of the label row (a reset link); the label truncates before it.' },
      { name: 'valueSlot', type: 'ReactNode (compact density)', description: 'Content in place of the value (a NumberStepper), in a row at least 28px tall.' },
      { name: 'KpiGrid columns (per breakpoint)', type: '{ base?, sm?, md?, lg?, xl? }', description: 'A count per breakpoint, e.g. { base: 1, sm: 2, xl: 5 }; a breakpoint left out keeps the count below it (responsive is then ignored).' },
      { name: 'isLoading', type: 'boolean (all KPI cards)', default: 'false', description: 'Initial-load state: keeps the card chrome, title, info/icon and static labels and skeletonises the figures (value, trend badge, detail line, previous value, progress fill) at their real sizes. The card is aria-busy and reads "Loading…" in place of the value.' },
      { name: 'onOpen', type: '(event) => void (KpiStatCard, KpiBreakdownCard)', description: 'The whole card opens: a full-card button under the content, named "title: value" and described by the detail line, with a pointer, a hover shadow and a 2px focus ring. Controls inside keep their own clicks. Not while loading.' },
      { name: 'href', type: 'string (KpiStatCard, KpiBreakdownCard)', description: 'The whole card is a link (<a href>). onOpen still runs first on click; call event.preventDefault() to route in the app.' },
      { name: 'infoPlacement', type: "'title' | 'value' (KpiStatCard, KpiBreakdownCard)", default: "'title'", description: 'Where the info icon sits. With a string `info` the icon is a button: Tab reaches it and shows the tooltip.' },
      { name: 'isAiAttributed', type: 'boolean (KpiStatCard, KpiBreakdownCard)', default: 'false', description: 'An agent produced the figure: the AI star before the title, an --ai-surface wash and an --ai-border edge.' },
    ],
    knobs: [
      { name: 'variant', type: 'select', options: ['stat', 'progress', 'breakdown'], default: 'stat' },
      { name: 'cardWidth', type: 'select', options: ['320', '280'], default: '320' },
      { name: 'trend', type: 'select', options: ['up', 'down', 'neutral'], default: 'up' },
      { name: 'label', type: 'text', default: 'Open Orders' },
      { name: 'number', type: 'text', default: '18' },
      { name: 'percentage', type: 'text', default: '78.5' },
      {
        name: 'progressColor',
        type: 'select',
        options: [
          'brand',
          'success',
          'warning',
          'destructive',
          'info',
        ],
        default: 'destructive',
      },
      { name: 'showInfo', type: 'boolean', default: true },
      { name: 'loading', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'slider',
    name: 'Slider',
    description: 'An input element where the user selects a value from within a given range.',
    category: 'Forms',
    importName: 'Slider',
    props: [
      { name: 'value', type: 'number[]', description: 'The controlled value array (e.g., [50] or [20, 80]).' },
      { name: 'defaultValue', type: 'number[]', default: '[0]', description: 'The default value array.' },
      { name: 'min', type: 'number', default: '0', description: 'The minimum allowed value.' },
      { name: 'max', type: 'number', default: '100', description: 'The maximum allowed value.' },
      { name: 'step', type: 'number', default: '1', description: 'The increment/decrement step.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the slider is disabled.' },
      { name: 'label', type: 'string', description: 'An optional textual label.' },
      { name: 'showValue', type: 'boolean', default: 'false', description: 'Whether to display the exact selected value.' },
    ],
    knobs: [
      { name: 'circle', type: 'select', options: ['single', 'range'], default: 'single' },
      { name: 'step', type: 'select', options: ['1', '5', '10'], default: '1' },
      { name: 'showValue', type: 'boolean', default: true },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'datepicker',
    name: 'Date Picker',
    description: 'A component that allows users to select a date from a calendar. The calendar is portalled and fixed against the field, so a Dialog or a scrolling parent never clips it; one click picks and closes.',
    category: 'Forms',
    importName: 'DatePicker',
    props: [
      { name: 'value', type: 'Date | null', description: 'The selected date.' },
      { name: 'onChange', type: '(date: Date | null) => void', description: 'Callback when date is selected.' },
      { name: 'placeholder', type: 'string', default: "'Select date'", description: 'Placeholder for empty state.' },
      { name: 'label', type: 'string', description: 'Input label element.' },
      { name: 'helperText', type: 'string', description: 'Instructive text below the field.' },
      { name: 'error', type: 'string | boolean', description: 'Error message and styling trigger.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the picker is intractable.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Trigger dimensions height.' },
    ],
    accessibility: 'The field is a button (aria-haspopup="dialog", aria-expanded). The calendar is a non-modal dialog ("Date picker") portalled to <body>, fixed under the field (over it when only that fits), z 110. Opening moves focus to the picked day, else today, else the first open day; Tab stays in the calendar; Escape closes it and returns focus to the field, without closing a Dialog around it; a pick closes it and returns focus.',
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'disabled', type: 'boolean', default: false },
      { name: 'error', type: 'boolean', default: false },
      { name: 'helperText', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'daterangepicker',
    name: 'Date Range Picker',
    description:
      'A two-segment field that picks a start and end date on a dual-month calendar. The start can be locked so only the end moves; unit="week" picks whole weeks, Monday to Sunday. The panel is portalled and fixed against the field, so a Dialog never clips it.',
    category: 'Forms',
    importName: 'DateRangePicker',
    props: [
      { name: 'startDate', type: 'string', description: 'Range start as ISO yyyy-mm-dd. An empty string shows the placeholder.' },
      { name: 'endDate', type: 'string', description: 'Range end as ISO yyyy-mm-dd. An empty string shows the placeholder.' },
      { name: 'onChange', type: '(startIso: string, endIso: string) => void', description: 'Called on Done with both ends as ISO yyyy-mm-dd.' },
      { name: 'placeholder', type: 'string', description: 'Text for an empty segment. Defaults to "Start" / "End".' },
      { name: 'startLocked', type: 'boolean', default: 'false', description: 'Fix the start and let only the end move.' },
      { name: 'minDate', type: 'Date', description: 'Earliest selectable day. Month paging stops at its month.' },
      { name: 'maxDate', type: 'Date', description: 'Latest selectable day. Month paging stops at its month.' },
      { name: 'yearsAhead', type: 'number', default: '5', description: 'How many years ahead the year jump offers when maxDate does not cap it.' },
      { name: 'align', type: "'start' | 'end'", default: "'start'", description: 'Which edge the panel anchors to.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Render a read-only field with no popover.' },
      { name: 'label', type: 'string', default: "'Select date range'", description: 'Accessible name for the panel.' },
      { name: 'unit', type: "'day' | 'week'", default: "'day'", description: 'What a click picks. week: its whole week, Monday to Sunday (rows start on Monday); onChange gets the first Monday and the last Sunday. A week cut by minDate or maxDate stops at that day; a committed range that isn\'t whole weeks snaps to them on open.' },
    ],
    knobs: [
      { name: 'unit', type: 'select', options: ['day', 'week'], default: 'day' },
      { name: 'startLocked', type: 'boolean', default: false },
      { name: 'minDate', type: 'boolean', default: true },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'dropzone',
    name: 'Dropzone',
    description: 'A drag-and-drop zone for uploading files.',
    category: 'Forms',
    importName: 'Dropzone',
    props: [
      { name: 'variant', type: "'box' | 'button'", default: "'box'", description: "'button' renders an outline small upload Button (icon + label) over the same hidden file input; files can still be dropped on it." },
      { name: 'onFilesAdded', type: '(files: File[]) => void', description: 'Callback fired when files are selected or dropped.' },
      { name: 'files', type: 'DropzoneFile[]', description: 'List of currently selected files.' },
      { name: 'onFileRemove', type: '(id: string) => void', description: 'Callback fired when a file is removed.' },
      { name: 'multiple', type: 'boolean', default: 'true', description: 'Whether multiple files can be selected.' },
      { name: 'accept', type: 'string', description: 'Comma-separated list of accepted file types (e.g., "image/*, .pdf").' },
      { name: 'maxSize', type: 'number', description: 'Maximum file size in bytes.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Whether the dropzone is disabled.' },
      { name: 'label', type: 'string', default: "'Click or drag files to upload' (box) / 'Upload' (button)", description: 'Primary textual instruction.' },
      { name: 'description', type: 'string', description: 'Secondary instructional text.' },
    ],
    knobs: [
      { name: 'multiple', type: 'boolean', default: true },
      { name: 'disabled', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'page-heading',
    name: 'Page Heading',
    description:
      'A page header with the large Christy AI star (single four-point spark, AiStar variant="large"), a neutral title, an optional subtitle and optional page actions at the end of the row (they wrap under the title when the heading has less than 280px). Used at the top of a view.',
    category: 'Layout',
    importName: 'PageHeading',
    usageExample: `import { Button, PageHeading } from '@navanta-ai/design-system'

export default function Example() {
  return <PageHeading title="Order Dashboard" actions={<Button variant="outline">Upload a document</Button>} />
}`,
    props: [
      { name: 'title', type: 'string', description: 'Page title (neutral text-primary).' },
      { name: 'subtitle', type: 'string', description: 'Optional line below the title (neutral text-secondary). Leave it out unless people act on it; a lone title centres on the star.' },
      { name: 'actions', type: 'ReactNode', description: 'Optional page buttons at the end of the heading row, 8px apart. With less than 280px for the heading they wrap under it.' },
    ],
    knobs: [
      { name: 'title', type: 'text', default: 'Order Dashboard' },
      { name: 'subtitle', type: 'text', default: '' },
      { name: 'actions', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    description:
      'A non-modal panel anchored to a trigger (or pinned to a viewport corner) — focuses its first control, traps Tab, and closes on Escape or an outside click.',
    category: 'Feedback',
    importName: 'Popover',
    usageExample: `import { Popover, Button } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <Popover label="Filters" trigger={({ triggerProps }) => <Button variant="outline" {...triggerProps}>Filters</Button>}>
      {({ close }) => <Button onClick={close}>Apply</Button>}
    </Popover>
  )
}`,
    props: [
      { name: 'trigger', type: '(props: PopoverTriggerProps) => ReactNode', description: 'Renders the trigger; spread triggerProps onto your <button>. Optional when controlled and opened from elsewhere (anchorRef).' },
      { name: 'children', type: 'ReactNode | ({ close }) => ReactNode', description: 'Panel content; the function form receives close.' },
      { name: 'align', type: "'start' | 'end'", default: "'end'", description: 'Horizontal alignment of an anchored panel relative to the trigger.' },
      { name: 'label', type: 'string', description: 'Accessible label for the panel (role="dialog").' },
      { name: 'open / onOpenChange', type: 'boolean, (open: boolean) => void', default: 'uncontrolled', description: 'Controlled open state and its change callback.' },
      { name: 'anchorRef', type: 'RefObject<HTMLElement>', description: 'The element that opens a trigger-less popover: excluded from the outside-click close, and focus returns to it on Escape.' },
      { name: 'viewportPosition', type: '{ top?, right?, bottom?, left? } (px)', default: 'anchored below the trigger', description: 'Pins the panel with position: fixed at these viewport offsets (align is then ignored).' },
      { name: 'width', type: 'number', default: 'content width', description: 'Panel width in px.' },
      { name: 'minWidth', type: 'number', default: '240', description: 'Panel minimum width in px.' },
      { name: 'radius', type: 'number', default: '10', description: 'Panel corner radius in px.' },
      { name: 'shadow', type: "'menu' | 'dropdown'", default: "'menu'", description: "Panel elevation: --shadow-menu or the heavier --shadow-dropdown." },
      { name: 'padding', type: 'number', default: '8', description: 'Panel padding in px.' },
      { name: 'zIndex', type: 'number', default: '50', description: 'Panel stacking order.' },
      { name: 'withinPortal', type: 'boolean', default: 'false', description: 'Renders the panel into document.body so a scrolling or clipping ancestor cannot cut it off (pair with viewportPosition).' },
      { name: 'viewportPadding', type: 'number', description: 'Keeps a viewportPosition panel at least this many px inside the window (measured after render).' },
      { name: 'shouldCloseOnScroll', type: 'boolean', default: 'false', description: 'Closes when anything outside the panel scrolls.' },
      { name: 'enterAnimation', type: "'none' | 'fade-up'", default: "'none'", description: 'fade-up rises 8px as it fades in (0.14s); skipped under prefers-reduced-motion.' },
      { name: 'initialFocus', type: "'first-focusable' | 'panel' | 'none'", default: "'first-focusable'", description: "What takes focus when the panel opens; 'none' leaves it (a field inside with autoFocus keeps it)." },
      { name: 'borderColor', type: 'string', description: 'Panel border colour. Default: the --border-default token.' },
      { name: 'dismissExemptSelector', type: 'string', default: '\'[role="listbox"],[role="menu"],[role="dialog"]\'', description: 'A press outside the panel inside a match does not close it. Pass \'[role="listbox"]\' so a press elsewhere in a surrounding dialog closes it.' },
      { name: 'className / panelClassName', type: 'string', description: 'Classes for the wrapper / the panel.' },
    ],
    knobs: [{ name: 'align', type: 'select', options: ['end', 'start'], default: 'end' }],
  },
  {
    slug: 'side-nav',
    name: 'Side Navigation',
    description:
      'The standard portal side navigation (from the HMTX portal): a 48px collapsed icon rail with tooltips that is always visible, plus a 256px expanded panel that slides over it with a backdrop. Grouped sections with uppercase labels, Phosphor icons (bold at rest, fill when active), a settings gear, and a user block that anchors a profile menu.',
    category: 'Layout',
    importName: 'SideNav',
    usageExample: `import { SideNav } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'sections', type: 'SideNavSection[]', description: 'Grouped nav items: { label?, items: { key, label, icon, href?, badge?, railWord? }[] }. Icons are Phosphor components (rendered bold; fill when active). badge: a count on the icon, shown above 0 (--side-nav-badge-background / --side-nav-badge-foreground). railWord: the word under the rail icon with railLabels="words" (default label).' },
      { name: 'activeKey', type: 'string', description: 'key of the active item — gets the active fill and icon treatment.' },
      { name: 'onNavigate', type: '(item: SideNavItem) => void', description: 'Called on item click (also collapses the expanded panel).' },
      { name: 'expanded', type: 'boolean', description: 'Controlled expanded state; pair with onExpandedChange. Omit for uncontrolled (defaultExpanded).' },
      { name: 'defaultExpanded', type: 'boolean', default: 'false', description: 'Uncontrolled initial expanded state.' },
      { name: 'onExpandedChange', type: '(expanded: boolean) => void', description: 'Fires when the panel expands/collapses.' },
      { name: 'logo', type: 'React.ReactNode', description: 'Expanded-panel logo (full wordmark).' },
      { name: 'logoCollapsed', type: 'React.ReactNode', description: 'Rail logo (monogram).' },
      { name: 'user', type: 'SideNavUser', description: '{ name, description?, initials?, avatarSrc?, color? } — renders the bottom user block.' },
      { name: 'onUserClick', type: "(anchor: 'rail' | 'panel') => void", description: 'User block click — anchor tells which surface to anchor a profile dropdown to.' },
      { name: 'onSettingsClick', type: '() => void', description: 'Renders the gear button on the rail when provided.' },
      { name: 'overlayIn', type: "'viewport' | 'container'", default: "'viewport'", description: 'Whether the expanded panel + backdrop overlay the viewport (fixed) or the nearest positioned ancestor (absolute).' },
      { name: 'railLabels', type: "'none' | 'words'", default: "'none'", description: 'words: one word (10/12, 500; 600 when active) under each rail icon; the rail widens to 72px and its page buttons to 56px wide, 48px tall at least. The rail and panel carry data-side-nav="rail" / "panel" as styling hooks.' },
    ],
    knobs: [
      { name: 'expanded', type: 'boolean', default: false },
      { name: 'user', type: 'boolean', default: true },
      { name: 'settings', type: 'boolean', default: true },
    ],
  },
  {
    slug: 'table-shell',
    name: 'Table Shell',
    description:
      'Reusable table chrome — a titled container with a unified filter bar (search + dropdowns + chips + insight filters via the `facets` model), a table body, and a footer with item count, pagination, and page-size controls. Saved-view tabs stay a separate axis.',
    category: 'Data Display',
    importName: 'TableShell',
    usageExample: `import { TableShell, Table, Input } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'title', type: 'string', description: 'Table title shown in the header.' },
      { name: 'icon', type: 'Icon', description: 'Phosphor icon rendered next to the title.' },
      { name: 'totalItems', type: 'number', description: 'Total filtered item count (drives pagination).' },
      { name: 'currentPage', type: 'number', description: 'Current page (1-based).' },
      { name: 'onPageChange', type: '(page: number) => void', description: 'Page change handler.' },
      { name: 'pageSize', type: 'number', description: 'Items per page.' },
      { name: 'onPageSizeChange', type: '(size: number) => void', description: 'Page size change handler.' },
      { name: 'pageSizeOptions', type: 'number[]', default: '[10, 25, 50]', description: 'Available page size options.' },
      { name: 'searchValue / onSearchChange', type: 'string / (v) => void', description: 'Providing onSearchChange renders the built-in toolbar search (consumer owns filtering).' },
      { name: 'searchPlaceholder', type: 'string', default: "'Search'", description: 'Placeholder for the built-in search field.' },
      { name: 'facets', type: 'FilterFacet[]', description: 'UNIFIED filter bar (recommended) — search + dropdowns + chips + insight filters as ONE band. A FilterFacet is kind:"select" (single-select, reuses Select), kind:"toggle-group" (multi-select chips), or kind:"toggle" (a boolean insight like "High demand"/"This week"). promoted shows inline; the rest auto-collapse into a "More filters" popover. Array order = layout order; group sections the popover. Consumer-declared insight facets need zero component changes. When set, the legacy filters/filterChips/activeFilters props are ignored.' },
      { name: 'maxInlineChips', type: 'number', default: '5', description: 'Max inline filter CONTROLS before the rest demote into the "More filters" dropdown — a multi-select group counts one control per option.' },
      { name: 'moreFiltersLabel', type: 'ReactNode', default: "'More filters'", description: 'Trigger label for the overflow popover.' },
      { name: 'filters', type: 'ReactNode', description: 'DEPRECATED (prefer facets). Filter controls at the right of the toolbar (e.g. Select dropdowns).' },
      { name: 'activeFilters', type: 'ActiveFilter[]', description: 'DEPRECATED (prefer facets). Active filters as removable pills. Each item has key, label, value, onRemove.' },
      { name: 'onClearAllFilters', type: '() => void', description: 'Called when "Clear all" is clicked (also fired for facets after each facet is reset).' },
      { name: 'filterChips', type: 'FilterChip[]', description: 'DEPRECATED (prefer a facets toggle-group). Open pill-style toggle chips. Each chip has key, label, variant?, icon?, count?, active, onToggle.' },
      { name: 'filterChipsLabel', type: 'ReactNode', description: 'DEPRECATED. Optional leading label for the legacy filter chip row.' },
      { name: 'tabs / activeTab / onTabChange', type: 'TabItem[] / string / (id) => void', description: 'Optional tab row for quick filtering, with count badges (TabItem.badge).' },
      { name: 'customize', type: 'boolean', default: 'true', description: 'The Customize action (gear) is integral to the heading and shown by default. Set false to omit it.' },
      { name: 'columns', type: 'readonly TableColumn[]', description: 'Provide columns to get the BUILT-IN Customize popover (per-column show/hide + drag-reorder), auto-populated from this list — pass the SAME columns your table renders (a DataTable’s Column[] is assignable directly: shared key/label/alwaysVisible). The FIRST column is FIXED (always shown, not reorderable). TableColumn = { key, label, hideable?, hidden?, alwaysVisible? }.' },
      { name: 'visibleKeys / onVisibleKeysChange', type: 'string[] / (keys) => void', description: 'STANDARD controlled model, shared with DataTable’s visibleKeys: Customize edits emit the next ordered visible keys — feed the same state to your DataTable. Visibility = membership; order = the array (hidden columns listed after). Prefer this over onColumnsChange.' },
      { name: 'onColumnsChange', type: '(cols: TableColumn[]) => void', description: 'LEGACY alternative to visibleKeys — emits the columns with mutated hidden flags + new order. Used only when visibleKeys is not set. Reflect the order + hidden flags when you render the header + cells.' },
      { name: 'onCustomize / customizeLabel', type: '() => void / string', description: 'customizeLabel sets the button text. onCustomize is the fallback handler used only when columns is NOT provided.' },
      { name: 'header', type: 'ReactNode', description: 'Extra header slot above the body (filter chips, banners).' },
      { name: 'emptyState / noResultsState', type: 'ReactNode', description: 'INTEGRAL empty handling. When totalItems === 0, TableShell paints the screen centered with column headers still visible — emptyState for no data, noResultsState when isFiltered. Pass an <EmptyState>; render just the header (no rows) in children.' },
      { name: 'isFiltered', type: 'boolean', description: 'Whether search/filters are active — selects noResultsState over emptyState.' },
      { name: 'isLoading', type: 'boolean', default: 'false', description: 'The query is in flight. emptyState/noResultsState are never shown, the body is aria-busy and announces loadingLabel, the toolbar stays usable; with an unknown total (totalItems === 0) the footer count is a skeleton and pagination is hidden instead of "No results". A DataTable in children inherits it (skeleton rows sized to the rows on screen, else pageSize) — pass isLoading once, on the shell.' },
      { name: 'loadingLabel', type: 'string', default: "'Loading…'", description: 'Screen-reader announcement while isLoading.' },
      { name: 'children', type: 'ReactNode', description: 'The table — a <Table> with header + rows. When totalItems === 0, render just the header; TableShell shows emptyState/noResultsState. (Table.Empty still works for fully custom bodies.)' },
      { name: 'isHeadingHidden', type: 'boolean', default: 'false', description: 'Render no heading row (title + Customize).' },
      { name: 'headingActions', type: 'ReactNode', description: 'Controls at the end of the heading row, just before Customize.' },
      { name: 'tabsAccessory', type: 'ReactNode', description: 'Content at the right end of the tabs row; the tabs take the rest.' },
      { name: 'toolbarPaddingTop', type: 'number', default: '16', description: 'Top padding (px) of the search/filters toolbar.' },
      { name: 'isPagerHidden', type: 'boolean', default: 'false', description: 'Render no footer (count, pagination, page size).' },
      { name: 'bodyMinHeight', type: 'number', default: '320', description: "The body's minimum height (px); 0 lets a short table hug its rows." },
      { name: 'customizeListOptions', type: 'ColumnCustomizeListOptions', description: 'Passed to the built-in Customize list: headingLabel, headingCase, fixedLabel, suggestions, suggestionsHeading, suggestionsHeadingColor, suggestionAddLabel, children.' },
      { name: 'ColumnCustomizeList', type: 'component', description: "The Customize list, exported: columns, visibleKeys + onVisibleKeysChange (or onChange), headingLabel ('Customize columns'), headingCase ('upper' | 'sentence'), fixedLabel ('Fixed'), suggestions ({ key, reason }[]), suggestionsHeading, suggestionsHeadingColor, suggestionAddLabel, children." },
    ],
    knobs: [],
  },
  {
    slug: 'empty-state',
    name: 'Empty State',
    description:
      'A centered "nothing here" screen with an optional nested-ring icon, title, description, an optional inline link, and an action. Use it for first-time/empty states (offer a primary CTA) and no-results states (offer a way to clear); set `kind` for loading, error and offline in the same layout. TableShell renders it automatically when a table is empty.',
    category: 'Feedback',
    importName: 'EmptyState',
    usageExample: `import { EmptyState, Button } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'icon', type: 'ReactNode', description: 'Optional icon shown inside concentric rings (pass a sized node, e.g. <Star weight="duotone" />). Rendered at 32px.' },
      { name: 'title', type: 'string', description: 'Headline (18px semibold).' },
      { name: 'description', type: 'ReactNode', description: 'Supporting line(s) below the title (14px).' },
      { name: 'link', type: '{ label: string; onClick?: () => void; href?: string }', description: 'A text link rendered directly under the description (medium, underlined, --text-link). Use for "search instead" affordances; for a Button CTA use action.' },
      { name: 'action', type: 'ReactNode', description: 'Optional separated action area below — typically a Button (primary CTA or "Clear filters").' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Vertical padding scale.' },
      { name: 'kind', type: "'empty' | 'loading' | 'error' | 'offline'", description: 'Which state it is. Sets a default icon (empty: tray; loading: a spinner that holds still with reduced motion; error: red; offline: amber); an icon you pass wins. loading adds role="status" aria-live="polite" aria-busy. Omit for the plain empty state.' },
    ],
    knobs: [],
  },
  {
    slug: 'detail-panel',
    name: 'Detail Panel',
    description:
      'A slide-out right-side panel (drawer) with a header, optional actions and status row, scrollable content, and a sticky footer. Compose panel parts inside it. To open it from the address, pair it with useUrlPanel (?panel=<id>; Back closes it) and useTabParam (?tab=), or useUrlPanelByKind for several kinds of record.',
    category: 'Layout',
    importName: 'DetailPanelShell',
    usageExample: `import { DetailPanelShell, PanelInfoGrid, Button } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'open', type: 'boolean', description: 'Controls panel visibility.' },
      { name: 'onClose', type: '() => void', description: 'Called on close button or backdrop click.' },
      { name: 'title', type: 'string', description: 'Panel header title.' },
      { name: 'subtitle', type: 'string', description: 'Subtitle line below the title.' },
      { name: 'externalHref', type: 'string', description: 'Shows an external-link icon in the header.' },
      { name: 'width', type: 'number', default: '400', description: 'Panel width in px.' },
      { name: 'actions', type: 'ReactNode', description: 'Action buttons rendered below the header.' },
      { name: 'statusRow', type: 'ReactNode', description: 'Compact status row below the actions.' },
      { name: 'children', type: 'ReactNode', description: 'Main scrollable content.' },
      { name: 'footer', type: 'ReactNode', description: 'Sticky footer (e.g. a confirm button).' },
    ],
    knobs: [
      { name: 'width', type: 'select', options: ['360', '400', '480'], default: '400' },
    ],
  },
  {
    slug: 'christy-suggestions',
    name: 'Christy Suggestions',
    description:
      'An AI recommendation card branded with Christy. Supports selection (radio cards), static, and confirmed states, with optional reasoning and summary.',
    category: 'Feedback',
    importName: 'ChristySuggestions',
    usageExample: `import { ChristySuggestions } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'mode', type: "'selection' | 'static' | 'confirmed'", description: 'Which state the card renders.' },
      { name: 'options', type: 'SuggestionOption[]', description: 'Selectable options (selection mode).' },
      { name: 'selectedIdx', type: 'number', description: 'Currently selected option index (selection mode).' },
      { name: 'onSelect', type: '(idx: number) => void', description: 'Called when an option is selected.' },
      { name: 'onConfirm', type: '() => void', description: 'Called when the confirm button is pressed.' },
      { name: 'recommendedIdx', type: 'number', description: 'Index of the recommended option (highlighted).' },
      { name: 'confirmLabel', type: 'string', default: "'Confirm Selection'", description: 'Confirm button label.' },
      { name: 'phase', type: "'idle' | 'confirming' | 'confirmed'", default: "'idle'", description: 'Confirmation phase for loading/success states.' },
      { name: 'reasoning', type: 'string[]', description: 'Reasoning lines shown below the recommendation.' },
      { name: 'summary', type: 'string', description: 'Summary text describing the recommendation.' },
      { name: 'confirmedLabel', type: 'string', description: 'What was confirmed (confirmed mode).' },
    ],
    knobs: [],
  },
  {
    slug: 'panel-alert',
    name: 'Panel Alert',
    description:
      'An alert block for detail panels: an icon, a title, an optional description and an optional action at the end (Undo, Reopen). Tones: danger, warning, info, success, neutral and cancelled, all on DS tokens so it follows dark mode.',
    category: 'Feedback',
    importName: 'PanelAlert',
    usageExample: `import { PanelAlert } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <PanelAlert
      type="warning"
      title="Shipment delayed"
      description="Carrier reported a weather hold in transit."
    />
  )
}`,
    props: [
      { name: 'type', type: "'danger' | 'warning' | 'info' | 'success' | 'cancelled' | 'neutral'", description: 'Tone, which drives the fill and the icon. neutral is a calm grey note.' },
      { name: 'title', type: 'string', description: 'Alert title.' },
      { name: 'description', type: 'string', description: 'Optional line below the title. Leave out for a one-line bar.' },
      { name: 'action', type: 'ReactNode', description: 'A control at the end of the bar, e.g. an outline sm Button "Undo" or "Reopen".' },
      { name: 'boldText', type: 'string', description: 'Legacy: a medium-weight line under the description.' },
    ],
    knobs: [
      { name: 'type', type: 'select', options: ['danger', 'warning', 'info', 'success', 'cancelled', 'neutral'], default: 'warning' },
    ],
  },
  {
    slug: 'panel-info-grid',
    name: 'Panel Info Grid',
    description:
      'A label-value grid for detail panels, with optional leading icons and clickable link values. layout="stacked" puts each label over its value in a grid of 2–4 columns (a <dl>), with an optional copy button, a source line, a link that opens the fact and a danger tone.',
    category: 'Data Display',
    importName: 'PanelInfoGrid',
    usageExample: `import { PanelInfoGrid } from '@navanta-ai/design-system'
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
}`,
    props: [
      { name: 'title', type: 'string', description: 'Section title above the grid.' },
      { name: 'rows', type: 'InfoRow[]', description: 'Rows with label, value, optional icon, and optional link/href.' },
      { name: 'layout', type: "'inline' | 'stacked'", default: "'inline'", description: 'inline: label left, value right, ruled rows. stacked: label over value, in a grid.' },
      { name: 'columns', type: '1 | 2 | 3 | 4', default: '2', description: 'Stacked only: facts side by side.' },
      { name: 'InfoRow.copyValue', type: 'string', description: 'Adds a CopyButton after the value, named after the label ("Copy order number").' },
      { name: 'InfoRow.source', type: 'string', description: 'Where the value came from: one 12px grey line under it.' },
      { name: 'InfoRow.tone', type: "'default' | 'danger'", default: "'default'", description: 'danger: a plain value in the danger red.' },
      { name: 'InfoRow.onSelect', type: '() => void', description: 'The value becomes a link-styled button that opens where the fact is detailed.' },
    ],
    knobs: [],
  },
  {
    slug: 'panel-timeline',
    name: 'Panel Timeline',
    description:
      'A vertical timeline for detail panels. Milestones: colour-coded status dots on a connector that runs into each circle, with dates, a note on any row and issue notes. Or, with `activity`, an activity log: who did what and when (a person, an agent or the system, "You" for your own rows), with a note, the record touched and a short tag, grouped by day when rows carry a day.',
    category: 'Data Display',
    importName: 'PanelTimeline',
    usageExample: `import { PanelTimeline } from '@navanta-ai/design-system'

const milestones = [
  { id: 'ordered', label: 'Ordered', status: 'completed', date: 'May 3', events: [{ type: 'PO issued', date: 'May 3', severity: 'info' }] },
  { id: 'shipped', label: 'Shipped', status: 'active', date: 'May 7', events: [{ type: 'In transit', date: 'May 7', severity: 'warning', note: 'Weather delay' }] },
  { id: 'delivered', label: 'Delivered', status: 'pending', events: [] },
]

export default function Example() {
  return <PanelTimeline title="Delivery progress" milestones={milestones} />
}`,
    props: [
      { name: 'title', type: 'string', default: "'Delivery Status'", description: 'Section title above the timeline.' },
      { name: 'milestones', type: 'TimelineMilestone[]', default: '[]', description: 'Ordered milestones with status, date, events and an optional note (shown on any row).' },
      { name: 'idPrefix', type: 'string', default: "'ptl'", description: 'Unique prefix for SVG gradient ids to avoid collisions.' },
      { name: 'activity', type: 'TimelineActivity[]', description: 'An activity log instead of milestones: { id?, at, actor, actorKind: person | agent | system, isYou?, what, note?, ref?, tag?, day? }. Rows with a day are grouped under day headings.' },
      { name: 'newestFirst', type: 'boolean', default: 'false', description: 'Activity only: entries come oldest first; show the newest at the top.' },
      { name: 'limit', type: 'number', description: 'Activity only: show only this many rows.' },
      { name: 'emptyText', type: 'string', default: "'No activity yet.'", description: 'Activity only: shown when activity is an empty array.' },
    ],
    knobs: [],
  },
  {
    slug: 'step-dots',
    name: 'Step Dots',
    description:
      'How far along a run of steps is, as a row of dots: every step reached (the current one included) is a filled success dot, every step still ahead an outline. The current dot can turn red where the user must act. Pair it with a caption, or give it a label to stand alone.',
    category: 'Feedback',
    importName: 'StepDots',
    usageExample: `import { StepDots } from '@navanta-ai/design-system'

export function DeliveryProgress({ stepIndex, caption }) {
  return (
    <span className="flex flex-col items-start" style={{ gap: 4 }}>
      <StepDots count={5} reached={stepIndex} />
      <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{caption}</span>
    </span>
  )
}`,
    props: [
      { name: 'count', type: 'number', description: 'How many steps — one dot each.' },
      { name: 'reached', type: 'number', description: 'Index of the step reached; every step up to and including it is filled. -1 for none.' },
      { name: 'size', type: 'number', default: '8', description: 'Dot diameter (px). Dots sit 3px apart; an outline is 1.5px.' },
      { name: 'currentTone', type: "'success' | 'danger'", default: "'success'", description: 'Colour of the dot at `reached`. danger = red, where the user must act; say "needs action" in the label or caption too.' },
      { name: 'label', type: 'string', description: 'Accessible description ("Shipped, step 3 of 5"). With it the dots are one role="img"; without it they are aria-hidden and the caption carries the meaning.' },
    ],
    knobs: [
      { name: 'reached', type: 'select', options: ['-1', '0', '1', '2', '3', '4'], default: '2' },
      { name: 'size', type: 'select', options: ['6', '8', '10'], default: '8' },
      { name: 'currentTone', type: 'select', options: ['success', 'danger'], default: 'success' },
    ],
    guidelines: 'Theme hooks: --step-dots-reached-color (default --icon-success, #008234), --step-dots-danger-color (default --destructive) and --step-dots-ahead-color (default the muted text colour). Named steps in a small bar: use AgentStepper.',
  },
  {
    slug: 'status-stepper',
    name: 'Status Stepper',
    description:
      'Where a tracked thing has got to, as a card: a heading with an item count, then 44px nodes — filled green when completed, ringed blue when active or red in error (with the items at that step inside), a hairline ring when pending — joined by solid or dashed connectors, with anchored labels and optional dates.',
    category: 'Data Display',
    importName: 'StatusStepper',
    props: [
      { name: 'steps', type: 'StatusStepperStep[]', description: "First to last. Each: label, status ('completed' | 'active' | 'error' | 'pending'), date?, count? (shown inside an active/error ring)." },
      { name: 'totalItems', type: 'number', description: 'Shown beside the heading as "N Item" / "N Items".' },
      { name: 'title', type: 'string', default: "'Order Status'", description: 'The card heading.' },
      { name: 'icon', type: 'Phosphor icon', description: 'Optional duotone icon before the heading.' },
      { name: 'children', type: 'ReactNode', description: 'Footer content under the steps (an alert, an agent band); it supplies its own bottom edge.' },
      { name: 'className', type: 'string', description: 'Extra class on the card.' },
    ],
    knobs: [
      { name: 'currentStageIndex', type: 'select', options: ['0', '1', '2', '3'], default: '1' },
      { name: 'currentStatus', type: 'select', options: ['active', 'error'], default: 'active' },
      { name: 'withDates', type: 'boolean', default: true },
    ],
    accessibility: 'The steps are an ordered list named by the title; each step reads its status ("Packed, in progress") and the active one carries aria-current="step". The drawing is aria-hidden.',
  },
  {
    slug: 'number-stepper',
    name: 'Number Stepper',
    description:
      'A minus · value · plus field: the text stays the person\'s own while they type; the buttons and ArrowUp / ArrowDown move it by a step, held to the bounds. An empty field means no value; a press on it starts from startValue.',
    category: 'Forms',
    importName: 'NumberStepper',
    props: [
      { name: 'value', type: 'string', description: 'The field text. Empty means no value.' },
      { name: 'onChange', type: '(value: string) => void', description: 'Every change — typed text, or a step formatted to the step\'s decimals.' },
      { name: 'step', type: 'number', description: 'How far a press moves the value. A step under 1 formats to one decimal.' },
      { name: 'minimum / maximum', type: 'number', description: 'Bounds a press is held to; the minus / plus button disables at its bound.' },
      { name: 'label', type: 'string', description: 'Accessible name of the field; the buttons read "Less · <label>" and "More · <label>".' },
      { name: 'unitSuffix', type: 'string', description: 'Unit after the control, e.g. "wks".' },
      { name: 'startValue', type: 'number', default: 'minimum', description: 'Where a press on an empty field starts.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Disables the field and both buttons.' },
      { name: 'className', type: 'string', description: 'Extra class on the outer wrapper.' },
      { name: 'valuePrefix', type: 'string', description: 'Text before the value inside the field (e.g. "×"); the value then reads left-aligned after it.' },
      { name: 'inputWidth / height', type: 'number', default: '56 / 28', description: 'Field width and control height in px.' },
      { name: 'stepGlyphSize', type: 'number', default: '11', description: 'Size of the − and + glyphs in px.' },
      { name: 'decimalPlaces', type: 'number', default: '1 for a step under 1, else 0', description: 'Decimal places a step formats to.' },
      { name: 'decreaseLabel / increaseLabel', type: 'string', default: '"Less · <label>" / "More · <label>"', description: 'Accessible names of the buttons.' },
      { name: 'onFieldKeyDown', type: '(event) => void', description: 'Every key in the field, before the ArrowUp / ArrowDown stepping (preventDefault skips it): Enter to apply, Escape to discard.' },
      { name: 'isInvalid', type: 'boolean', default: 'false', description: 'Marks the field aria-invalid.' },
      { name: 'autoFocus', type: 'boolean', default: 'false', description: 'Focuses the field on mount.' },
      { name: 'isFittingContainer', type: 'boolean', default: 'false', description: 'Lets the control shrink to its container: the field gives way first (to 36px), the buttons stay in view.' },
      { name: 'isSnappedToStep', type: 'boolean', default: 'false', description: 'A press (or arrow key) moves to the next multiple of step in its direction, so a value off the grid lands back on it (whole cartons).' },
    ],
    knobs: [
      { name: 'step', type: 'select', options: ['1', '0.5', '0.1'], default: '1' },
      { name: 'isDisabled', type: 'boolean', default: false },
    ],
    accessibility: 'The field is a spinbutton with aria-valuemin / aria-valuemax (and aria-valuenow when it holds a number); ArrowUp / ArrowDown step it. The buttons keep focus in the field on click and the whole control shows one focus ring.',
  },
  {
    slug: 'selectable-list',
    name: 'Selectable List',
    description:
      'A master/detail list pane: one row per entry with a name over a muted line and trailing pills; the selected row is filled and marked aria-current. Arrow keys move between rows, Enter / Space selects, and the rows scroll inside a max height with an optional count line under them.',
    category: 'Data Display',
    importName: 'SelectableList',
    props: [
      { name: 'selectedId', type: 'string | null', description: 'The selected item\'s itemId.' },
      { name: 'onSelect', type: '(itemId: string) => void', description: 'Called when a row is clicked or activated with Enter / Space.' },
      { name: 'appearance', type: "'divided' | 'inset'", default: "'divided'", description: 'divided: full-width rows on a hairline, soft blue selected fill. inset: rounded rows, quiet hover, the selected row lifted on a 1px ring with a fade-in.' },
      { name: 'maxHeight', type: 'number | string', default: '640', description: "The list's scroll height; 'none' lets it grow." },
      { name: 'footer', type: 'ReactNode', description: 'A muted line under the list — a count, "First 50 of 2,000 — search to narrow".' },
      { name: 'shouldDeferSelection', type: 'boolean', default: 'false', description: 'Shows the new selection at once and runs onSelect as a React transition, so a heavy detail pane does not hold up the highlight.' },
      { name: 'SelectableListItem', type: 'component', description: 'One row: itemId, primary, secondary?, leading?, trailing?, primaryColor?, isPrimaryEmphasized? (600 weight); other button attributes pass through.' },
      { name: 'SelectableListItem hasTabularFigures', type: 'boolean', default: 'true', description: 'Sets both lines in tabular figures; false keeps proportional figures.' },
      { name: 'SelectableListItem serialNumber', type: 'number', description: "The row's place in the list: a muted 12px numeral in a 22px column before leading." },
      { name: 'SelectableListItem details / detailsLabel', type: 'ReactNode, string', default: "—, 'Details'", description: 'An info button at the row end opening the details in a 300px popover beside the row (portalled, held 8px inside the window, fade-up); Escape returns focus to the button, an outside press or a page scroll closes it. detailsLabel names the button and popover.' },
    ],
    knobs: [{ name: 'appearance', type: 'select', options: ['divided', 'inset'], default: 'divided' }],
    accessibility: 'Rows are buttons in a list, all in the Tab order; ArrowUp / ArrowDown / Home / End move focus between them and Enter / Space selects. The selected row carries aria-current="true". Name the list with a surrounding <nav aria-label> or aria-label.',
  },
  {
    slug: 'tone-icon',
    name: 'Tone Icon',
    description:
      "A Phosphor glyph in colour: its duotone body filled with a light-to-deep gloss of three hues, its outline in a deep shade of the last, a faint shadow under it and no tile behind it. ToneIconTile centres one on a round 32px quiet tile, as a kind marker at the start of a row. Decorative (aria-hidden).",
    category: 'Data Display',
    importName: 'ToneIcon',
    props: [
      { name: 'icon', type: 'Phosphor Icon', description: 'The glyph; drawn with its duotone weight.' },
      { name: 'tone', type: "'iris' | 'rose' | 'blue' | 'amber' | 'green'", description: 'iris: pink into violet. rose: amber into rose. blue: mint into sky. amber: lemon into orange. green: lime into green.' },
      { name: 'size', type: 'number', default: '18', description: 'Glyph size (px).' },
      { name: 'ToneIconTile', type: 'component', description: 'icon, tone, size (tile, default 32), iconSize (default 16). The tile is --muted.' },
    ],
    knobs: [
      { name: 'tone', type: 'select', options: ['iris', 'rose', 'blue', 'amber', 'green'], default: 'iris' },
      { name: 'size', type: 'select', options: ['14', '16', '18', '24'], default: '18' },
    ],
    accessibility: 'Decorative: aria-hidden. Name the thing in text beside it.',
  },
  {
    slug: 'text-link-button',
    name: 'Text Link Button',
    description:
      'A button that reads as a link: text in --text-link with no box, underlined on hover, truncated with "…" by default. For an action that opens what it names (a row\'s name opening its window) where an <a href> does not apply.',
    category: 'Forms',
    importName: 'TextLinkButton',
    props: [
      { name: 'size', type: 'number', default: '14', description: 'Font size (px).' },
      { name: 'weight', type: 'number', default: '500', description: 'Font weight.' },
      { name: 'isTruncated', type: 'boolean', default: 'true', description: 'One line, cut with "…". Pass title to show the whole text on hover.' },
      { name: 'focusIndicator', type: "'underline' | 'outline'", default: "'underline'", description: "underline: keyboard focus underlines it (no ring). outline: the browser's own focus outline." },
      { name: '…button attributes', type: 'ButtonHTMLAttributes', description: 'onClick, title, aria-label, style pass through.' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['12', '13', '14'], default: '14' },
      { name: 'weight', type: 'select', options: ['400', '500', '600'], default: '500' },
      { name: 'isTruncated', type: 'boolean', default: true },
      { name: 'focusIndicator', type: 'select', options: ['underline', 'outline'], default: 'underline' },
    ],
  },
  {
    slug: 'form-field',
    name: 'Form Field',
    description:
      'A form control with its name: the label in the 12/18 caption type and --text-secondary, over the control (4px) or before it (8px), optionally marked required with a red "*".',
    category: 'Forms',
    importName: 'FormField',
    props: [
      { name: 'label', type: 'ReactNode', description: 'The field\'s name.' },
      { name: 'children', type: 'ReactNode', description: 'The control: Input, Select, NumberStepper, a picker.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Label over the control, or before it centred on it.' },
      { name: 'isRequired', type: 'boolean', default: 'false', description: 'A red "*" after the label (--form-field-required-color, #b91c1c).' },
      { name: 'htmlFor', type: 'string', description: 'The control\'s id: the label becomes <label htmlFor> and the field a <div>.' },
      { name: 'isLabelWrapper', type: 'boolean', default: 'true', description: 'Vertical field without htmlFor: a wrapping <label> (true) or a <div> (false, for controls that name themselves with aria-label).' },
    ],
    knobs: [
      { name: 'orientation', type: 'select', options: ['vertical', 'horizontal'], default: 'vertical' },
      { name: 'isRequired', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'bulk-action-bar',
    name: 'Bulk Action Bar',
    description:
      "The bar over a table while rows are selected: the selection's count on the left (14/500, tabular), a ghost Clear button and the bulk actions on the right, on --surface-grey with a hairline under it. Made for DataTable's renderBulkBar.",
    category: 'Data Display',
    importName: 'BulkActionBar',
    props: [
      { name: 'selectedLabel', type: 'ReactNode', description: '"3 selected · 120 units".' },
      { name: 'onClear', type: '() => void', description: 'Given, a ghost small "Clear" button leads the actions.' },
      { name: 'clearLabel', type: 'string', default: "'Clear'", description: 'The clear button\'s text.' },
      { name: 'children', type: 'ReactNode', description: 'The bulk actions, usually one small primary Button.' },
    ],
    knobs: [],
  },
  {
    slug: 'pick-select',
    name: 'Pick Select',
    description:
      'A single-pick dropdown over a multi-value filter (a Select): "All …" when nothing is picked, the one value when one is, "N …" when several were picked elsewhere (shown disabled). Choosing an option picks it alone; the first option clears.',
    category: 'Forms',
    importName: 'PickSelect',
    props: [
      { name: 'label', type: 'string', description: 'Accessible name.' },
      { name: 'everyOptionLabel', type: 'string', description: '"All tiers".' },
      { name: 'severalPickedLabel', type: '(count: number) => string', description: '"3 tiers".' },
      { name: 'options', type: 'PickSelectOption<Value>[]', description: 'value, label, icon?.' },
      { name: 'picked / onPickedChange', type: 'Value[] / (picked: Value[]) => void', description: 'Controlled pick; empty means every option.' },
      { name: 'minWidth', type: 'number', description: 'Trigger minimum width (px).' },
    ],
    knobs: [],
  },
  {
    slug: 'applied-filter-bar',
    name: 'Applied Filter Bar',
    description:
      "The filters on, in a band of their own: a label, one chip per filter with a cross that takes it off, and a button that takes them all off. 'default' is TableShell's band; 'pill' has full-round split chips (open part + cross) and a ghost Clear all, 10px above the chips. Renders nothing while no filter is on.",
    category: 'Data Display',
    importName: 'AppliedFilterBar',
    props: [
      { name: 'chips', type: 'AppliedFilterChip[]', description: 'id, label, onRemove, removeLabel? ("Remove <label>"), and (pill) onOpen?, openTitle?, openButtonProps?.' },
      { name: 'onClearAll', type: '() => void', description: 'Takes every filter off.' },
      { name: 'appearance', type: "'default' | 'pill'", default: "'default'", description: 'Chip style (see description).' },
      { name: 'label', type: 'string', default: '"Filtered by:" / "Filtered by"', description: 'The words before the chips.' },
      { name: 'clearAllLabel', type: 'string', default: '"Clear All" / "Clear all"', description: 'The clear button\'s text.' },
    ],
    knobs: [
      { name: 'appearance', type: 'select', options: ['default', 'pill'], default: 'pill' },
      { name: 'chipCount', type: 'select', options: ['0', '1', '3'], default: '3' },
    ],
    accessibility: 'A role="group": name it with aria-label ("Filters on"). Each cross is a button named "Remove <filter>".',
  },
  {
    slug: 'swap-button',
    name: 'Swap Button',
    description:
      "A 30px round white button whose arrows turn half a turn (480ms) on a click while two things trade places. Disabled, a solid grey control whose tooltip says why. 'edge' sits over the holding card's right edge (hidden under 1100px and while a TwoPaneLayout list is folded); 'inline' sits in the flow.",
    category: 'Forms',
    importName: 'SwapButton',
    props: [
      { name: 'canSwap', type: 'boolean', description: 'Off: disabled, the tooltip gives disabledReason.' },
      { name: 'onSwap', type: '() => void', description: 'Runs two frames after the turn starts.' },
      { name: 'label', type: 'string', description: 'Accessible name and enabled tooltip.' },
      { name: 'disabledReason', type: 'string', description: 'Tooltip while disabled.' },
      { name: 'placement', type: "'edge' | 'inline'", default: "'edge'", description: 'Over a card edge, or in the flow.' },
    ],
    knobs: [
      { name: 'canSwap', type: 'boolean', default: true },
      { name: 'placement', type: 'select', options: ['edge', 'inline'], default: 'edge' },
    ],
    accessibility: 'The turn does not run under prefers-reduced-motion; the swap still does.',
  },
  {
    slug: 'two-pane-layout',
    name: 'Two Pane Layout',
    description:
      'Two cards side by side: a 300px list card (a <nav>) held 24px from the top as the page scrolls, always full height with its entries scrolling inside, and a detail column (a <section>). The list folds away with a 0.24s grid transition (none under reduced motion); under 1100px the cards stack.',
    category: 'Layout',
    importName: 'TwoPaneLayout',
    props: [
      { name: 'list / listLabel', type: 'ReactNode / string', description: 'The list card\'s content (heading + TwoPaneListBody) and its landmark name.' },
      { name: 'detail / detailLabel', type: 'ReactNode / string', description: 'The detail column (TwoPaneCards, 16px apart) and its landmark name.' },
      { name: 'isListOpen', type: 'boolean', default: 'true', description: 'Folded: the column closes, the card fades left and goes inert.' },
      { name: 'swap', type: 'ReactNode', description: 'A SwapButton (edge) on the list card\'s edge.' },
      { name: 'listWidth', type: 'number', default: '300', description: 'List card width (px).' },
      { name: 'stickyTop', type: 'number', default: '24', description: 'Distance kept from the viewport top (px).' },
      { name: 'listHeight', type: 'string', default: "'calc(100vh - 48px - 48px)'", description: 'List card height.' },
      { name: 'TwoPaneListBody / TwoPaneCard', type: 'components', description: 'The list\'s scrolling body (6px padded, 1px gaps); a detail card (surface, 12px corners, soft shadow).' },
    ],
    knobs: [],
  },
  {
    slug: 'spec-card',
    name: 'Spec Card',
    description:
      'A details card\'s content for a popover or hover card: a lead visual beside a 14/600 title with a tag and a 12px line under it, then the body. SpecList draws labels and values in two columns (12px, values at 500), leaving out rows whose value is null.',
    category: 'Data Display',
    importName: 'SpecCard',
    props: [
      { name: 'lead', type: 'ReactNode', description: 'Swatch, avatar or thumbnail.' },
      { name: 'title', type: 'ReactNode', description: 'The heading.' },
      { name: 'tag', type: 'ReactNode', description: 'Beside the title, usually a small Pill.' },
      { name: 'subtitle', type: 'ReactNode', description: 'One truncated 12px line.' },
      { name: 'children', type: 'ReactNode', description: 'The body: a SpecList, then anything else.' },
      { name: 'SpecList', type: 'component', description: 'rows: [label, value | null][] (labels unique), isRuledAbove? (hairline + 10px above).' },
    ],
    knobs: [{ name: 'isRuledAbove', type: 'boolean', default: false }],
  },
  {
    slug: 'kpi-figure-tile',
    name: 'KPI Figure Tile',
    description:
      'One figure in a row of figures: its name (13/600), the figure (24/600, tabular, coloured by tone) and a 12px line, on a bordered 12px-radius tile. Optionally the lead tile (an iris wash), and optionally a button that opens what it counts.',
    category: 'Data Display',
    importName: 'KpiFigureTile',
    props: [
      { name: 'label / value / foot', type: 'string', description: 'Name, formatted figure, line under it.' },
      { name: 'tone', type: "'neutral' | 'positive' | 'warning'", default: "'neutral'", description: 'The figure\'s colour: primary text, --text-success-vivid, --text-warning-dark.' },
      { name: 'isLead', type: 'boolean', default: 'false', description: 'An iris wash fading out under the figure and an iris edge.' },
      { name: 'onOpen', type: '() => void', description: 'Given: a button named "label: value" (Enter / Space), pointer, hover edge and shadow, focus ring.' },
      { name: 'isLoading', type: 'boolean', default: 'false', description: '"…" for the figure, no foot, aria-busy; does not open.' },
    ],
    knobs: [
      { name: 'tone', type: 'select', options: ['neutral', 'positive', 'warning'], default: 'neutral' },
      { name: 'isLead', type: 'boolean', default: false },
      { name: 'isOpenable', type: 'boolean', default: true },
      { name: 'isLoading', type: 'boolean', default: false },
    ],
  },
  {
    slug: 'settings-card',
    name: 'Settings Card',
    description:
      'A card of settings: a header (icon, 14/600 title over a 12/18 subtitle, an optional action), SettingsRows (230px name · description · value, at least 52px, on a hairline) and an optional note in a grey band at its foot. ValueChip shows a value in read mode: 32px, at least 78px, quiet fill, 13px tabular.',
    category: 'Data Display',
    importName: 'SettingsCard',
    props: [
      { name: 'icon / title / subtitle', type: 'ReactNode', description: 'The header.' },
      { name: 'action', type: 'ReactNode', description: 'A control at the header\'s right end.' },
      { name: 'footer', type: 'ReactNode', description: 'A quiet note in a grey band.' },
      { name: 'SettingsRow', type: 'component', description: 'name, description, children (value or controls, 12px apart).' },
      { name: 'ValueChip', type: 'component', description: 'The read-mode value.' },
    ],
    knobs: [
      { name: 'withAction', type: 'boolean', default: true },
      { name: 'withFooter', type: 'boolean', default: false },
    ],
    guidelines: 'Theme hooks: --settings-card-text-color (#181a1b), --settings-card-secondary-text-color (#52525c), --settings-card-footer-text-color (#a1a1ab), --settings-card-hairline-color (#f1f3f5), --settings-card-border-color (#e4e4e7), --settings-card-quiet-background (#fafafa).',
  },
  {
    slug: 'menu-item',
    name: 'Menu Item',
    description:
      "Rows for a menu panel (a Popover or a fixed role=\"menu\" container): MenuItem (role menuitem), MenuItemRadio (role menuitemradio with a check when selected) and MenuSeparator. 'default': a lead beside a title over a description, centred, hover --sidebar-hover-bg, the check at the end in iris. 'option': a 16px check column, top-aligned 14/20 title over 12/16 description, hover --surface-hover.",
    category: 'Feedback',
    importName: 'MenuItem',
    props: [
      { name: 'title', type: 'ReactNode', description: 'The row\'s name.' },
      { name: 'description', type: 'ReactNode', description: 'A line under it.' },
      { name: 'leading', type: 'ReactNode', description: 'Avatar or 16px icon (default appearance).' },
      { name: 'trailing', type: 'ReactNode', description: 'At the row\'s end.' },
      { name: 'appearance', type: "'default' | 'option'", default: "'default'", description: 'Row layout (see description).' },
      { name: 'isSelected', type: 'boolean', description: 'MenuItemRadio only: aria-checked and the check.' },
    ],
    knobs: [{ name: 'appearance', type: 'select', options: ['default', 'option'], default: 'default' }],
    accessibility: 'Rows are buttons in the Tab order (no arrow-key roving). MenuSeparator is role="separator".',
  },
  {
    slug: 'pick-popover',
    name: 'Pick Popover',
    description:
      'A bordered 48px box (320px, 10px corners) naming the current choice — a mark and two lines, then a chevron — that opens a 360px panel to change it: a search field over options (mark, 14/500 label, 12px caption, a link-coloured check on the current one). Hover lifts the edge; open or focused it rings in ink; a press gives 1.5% (none under reduced motion). With fewer than two options it only names the current one.',
    category: 'Forms',
    importName: 'PickPopover',
    props: [
      { name: 'children', type: 'ReactNode', description: 'What the box shows: the current option\'s mark and lines.' },
      { name: 'options', type: 'PickPopoverOption[]', description: 'value, label, caption?, leading?. Label and caption are searched.' },
      { name: 'value / onPick', type: 'string / (value) => void', description: 'The current option; a different one picked.' },
      { name: 'label', type: 'string', description: 'Box tooltip and panel name ("Change the store").' },
      { name: 'searchLabel / listLabel / noMatchLabel', type: 'string', description: 'Search placeholder and name, the list\'s name, the no-match line.' },
      { name: 'isStatic', type: 'boolean', default: 'options.length < 2', description: 'Only names the current option (no chevron, no panel).' },
    ],
    knobs: [],
    accessibility: 'The box is a button (aria-haspopup="dialog", aria-expanded); the panel is a non-modal dialog with a role="listbox" of role="option" buttons (aria-selected). Escape closes and returns focus to the box.',
  },
  {
    slug: 'editable-figure',
    name: 'Editable Figure',
    description:
      'A figure the planner can change with a reason: the value and a pencil over a note; a press opens a 280px card under it (kept 16px inside the window, following its figure on scroll) in three parts — heading with the original; a 32px stepper with "Use original" once moved, any extra field, the reason (a note for "Other") and a hint or the range; Cancel · Apply. Apply needs a valid, changed value and a reason unless it returns to the original. One card open at a time.',
    category: 'Forms',
    importName: 'EditableFigure',
    props: [
      { name: 'label / value / originalValue / note', type: 'string / number / number / ReactNode', description: 'What the figure belongs to, the figure, its original, the line under it.' },
      { name: 'spec', type: 'EditableFigureSpec', description: 'figureName, decimalPlaces, minimum, maximum, formatValue, step?, validate?.' },
      { name: 'hint', type: 'string | (value) => string', description: 'Under the fields while valid.' },
      { name: 'reasons / otherReason / backToOriginalReason', type: 'string[] / string / string', default: "— / 'Other' / 'Back to the original'", description: 'The reason list; the one that asks for a note; sent with a return to the original.' },
      { name: 'onApply', type: '(value | null, reason) => void', description: 'null: back to the original.' },
      { name: 'isDanger', type: 'boolean', default: 'false', description: 'The figure in --pill-danger-fg, at 600.' },
      { name: 'fieldBeforeReason / onOpen', type: 'ReactNode / () => void', description: 'An extra question above the reason; called as the card opens.' },
    ],
    knobs: [],
    accessibility: 'The figure is a button named "Edit <label> <figure>, now <value>" (aria-haspopup="dialog"); the card is a non-modal dialog; the field (a spinbutton) takes focus with its text selected, Enter applies, Escape closes and returns focus to the figure.',
  },
  {
    slug: 'reason-picker',
    name: 'Reason Picker',
    description:
      'Why someone rejects, parks or overrides something: a reason from a short list under a 12px label, and a note when the reason is "Other". The field only; the host owns Cancel and Confirm, and getPickedReason says when the pick is complete. EditableFigure uses it for its reason.',
    category: 'Forms',
    importName: 'ReasonPicker',
    usageExample: `import { ReasonPicker, getPickedReason } from '@navanta-ai/design-system'

export function RejectReason({ onReject }) {
  const [reason, setReason] = React.useState('')
  const [note, setNote] = React.useState('')
  const picked = getPickedReason(reason, note)
  return (
    <>
      <ReasonPicker
        reasons={['Price too high', 'Already covered', 'Other']}
        value={reason}
        onChange={setReason}
        note={note}
        onNoteChange={setNote}
        isRequired
      />
      <Button disabled={picked === ''} onClick={() => onReject(picked)}>Reject</Button>
    </>
  )
}`,
    props: [
      { name: 'reasons', type: 'string[]', description: 'The short list. Put otherReason last.' },
      { name: 'value / onChange', type: 'string / (reason) => void', description: 'Controlled. "" = nothing picked.' },
      { name: 'note / onNoteChange', type: 'string / (note) => void', description: 'The note, shown once otherReason is picked. Omit note to let the field keep it; read it from onNoteChange.' },
      { name: 'otherReason', type: 'string', default: "'Other'", description: 'The reason that asks for a note.' },
      { name: 'label / placeholder', type: 'string', default: "'Reason' / 'Choose a reason'", description: 'Over the list (12px medium; also the list\'s name) and in it when empty.' },
      { name: 'notePlaceholder / noteLabel', type: 'string', default: "'Say why' / 'Note'", description: 'In the empty note; its accessible name.' },
      { name: 'isRequired', type: 'boolean', default: 'false', description: 'A red * after the label.' },
      { name: 'error', type: 'string | boolean', description: 'Red edge on the missing part (the note for "Other" with no note, else the list); a string shows 12px under and is read with it.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'The list and the note can\'t change.' },
      { name: 'getPickedReason(reason, note, otherReason?)', type: 'function', description: 'What to record: the trimmed note for otherReason, else the reason; "" until complete.' },
    ],
    knobs: [
      { name: 'isRequired', type: 'boolean', default: false },
      { name: 'error', type: 'text', default: '' },
      { name: 'disabled', type: 'boolean', default: false },
    ],
    accessibility: 'The list is a combobox named by the label (aria-label); the note is an input named "Note". aria-invalid and aria-describedby (the error) go on the missing part. Keyboard as Select: Enter / Space / ArrowDown open it, arrows and Enter pick, Escape closes.',
  },
  {
    slug: 'filter-builder-window',
    name: 'Filter Builder Window',
    description:
      'A non-modal, draggable filter builder (560px, 16px corners, --shadow-modal, no backdrop): a 44px heading (grip, title, the loaded saved filter with an Edited pill, a Saved menu, Clear all, close), a body with two pane pickers and a switch, then "Where" and condition rows (field · comparison · value · bin on a pale band) joined by "And" on a line down their left — or quick-start chips when empty — and a 56px footer (Add filter, Update, Save filter / Save as new or the name field, an AI way in). The heading drags it; a double-click sends it home; Escape or a press outside closes it. The data stays the caller\'s.',
    category: 'Forms',
    importName: 'FilterBuilderWindow',
    props: [
      { name: 'homePosition / onClose', type: '{ x, y } / () => void', description: 'Where it opens (held 8px inside the window) and closing it.' },
      { name: 'fields / figures / quickFieldKeys', type: 'FilterField[] / FilterFigure[] / string[]', description: 'What a row filters by (grouped), the figures it compares, the chips an empty window offers.' },
      { name: 'conditions / onConditionsChange', type: 'FilterCondition[] / (next) => void', description: 'The rows: id, field, comparison (FILTER_COMPARISON), value (a figure), values (picks).' },
      { name: 'panes', type: 'FilterBuilderPanes', description: 'list and table pickers (label, note, value, options, onChange), onSwap?, swapDisabledReason. None: no pickers.' },
      { name: 'saved', type: 'FilterBuilderSaved', description: 'entries, loadedId, isLoadedEdited, canSave, suggestName, onSave, onUpdate, onUse, onForget. None: no Saved menu or save buttons.' },
      { name: 'createWithAi', type: '{ label, onCreate }', description: 'The secondary way in, at the footer\'s end.' },
      { name: 'title / triggerSelector / zIndex', type: 'string / string / number', default: "'Filters' / '[data-filter-builder-trigger]' / 70", description: 'Heading; presses on matches (the opening buttons) do not close it; its layer.' },
    ],
    knobs: [],
    accessibility: 'role="dialog" named by its title; every control is a native button or a Select; the bin is named "Remove the <field> filter". Escape closes it unless a list inside is open; Escape in the name field leaves naming only.',
  },
  {
    slug: 'ai-recommendation-band',
    name: 'AI Recommendation Band',
    description:
      'An AI agent\'s read and the move it recommends: a lavender panel (12px corners) with the agent\'s heading, its finding as prose, the reasons behind it (a "Why? · N reasons" toggle), the figures behind it, over a gradient footer with the caption ("Recommended action · Confidence 82%"), the move named, and the buttons — an outline override (its panel replaces the footer), secondary actions, the christy confirm, or Undo once decided. tone turns the footer red (hold) or grey (quiet). Without an actionLine there is no footer; isBare drops the tint round the read.',
    category: 'Data Display',
    importName: 'AiRecommendationBand',
    props: [
      { name: 'leading / title / summary / aside', type: 'ReactNode', description: 'Agent mark (16px), "<agent> Summary", the paragraph, the heading line\'s end. The heading shows with a summary or an aside.' },
      { name: 'belowSummary / meta / facts', type: 'ReactNode', description: 'Under the paragraph; the fact it turns on; the figures (cards). A figure the move changes: KpiBreakdownCard compact with valueNext ("value → next").' },
      { name: 'reasons / reasonsLabel / defaultReasonsOpen', type: 'ReactNode[] / string / boolean', default: "— / 'Why? · N reasons' / false", description: 'The reasons behind the read, behind a toggle after the title; shown under the summary.' },
      { name: 'tone', type: "'ask' | 'hold' | 'quiet'", default: "'ask'", description: 'Whose turn the footer says it is: lavender, red (waits on someone else), grey (nothing asked).' },
      { name: 'isBare', type: 'boolean', default: 'false', description: 'No tint round the read (1px inset, 12px below).' },
      { name: 'actionLine / confidencePercent / isDecided / recommendationLabel', type: 'ReactNode / number / boolean / string', default: "— / — / false / 'Recommended action'", description: 'The footer\'s move and caption.' },
      { name: 'confirmLabel / onConfirm', type: 'string / () => void', description: 'The christy confirm button.' },
      { name: 'override / secondaryActions', type: 'AiRecommendationBandOverride / ReactNode', description: '{ label?, isOpen, onOpen, panel }; other footer buttons.' },
      { name: 'onUndo / undoLabel', type: "() => void / string", default: "— / 'Undo'", description: 'Once isDecided, an outline Undo in the confirm\'s place.' },
    ],
    knobs: [],
    guidelines: 'Theme hooks over the AI tokens: --ai-recommendation-band-background (--ai-surface), --ai-recommendation-band-footer-background (--ai-surface to --ai-surface-strong), --ai-recommendation-band-caption-color (--ai-ink), --ai-recommendation-band-heading-color (--foreground).',
  },
  {
    slug: 'agent-chat-panel',
    name: 'AI chat · V1 Right side panel (Primary)',
    description:
      "PRIMARY / DEFAULT. V1 of the AI chat: the right-side panel, docked full height on the right and opened from the rail (Iris on Fossil, Tova on Logistics). The portal's agent chat, ported: closed it is the rail; open it is the docked column (resizable from its edge, docked right or left) or, for a roaming agent, a frosted floating card dragged by its header and resized from its edges. Header with the purple agent name, history and close (and, roaming, the dock / float toggle and options menu); greeting \"Hi, {userName}. I'm here to help.\", context line and prompt buttons; transcript; composer with attach and send; AI line. Open state and layout come from AgentChatProvider.",
    category: 'Layout',
    importName: 'AgentChatPanel',
    props: [
      { name: 'agentName / userName', type: 'string', description: 'The agent and the person.' },
      { name: 'contextLine', type: 'ReactNode', description: 'Under the greeting, e.g. "6 loads need you. Ask me:".' },
      { name: 'suggestions / onSuggestionSelect', type: '{ label, icon }[] / (label) => void', description: 'Prompt buttons (default: sends the label).' },
      { name: 'messages', type: "{ id, kind: 'user' | 'agent', text } | { id, kind: 'card', node }", description: 'The conversation; a card is any node.' },
      { name: 'isThinking', type: 'boolean', default: 'false', description: 'Typing dots.' },
      { name: 'onSend', type: '(text) => void', description: 'Composer, prompts and the ask bar send here.' },
      { name: 'onNewChat / threads / onReopen / onRecentActivity', type: '', description: 'The New button and the chat history.' },
      { name: 'onAttach', type: '(names) => void', description: 'Files attached.' },
      { name: 'logoSrc / mascot / mascotAssetBase', type: '', description: "The agent's mark: a logo (Tova) or a mascot (Atlas)." },
      { name: 'roams', type: 'boolean', default: 'false', description: 'A roaming mascot agent (with FloatingAtlas): no rail, dock / float toggle, options menu.' },
      { name: 'AgentChatProvider', type: '{ defaultOpen?, defaultLayout?, onOpenChange?, onLayoutChange? }', description: 'Holds open and layout ("right" | "left" | "float"); useAgentChat() reads it.' },
    ],
    knobs: [],
    accessibility: 'The panel is an aside named "{agentName} chat". Escape closes it. Enter sends, Shift+Enter breaks the line; send is disabled while empty. Resizers are separators with aria-orientation.',
  },
  {
    slug: 'agent-rail',
    name: 'Agent Rail',
    description:
      "The slim right rail an agent's chat folds into, ported from the portal's ChatPanel: the agent's mark (its logo, e.g. Tova's infinity, or its mascot's face), its name written vertically, and the chat button. The whole strip opens the chat.",
    category: 'Layout',
    importName: 'AgentRail',
    props: [
      { name: 'agentName', type: 'string', description: 'Written vertically.' },
      { name: 'onOpen', type: '() => void', description: 'Opens the chat.' },
      { name: 'logoSrc / mascot', type: 'string / Mascot', description: "The agent's mark." },
      { name: 'animate', type: 'boolean', default: 'false', description: 'Fade in.' },
    ],
    knobs: [],
    accessibility: 'The chat button is named "Open {agentName}"; the mark and name are decorative.',
  },
  {
    slug: 'floating-atlas',
    name: 'AI chat · V2 Dock chat (Floating Atlas)',
    description:
      "V2 of the AI chat, the dock chat: the bottom ask bar with the agent's mascot, which expands into the chat panel that can float and be moved (roams). The portal's roaming mascot, ported: the agent stands in its ask bar, walks the page, warps through portals when the chat moves, can be dragged onto a card to explain it, and steps into the chat's header when it opens. Reads the page area from [data-page-area] / [data-page-scroll].",
    category: 'Layout',
    importName: 'FloatingAtlas',
    props: [
      { name: 'agentName', type: 'string', description: 'The agent.' },
      { name: 'mascot', type: 'Mascot', description: 'Defaults from the name.' },
    ],
    knobs: [],
    accessibility: 'The bar and callout are keyboard reachable; reduced motion skips the walks and warps.',
  },
  {
    slug: 'agent-ask-bar',
    name: 'Agent Ask Bar',
    description:
      "The portal's ask bar (FloatingAtlas's AgentDock): the mascot in its seat, a field that grows to five lines, mic (the browser's speech recognition), send, expand-to-chat and a grip that moves it left, centre or right. Inside FloatingAtlas the mascot walks out of the seat; on its own it stands there.",
    category: 'Forms',
    importName: 'AgentAskBar',
    props: [
      { name: 'agentName', type: 'string', description: '"Ask {agentName} anything".' },
      { name: 'onSend / onExpand', type: '(text) => void / () => void', description: 'Cmd / Ctrl + Enter sends.' },
      { name: 'mascot', type: 'Mascot', description: 'In the seat.' },
      { name: 'threadTitle', type: 'string | null', description: 'A dot on expand when a chat waits.' },
      { name: 'placement / onPlacementChange', type: "'left' | 'centre' | 'right'", default: "'centre'", description: 'The grip (drag or arrow keys).' },
      { name: 'isFixed / width', type: 'boolean / number', default: 'false / 470', description: 'Pinned at the bottom, and its width.' },
    ],
    knobs: [],
    accessibility: 'A region named for the agent; the mic carries aria-pressed; the grip moves with the arrow keys; Escape clears the field.',
  },
  {
    slug: 'agent-explain-popover',
    name: 'Agent Explain Popover',
    description:
      "The portal's dark callout (AtlasBubble) under an Explain button: sparkle and agent name, \"Looking at {subject}\" for a moment, then the answer, close, and \"Ask {agentName} a follow-up\". Also used by FloatingAtlas when the mascot is dropped on a card.",
    category: 'Feedback',
    importName: 'AgentExplainPopover',
    props: [
      { name: 'agentName / subject / answer', type: 'string', description: 'Who, about what, and what it says.' },
      { name: 'thinkMs', type: 'number', default: '1500', description: 'How long it thinks first; 0 skips.' },
      { name: 'onFollowUp', type: '() => void', description: 'The follow-up action.' },
      { name: 'triggerLabel', type: 'string', default: '"Explain"', description: 'The button.' },
    ],
    knobs: [],
    accessibility: 'A dialog named "{agentName} asks about {subject}". Escape and a click outside close it and return focus to the button.',
  },
  {
    slug: 'agent-mascot',
    name: 'Agent Mascot',
    description:
      "The agent's plush mascot, ported from the supply-chain portal (GlobeMascot): Atlas, Mercer (with his hat), Iris or Christy, as a face or in full. Full and interactive, it waves on a click, can be picked up and dropped, blinks, and raises its glass to read what is being typed. Sprites are served from assetBase.",
    category: 'Data Display',
    importName: 'AgentMascot',
    props: [
      { name: 'mascot', type: "'atlas' | 'mercer' | 'iris' | 'christy'", default: "'atlas'", description: 'Whose mascot.' },
      { name: 'variant', type: "'face' | 'full'", default: "'face'", description: 'The face (square) or the whole mascot.' },
      { name: 'size', type: 'number', default: '24', description: 'Height in px.' },
      { name: 'interactive / inspecting', type: 'boolean', default: 'false', description: 'Full only: click to wave, drag to drop; hold up the glass.' },
      { name: 'assetBase', type: 'string', default: '"/mascot"', description: 'Where the sprite folders (atlas-v2, mercer-v3, …) are served. AgentMascotAssets sets it for a tree.' },
      { name: 'wearsWatch', type: 'boolean', default: 'false', description: 'Atlas with his watch.' },
      { name: 'alt', type: 'string', default: "''", description: 'Empty when a name beside it says who it is.' },
    ],
    knobs: [],
    accessibility: 'Decorative unless alt is given. Reduced motion keeps it still.',
  },
  {
    slug: 'agent-mark',
    name: 'Agent Mark',
    description:
      "The agent's mark: its logo by key, its mascot's face, or the AI star in an orb when there is neither. The chat panel's own mark (it replaced the portal's WebGL marble), exported with named sizes. A logo that fails to load shows the orb.",
    category: 'Data Display',
    importName: 'AgentMark',
    props: [
      { name: 'agent', type: 'AgentKey', description: "Draws that agent's logo: `<logoBase>/brand/agents/<key>.png`." },
      { name: 'logoBase', type: 'string', default: "'/'", description: 'Where the app serves the logos.' },
      { name: 'logoSrc', type: 'string', description: 'A logo URL. Wins over agent and mascot.' },
      { name: 'mascot', type: 'Mascot | null', description: "The mascot's face, when there is no logoSrc." },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", default: "'md'", description: '16, 20, 24, 32, 48px, or px.' },
      { name: 'label', type: 'string', description: 'Its accessible name. Without it, hidden from screen readers.' },
    ],
    knobs: [],
    accessibility: 'Hidden from screen readers unless label is set (then an image with that name). Not focusable.',
  },
  {
    slug: 'agent-name-tag',
    name: 'Agent Name Tag',
    description:
      "The agent's name with the AI star or its logo, in the agent's own colour (its tint, mixed so it reads in light and dark). Without an agent, or for an agent with no colour, it uses the AI ink. `plain` is the name line over an answer.",
    category: 'Data Display',
    importName: 'AgentNameTag',
    props: [
      { name: 'agent', type: 'AgentKey', description: 'Its name and colour.' },
      { name: 'name', type: 'string', description: "The name shown. Default: the agent's name." },
      { name: 'mark', type: "'star' | 'logo' | 'none'", default: "'star'", description: 'What sits before the name.' },
      { name: 'appearance', type: "'pill' | 'plain'", default: "'pill'", description: 'A tag on a wash, or a plain line.' },
      { name: 'logoBase', type: 'string', default: "'/'", description: 'With mark="logo": where the logos are served.' },
    ],
    knobs: [],
    accessibility: 'Read as text (the name); the star and logo are hidden. 5:1 or more on its wash for every agent, light and dark.',
  },
  {
    slug: 'agent-ask-card',
    name: 'Agent Ask Card',
    description:
      "Ask the agent about one record, in the page: suggested prompts, a question box, the answer and its verification line (verified or not, and the sources). Built from the chat panel's own chips and composer and the transcript bubbles. The caller owns the answer.",
    category: 'Feedback',
    importName: 'AgentAskCard',
    props: [
      { name: 'agentName', type: 'string', description: '"Ask {agentName}", and over its answer.' },
      { name: 'agent / logoSrc', type: 'AgentKey / string', description: 'The header mark.' },
      { name: 'contextLine', type: 'ReactNode', description: 'One line above the prompts.' },
      { name: 'suggestions', type: '(string | ChatPrompt)[]', description: 'Prompts, until something is asked.' },
      { name: 'onAsk', type: '(question: string) => void', description: 'Called when the person sends or picks a prompt.' },
      { name: 'question / answer', type: 'string / ReactNode', description: 'The current question and its answer.' },
      { name: 'isThinking', type: 'boolean', default: 'false', description: 'The typing dots.' },
      { name: 'error / onRetry', type: 'ReactNode / () => void', description: 'The answer failed; "Try again".' },
      { name: 'verification', type: '{ isVerified, label?, sources? }', description: 'The line under the answer.' },
      { name: 'actions', type: 'ReactNode', description: 'Buttons under the answer.' },
      { name: 'onReset', type: '() => void', description: '"New question", once asked.' },
      { name: 'onAttach', type: '(names: string[]) => void', description: 'Shows the attach button.' },
      { name: 'isDisabled', type: 'boolean', default: 'false', description: 'Turns prompts and the question box off.' },
    ],
    knobs: [],
    accessibility: 'A region named "Ask {agentName}". The answer area is a polite live region; a failure is an alert. Enter sends, Shift+Enter breaks the line. Picking a prompt moves focus to the question box.',
  },
  {
    slug: 'message-thread',
    name: 'Message Thread',
    description:
      'The emails, calls and notes behind a record, newest first: each entry a card with a sent / received / call / note icon, who, when, the subject and the body; calls carry their outcome and a folded transcript. Opt-in: grouping by subject ("Re:" ignored, or an explicit topic), note entries, a reply box and an add-note box at the top (DS Textarea and Button; a box shows only when its handler is passed), placeholder cards while loading and an empty line. AgentEmailThread is this component with tone="agent".',
    category: 'Data Display',
    importName: 'MessageThread',
    props: [
      { name: 'entries', type: 'MessageThreadEntry[]', description: 'Oldest first, as written: { id, kind: email | call | note, outbound?, from, to?, when, subject?, body, topic?, citedAs?, outcome?, durationMin?, automated?, turns? }.' },
      { name: 'newestFirst', type: 'boolean', default: 'true', description: 'Show the newest entry at the top.' },
      { name: 'groupBySubject', type: 'boolean', default: 'false', description: 'One group per subject (or topic), newest group first.' },
      { name: 'compose', type: 'MessageThreadCompose', description: '{ mode?, onModeChange?, replyTo?, draft?, onSend?, onAddNote?, isSending?, error?, isDisabled? }. Leave mode unset and the thread opens and closes its boxes itself: after a submit the box stays open while isSending is true or error is set. Clear error when you send again.' },
      { name: 'tone', type: "'neutral' | 'agent'", default: "'neutral'", description: "agent: the agent's own mail and calls in the AI tint." },
      { name: 'isLoading', type: 'boolean', default: 'false', description: 'Three placeholder cards, announced as loading.' },
      { name: 'emptyText', type: 'string', description: 'Shown when there are no entries. Omit to show nothing.' },
      { name: 'label', type: 'string', default: "'Thread'", description: 'Names the list for screen readers.' },
    ],
    knobs: [],
    accessibility: 'An <ol aria-label="Thread"> of entries; with groupBySubject each group is role="group" named by its subject. Entry icons are role="img" named Sent, Received, Call or Note. Opening a box moves focus to its field (named by the box heading); Escape or Cancel closes it and returns focus to the button that opened it; compose.error is tied to the field with aria-describedby.',
  },
  {
    slug: 'record-page',
    name: 'Record Page',
    description:
      'A full page for one record opened from a list: a back link and the pager ("3 of 7") on top; a header card (16px padding, 12px corners, flat) with the record id (12px grey), the title (an h1, 18px/600), a wrapping facts line (13px grey) and the pills at its end, and an optional small progress bar under a hairline; the main column under it; side panels in an <aside> beside it — 8/4 (narrow) or 7/5 (wide) from 1024px, held 24px from the top as the page scrolls. With fillHeightOffset the page fills the window and each column scrolls on its own. Under 1024px it is one column, side panels last.',
    category: 'Layout',
    importName: 'RecordPage',
    usageExample: `import { Card, Pill, RecordPage, StatusStepper } from '@navanta-ai/design-system'

export default function Example() {
  return (
    <RecordPage
      back={{ label: 'Orders', href: '/orders' }}
      pager={{ index: 2, count: 7, onPrevious: goPrevious, onNext: goNext }}
      recordId="PO 4502"
      title="Globex"
      meta={<><span>1,240 units</span><span>· Due 12 Mar</span></>}
      pills={<Pill variant="danger" size="sm">Short</Pill>}
      aside={<Card>…</Card>}
    >
      <StatusStepper title="Order status" steps={steps} totalItems={3} />
      <Card>…</Card>
    </RecordPage>
  )
}`,
    props: [
      { name: 'title', type: 'ReactNode', description: 'The record\'s name: the page\'s h1.' },
      { name: 'recordId / meta / pills', type: 'ReactNode', description: 'The id above the title; one wrapping line of facts under it; status pills at the header\'s end.' },
      { name: 'progress', type: 'ReactNode', description: 'A small progress bar (StepDots) in the header card under a hairline. A StatusStepper is a card: put it first in children.' },
      { name: 'back', type: '{ label, href?, onClick? }', description: 'Back to the list, top left: a link with href, else a button.' },
      { name: 'pager', type: 'RecordPager', description: '{ index, count, onPrevious?, onNext?, previousLabel?, nextLabel?, formatPosition? }. Top right; hidden below 2 records; arrows stay focusable when off.' },
      { name: 'children', type: 'ReactNode', description: 'The main column under the header card (12px gaps).' },
      { name: 'aside / asideLabel', type: 'ReactNode / string', default: "— / 'Details'", description: 'Side panels in a named <aside>; under the main column below 1024px.' },
      { name: 'asideWidth', type: "'narrow' | 'wide'", default: "'narrow'", description: 'Main / side: 8 / 4 or 7 / 5.' },
      { name: 'stickyTop', type: 'number', default: '24', description: 'Where the side column sticks (px) as the page scrolls; it scrolls inside when taller than the window.' },
      { name: 'fillHeightOffset', type: 'number', description: 'From 1024px: fill the window less this many px; each column scrolls on its own and nothing sticks.' },
      { name: 'isLoading / loadingLabel', type: 'boolean / string', default: "false / 'Loading…'", description: 'Placeholders in the header card; the page is aria-busy and a status reads the label.' },
    ],
    knobs: [],
    accessibility: 'The title is the h1; the side column is an <aside> named by asideLabel; the back control is a link (href) or a button; the pager arrows are named Previous / Next and stay focusable (aria-disabled) at the ends, and the position is a polite live region.',
  },
  {
    slug: 'copy-button',
    name: 'Copy Button',
    description:
      'A small icon button that puts a value on the clipboard and shows a green tick for 1.5 s. It is named after what it copies ("Copy order number", then "Order number copied"), and a click does not reach the row or card around it.',
    category: 'Data Display',
    importName: 'CopyButton',
    props: [
      { name: 'value', type: 'string', description: 'The exact text put on the clipboard.' },
      { name: 'label', type: 'string', description: 'What the value is, in a few words ("order number"). Without it, the value itself names the button.' },
      { name: 'size', type: "'sm' | 'md'", default: "'sm'", description: 'Icon 12px (table cells) or 14px (record fields).' },
      { name: 'onCopy', type: '(value: string) => void', description: 'Called after the value is on the clipboard.' },
      { name: '…button attributes', type: 'ButtonHTMLAttributes', description: 'disabled, className, onClick and the rest pass through.' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md'], default: 'sm' },
      { name: 'isNamed', type: 'boolean', default: true },
      { name: 'disabled', type: 'boolean', default: false },
    ],
    accessibility: 'A real button named "Copy <label>"; after a copy a polite role="status" region reads "<Label> copied". Focus shows a 2px ring.',
  },
  {
    slug: 'money',
    name: 'Money',
    description:
      'An amount as tables and records show it: the figure in tabular numerals, then the ISO currency code in a small outlined grey tag, so a list that mixes currencies reads the code as the currency. Takes a number (formatted in en-US by default) or a preformatted string, with the code from `currency` or from the string. Empty shows a dash; loading a pulsing bar.',
    category: 'Data Display',
    importName: 'Money',
    props: [
      { name: 'amount', type: 'number | string | null', description: 'A number, or a formatted string ("122,700" or "EUR 4,980.50"). null / "" shows a dash.' },
      { name: 'currency', type: 'string', description: 'ISO code for the tag. Omitted: taken from a string that starts or ends with one.' },
      { name: 'fractionDigits', type: 'number', description: 'Decimals for a number. Default: 0 for a whole number, else 2.' },
      { name: 'locale', type: 'string', default: "'en-US'", description: 'Number formatting locale.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Figure 12 / 14 / 16px.' },
      { name: 'weight', type: "'regular' | 'medium' | 'semibold'", default: "'regular'", description: 'Figure weight.' },
      { name: 'isLoading', type: 'boolean', default: 'false', description: 'A pulsing bar, aria-busy, "Loading amount" for screen readers.' },
      { name: 'emptyLabel / loadingLabel', type: 'string', default: "'No amount' / 'Loading amount'", description: 'Screen-reader text for the empty and loading states.' },
    ],
    knobs: [
      { name: 'size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      { name: 'weight', type: 'select', options: ['regular', 'medium', 'semibold'], default: 'regular' },
      { name: 'isLoading', type: 'boolean', default: false },
    ],
    accessibility: 'Plain text, not focusable: read as "122,700 USD". Empty reads "No amount"; loading reads "Loading amount".',
  },
  {
    slug: 'product-cell',
    name: 'Product Cell',
    description:
      'An item as a table draws it: a 32px thumbnail (a photo, your own mark, or a package icon if the photo fails), the code as a link (14/500, tabular) and the name under it (12px grey), both cut with "…". href navigates; onOpen opens in place (cmd-click still follows href); with neither the code is plain text. A click on the code does not reach the row.',
    category: 'Data Display',
    importName: 'ProductCell',
    props: [
      { name: 'code', type: 'string', description: 'SKU or part number: the top line and the link.' },
      { name: 'name', type: 'ReactNode', description: 'The line under the code.' },
      { name: 'thumbnail', type: 'ReactNode', description: 'Your own 32px mark (a swatch, an icon tile). Wins over imageSrc.' },
      { name: 'imageSrc', type: 'string', description: 'A photo in a 32px box with 8px corners; a package icon if it fails.' },
      { name: 'href', type: 'string', description: 'The item\'s page. A plain <a>, no framework router.' },
      { name: 'onOpen', type: '() => void', description: 'Opens the item in place. Without href the code is a button.' },
      { name: 'isLoading', type: 'boolean', default: 'false', description: 'Placeholder blocks, aria-busy, "Loading item" for screen readers.' },
    ],
    knobs: [
      { name: 'link', type: 'select', options: ['both', 'href', 'onOpen', 'none'], default: 'both' },
      { name: 'isLoading', type: 'boolean', default: false },
    ],
    accessibility: 'The code is an <a> (href) or a button (onOpen only), underlined on focus. The thumbnail is decorative (alt="").',
  },
]

export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return componentRegistry.find((c) => c.slug === slug)
}
