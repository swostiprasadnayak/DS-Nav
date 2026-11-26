// A block's props spec (<Name>.props.json) is the one list of what an app builder can set on the
// block in UnifyApps: each prop's type, its allowed options (the variants) and its default. The block
// takes its defaults from it, its story takes its controls from it, and scripts/generate.mjs copies it
// into out/blocks.json beside the zip.

export type PropSpec =
  | { type: 'string'; default?: string; description?: string }
  | { type: 'number'; default?: number; description?: string }
  | { type: 'boolean'; default?: boolean; description?: string }
  | { type: 'enum'; options: readonly string[]; default?: string; description?: string }
  | { type: 'json'; default?: unknown; description?: string }

export type BlockSpec = Record<string, PropSpec>

/** A props spec as TypeScript reads it from a .props.json import (every `type` widened to string). */
type LooseSpec = Record<string, { type: string; options?: readonly string[]; default?: unknown; description?: string }>

/** The defaults of every prop that has one, to spread under the props UnifyApps passes in. */
export function defaultsOf(spec: LooseSpec): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(spec)
      .filter(([, prop]) => prop.default !== undefined)
      .map(([name, prop]) => [name, prop.default]),
  )
}

/** Storybook argTypes for the spec: a select for each enum, the matching control for the rest. */
export function argTypesOf(spec: LooseSpec) {
  return Object.fromEntries(
    Object.entries(spec).map(([name, prop]) => {
      const control =
        prop.type === 'enum' && prop.options
          ? { control: prop.options.length > 4 ? 'select' : 'inline-radio', options: prop.options }
          : { control: prop.type === 'string' ? 'text' : prop.type === 'json' ? 'object' : prop.type }
      return [name, { ...control, description: prop.description }]
    }),
  )
}
