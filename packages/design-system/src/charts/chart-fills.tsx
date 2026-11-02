import { ChartColor } from './chart-colors'
import { ChartPattern, type ChartFill, type ChartPatternFill } from './chart-types'

const HATCH_TILE_SIZE = 6
const HATCH_STRIPE_WIDTH = 2.4
const HATCH_STRIPE_OPACITY = 0.85

export function isPatternFill(fill: ChartFill): fill is ChartPatternFill {
  return typeof fill !== 'string'
}

/** The colour a fill reads as — for swatches and tooltips. */
export function fillBaseColor(fill: ChartFill): string {
  return isPatternFill(fill) ? fill.color : fill
}

type PatternDefinition = { id: string; fill: ChartPatternFill }

export type ChartPatternRegistry = {
  definitions: PatternDefinition[]
  /** The SVG paint for a fill: the colour itself, or `url(#…)` of its pattern. */
  toPaint: (fill: ChartFill) => string
}

function patternKey(fill: ChartPatternFill): string {
  return `${fill.pattern}|${fill.color}`
}

/**
 * One `<pattern>` per distinct pattern + colour, ids scoped by `idPrefix` so two charts on a
 * page never share (or clobber) each other's definitions.
 */
export function createPatternRegistry(idPrefix: string, fills: Iterable<ChartFill>): ChartPatternRegistry {
  const idsByKey = new Map<string, string>()
  const definitions: PatternDefinition[] = []
  for (const fill of fills) {
    if (!isPatternFill(fill)) continue
    const key = patternKey(fill)
    if (idsByKey.has(key)) continue
    const id = `${idPrefix}-pattern-${definitions.length}`
    idsByKey.set(key, id)
    definitions.push({ id, fill })
  }
  return {
    definitions,
    toPaint: (fill) => (isPatternFill(fill) ? `url(#${idsByKey.get(patternKey(fill))})` : fill),
  }
}

function PatternTile({ id, fill }: PatternDefinition) {
  switch (fill.pattern) {
    case ChartPattern.DiagonalHatch:
      return (
        <pattern
          id={id}
          width={HATCH_TILE_SIZE}
          height={HATCH_TILE_SIZE}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width={HATCH_TILE_SIZE} height={HATCH_TILE_SIZE} style={{ fill: fill.color }} />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={HATCH_TILE_SIZE}
            strokeWidth={HATCH_STRIPE_WIDTH}
            opacity={HATCH_STRIPE_OPACITY}
            style={{ stroke: ChartColor.Surface }}
          />
        </pattern>
      )
  }
}

export function ChartPatternDefinitions({ registry }: { registry: ChartPatternRegistry }) {
  if (registry.definitions.length === 0) return null
  return (
    <defs>
      {registry.definitions.map((definition) => (
        <PatternTile key={definition.id} {...definition} />
      ))}
    </defs>
  )
}

/** A CSS background that draws a fill on an HTML swatch (legend, tooltip). */
export function fillToCssBackground(fill: ChartFill): string {
  if (!isPatternFill(fill)) return fill
  switch (fill.pattern) {
    case ChartPattern.DiagonalHatch:
      return `repeating-linear-gradient(45deg, ${fill.color} 0 3px, ${ChartColor.Surface} 3px 4.5px)`
  }
}
