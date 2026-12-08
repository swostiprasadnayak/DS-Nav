import type { ReactElement, ReactNode } from 'react'

/** A key of a data row that names a field, used for the category and for every series. */
export type ChartDataKey<Row> = Extract<keyof Row, string>

/** A category on the category (x) axis: the value of `categoryKey` in a row. */
export type ChartCategory = string | number

/* ─── Fills ──────────────────────────────────────────────────────── */

/** Textures a bar can carry so two series stay separable without colour (print, colour-vision deficiency). */
export const ChartPattern = {
  /** 45° white stripes over the colour — the portal's "hatched" second series. */
  DiagonalHatch: 'diagonal-hatch',
} as const
export type ChartPattern = (typeof ChartPattern)[keyof typeof ChartPattern]

/** A textured fill: the pattern drawn over a base colour. */
export type ChartPatternFill = {
  pattern: ChartPattern
  color: string
}

/** A plain colour (any CSS colour, usually a `ChartColor` token) or a textured fill. */
export type ChartFill = string | ChartPatternFill

/* ─── Series ─────────────────────────────────────────────────────── */

/** The figure printed above each bar. */
export type ChartValueLabel = {
  /** Turns the bar's value into the printed text. Default: the value as-is. */
  format?: (value: number) => string
  /** Default: `ChartColor.AxisText`. */
  color?: string
  /** Default: 400. */
  fontWeight?: number
  /** Default: 11. */
  fontSize?: number
  /** A row field to print instead of the bar's own value, e.g. the step of a waterfall bar drawn as a `[from, to]` range. */
  dataKey?: string
}

export type ChartBarSeries<Row> = {
  /** The row field holding this series' value (a number, or null for no bar). */
  dataKey: ChartDataKey<Row>
  /** The series' name, shown in the tooltip. */
  name: string
  /** The bar fill. Default: the next colour of `CHART_SERIES_PALETTE`. */
  fill?: ChartFill
  /** A fill for one bar, picked from its row (e.g. highlighted weeks). Returning undefined keeps `fill`. */
  pointFill?: (row: Row, index: number) => ChartFill | undefined
  /** Series sharing a `stackId` stack on top of each other; series without one sit side by side. */
  stackId?: string
  /** Radius of the bar's two top corners, in px. Default: 2. */
  radius?: number
  /** Widest a bar may grow, in px, or null to let bars fill the band. Default: 40. */
  maxBarSize?: number | null
  /** A fixed bar width, in px. Default: sized by the band. */
  barSize?: number
  /** Prints each bar's value above it. Default: no labels. */
  valueLabel?: ChartValueLabel
}

/** How a line runs between its points. */
export const ChartLineCurve = {
  Linear: 'linear',
  Monotone: 'monotone',
} as const
export type ChartLineCurve = (typeof ChartLineCurve)[keyof typeof ChartLineCurve]

/** The marker drawn on each point of a line. */
export const ChartLineDot = {
  /** A dot filled with the line colour. */
  Filled: 'filled',
  /** A ring in the line colour around a surface-coloured centre. */
  Hollow: 'hollow',
  None: 'none',
} as const
export type ChartLineDot = (typeof ChartLineDot)[keyof typeof ChartLineDot]

export type ChartLineSeries<Row> = {
  /** The row field holding this series' value (a number, or null for a gap). */
  dataKey: ChartDataKey<Row>
  /** The series' name, shown in the tooltip. */
  name: string
  /** The stroke colour. Default: the next colour of `CHART_SERIES_PALETTE`. */
  color?: string
  /** Default: `ChartLineCurve.Linear`. */
  curve?: ChartLineCurve
  /** Default: 2. */
  strokeWidth?: number
  /** Default: `ChartLineDot.Filled`. */
  dot?: ChartLineDot
  /** Default: 3. */
  dotRadius?: number
  /** Radius of the dot under the pointer. Default: the chart library's own active dot. */
  activeDotRadius?: number
  /** Draws across null values instead of leaving a gap. Default: false. */
  connectNulls?: boolean
  /** SVG dash pattern, e.g. `'6 4'` for last period's line. Default: solid. */
  dashPattern?: string
  /** Fills the space under the line with a light tint of its colour. Default: false. */
  area?: boolean
}

/** What a series is drawn as inside a `ChartComposed`. */
export const ChartSeriesKind = {
  Bar: 'bar',
  Line: 'line',
} as const
export type ChartSeriesKind = (typeof ChartSeriesKind)[keyof typeof ChartSeriesKind]

export type ChartComposedSeries<Row> =
  | ({ kind: typeof ChartSeriesKind.Bar } & ChartBarSeries<Row>)
  | ({ kind: typeof ChartSeriesKind.Line } & ChartLineSeries<Row>)

/* ─── Axes ───────────────────────────────────────────────────────── */

/** Which category ticks print: every nth (0 = all), or a strategy that drops overlapping ones. */
export type ChartTickInterval =
  | number
  | 'preserveStart'
  | 'preserveEnd'
  | 'preserveStartEnd'
  | 'equidistantPreserveStart'

/** What a custom tick renderer receives: the tick's anchor point and its category. */
export type ChartTickProps = {
  x: number
  y: number
  value: ChartCategory
  index: number
}

export type ChartCategoryAxis = {
  /** Default: the chart library's `'preserveEnd'`. Pass 0 to print every category. */
  interval?: ChartTickInterval
  /** Turns a category into its tick text. */
  tickFormatter?: (category: ChartCategory, index: number) => string
  /** Draws a tick yourself (e.g. `ChartTwoLineTick`). Overrides `tickFormatter`, `tickFontSize` and `tickColor`. */
  renderTick?: (tick: ChartTickProps) => ReactElement
  /** Height reserved for the ticks, in px. Default: the chart library's 30. */
  height?: number
  /** Space between the axis line and the tick text, in px. */
  tickMargin?: number
  /** Default: 11. */
  tickFontSize?: number
  /** Default: `ChartColor.AxisText`. */
  tickColor?: string
  /** Draws the baseline. Default: true. */
  showAxisLine?: boolean
}

/** One end of the value axis: a number, or a keyword the chart library resolves from the data. */
export type ChartDomainBound = number | 'auto' | 'dataMin' | 'dataMax'

export type ChartValueAxis = {
  /** Default: `[0, 'auto']`. */
  domain?: readonly [ChartDomainBound, ChartDomainBound]
  /** The exact ticks to print. Default: computed from the domain. */
  ticks?: readonly number[]
  /** Turns a tick value into its text. */
  tickFormatter?: (value: number, index: number) => string
  /** Width reserved for the ticks, in px. Default: the chart library's 60. */
  width?: number
  /** Default: true. */
  allowDecimals?: boolean
  /** Default: 11. */
  tickFontSize?: number
  /** Default: `ChartColor.AxisText`. */
  tickColor?: string
  /** Draws the vertical axis line. Default: false. */
  showAxisLine?: boolean
}

/* ─── Reference lines and areas ──────────────────────────────────── */

/** The box a reference line or area hands to its label. A vertical line has width 0. */
export type ChartViewBox = {
  x: number
  y: number
  width: number
  height: number
}

/** Where a plain reference label sits relative to its line or area. */
export const ChartReferenceLabelPosition = {
  Top: 'top',
  Bottom: 'bottom',
  Left: 'left',
  Right: 'right',
  InsideTop: 'insideTop',
  InsideBottom: 'insideBottom',
  InsideLeft: 'insideLeft',
  InsideRight: 'insideRight',
  InsideTopLeft: 'insideTopLeft',
  InsideTopRight: 'insideTopRight',
  InsideBottomLeft: 'insideBottomLeft',
  InsideBottomRight: 'insideBottomRight',
} as const
export type ChartReferenceLabelPosition =
  (typeof ChartReferenceLabelPosition)[keyof typeof ChartReferenceLabelPosition]

export type ChartReferenceLabel = {
  text: string
  position: ChartReferenceLabelPosition
  /** Default: `ChartColor.Reference`. */
  color?: string
  /** Default: 11. */
  fontSize?: number
}

type ChartReferenceLineCommon = {
  /** Default: `ChartColor.Reference`. */
  color?: string
  /** SVG dash pattern. Default: `'4 4'`. Pass `'0'` for a solid line. */
  dashPattern?: string
  /** A plain text label. */
  label?: ChartReferenceLabel
  /** Draws the label yourself (e.g. `ChartReferencePill`). Overrides `label`. */
  renderLabel?: (viewBox: ChartViewBox) => ReactNode
}

/** A horizontal line at a value, e.g. a target. */
export type ChartValueReferenceLine = ChartReferenceLineCommon & {
  value: number
  /** Prints the value in the value-axis gutter, in the line's colour, nudged clear of other gutter values. */
  showValueInAxisGutter?: boolean
}

/** A vertical line at a category, e.g. "now". */
export type ChartCategoryReferenceLine = ChartReferenceLineCommon & {
  category: ChartCategory
}

export type ChartReferenceLine = ChartValueReferenceLine | ChartCategoryReferenceLine

/** A shaded band across a range of categories (e.g. the forecast weeks) and/or values. */
export type ChartReferenceArea = {
  fromCategory?: ChartCategory
  toCategory?: ChartCategory
  fromValue?: number
  toValue?: number
  /** Default: `'transparent'` — an invisible area still carries a label. */
  fill?: string
  /** Default: 1. */
  fillOpacity?: number
  /** Widens the value axis so the whole area is visible. Default: false. */
  extendsDomain?: boolean
  /** Draws a label for the area (e.g. `ChartReferenceCaption`). */
  renderLabel?: (viewBox: ChartViewBox) => ReactNode
}

/* ─── Tooltip ────────────────────────────────────────────────────── */

export const ChartTooltipVariant = {
  /** Surface card with a border — the portal's `ChartTip`. */
  Light: 'light',
  /** Near-black card with white text — the portal's trajectory tooltip. */
  Dark: 'dark',
} as const
export type ChartTooltipVariant = (typeof ChartTooltipVariant)[keyof typeof ChartTooltipVariant]

/** What marks the hovered category on the plot. */
export const ChartCursor = {
  /** A faint band behind the category. Default for `ChartBar`; on line and composed charts it draws as `Line`. */
  Band: 'band',
  /** A thin solid vertical line. Default for `ChartLine`. */
  Line: 'line',
  /** A dashed vertical line in the axis-line colour. Default for `ChartComposed`. */
  DashedLine: 'dashed-line',
  None: 'none',
} as const
export type ChartCursor = (typeof ChartCursor)[keyof typeof ChartCursor]

/** One series' value at the hovered category. */
export type ChartTooltipEntry<Row> = {
  dataKey: ChartDataKey<Row>
  name: string
  value: number | null
  /** The series' colour (a pattern fill's base colour). */
  color: string
  row: Row
}

/** Everything a tooltip knows about the hovered category. */
export type ChartTooltipContext<Row> = {
  category: ChartCategory
  row: Row
  entries: ChartTooltipEntry<Row>[]
}

export type ChartTooltipOptions<Row> = {
  /** Default: `ChartTooltipVariant.Light`. */
  variant?: ChartTooltipVariant
  /** Default: per chart (see `ChartCursor`). */
  cursor?: ChartCursor
  /** Band fill or line stroke of the cursor. Default: `ChartColor.Cursor` (band), `ChartColor.CursorLine` (line), `ChartColor.AxisLine` (dashed line). */
  cursorColor?: string
  /** The tooltip's first line. Default: the category. */
  formatTitle?: (context: ChartTooltipContext<Row>) => ReactNode
  /** One line per series. Default: `"<name> <value>"`, with "—" for a null value. */
  formatEntry?: (entry: ChartTooltipEntry<Row>) => ReactNode
  /** Leaves an entry out (e.g. series with no value this week). The tooltip hides when none are left. */
  isEntryShown?: (entry: ChartTooltipEntry<Row>) => boolean
  /** A colour chip before each entry. Default: true for `Dark`, false for `Light`. */
  showSwatches?: boolean
  /** Replaces the whole tooltip body. Wrap it in `ChartTooltipCard` to keep the shell. */
  renderContent?: (context: ChartTooltipContext<Row>) => ReactNode
}

/* ─── Frame ──────────────────────────────────────────────────────── */

export type ChartMargin = {
  top?: number
  right?: number
  bottom?: number
  left?: number
}

/** Props every chart of the family takes. */
export type ChartFrameProps<Row> = {
  /** One row per category, in axis order. */
  data: readonly Row[]
  /** The row field naming each category (x axis). */
  categoryKey: ChartDataKey<Row>
  /** The chart's accessible name — what it shows, in a sentence fragment. */
  title: string
  /** A longer accessible description: the reading a sighted user takes from it. */
  description?: string
  /** A number of px, or a CSS length such as `'100%'` to fill a sized parent. Default: 220. */
  height?: number | string
  /** Space around the plot, in px. Default: `{ top: 8, right: 8, bottom: 0, left: 0 }`. */
  margin?: ChartMargin
  /** Horizontal grid lines. Default: true. */
  showGrid?: boolean
  categoryAxis?: ChartCategoryAxis
  valueAxis?: ChartValueAxis
  /** Tooltip options, or false for none. Default: the light tooltip. */
  tooltip?: ChartTooltipOptions<Row> | false
  referenceLines?: readonly ChartReferenceLine[]
  referenceAreas?: readonly ChartReferenceArea[]
  /** Animates the series in, honouring `prefers-reduced-motion`. Default: false. */
  isAnimated?: boolean
  className?: string
}
