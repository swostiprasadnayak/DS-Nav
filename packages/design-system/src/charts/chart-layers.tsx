import { useId, useMemo, type ComponentProps, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import {
  Area,
  Bar,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type TooltipContentProps,
  type XAxisTickContentProps,
} from 'recharts'
import { ChartColor, paletteColorAt } from './chart-colors'
import { ChartPatternDefinitions, createPatternRegistry, fillBaseColor, type ChartPatternRegistry } from './chart-fills'
import { ReferenceLabelSlot, ReferenceValuesInAxisGutter, type GutterValue } from './chart-reference-labels'
import { DefaultTooltipBody } from './ChartTooltip'
import {
  ChartCursor,
  ChartLineCurve,
  ChartLineDot,
  type ChartBarSeries,
  type ChartCategory,
  type ChartDataKey,
  type ChartFill,
  type ChartFrameProps,
  type ChartLineSeries,
  type ChartReferenceLine,
  type ChartTickProps,
  type ChartTooltipContext,
  type ChartTooltipOptions,
  type ChartValueReferenceLine,
} from './chart-types'

/* ─── Portal look: the defaults every chart starts from ─────────── */

export const DEFAULT_CHART_HEIGHT = 220
export const DEFAULT_CHART_MARGIN = { top: 8, right: 8, bottom: 0, left: 0 } as const
const DEFAULT_TICK_FONT_SIZE = 11
const DEFAULT_VALUE_LABEL_FONT_SIZE = 11
const DEFAULT_BAR_RADIUS = 2
const DEFAULT_MAX_BAR_SIZE = 40
const DEFAULT_LINE_STROKE_WIDTH = 2
const DEFAULT_DOT_RADIUS = 3
const HOLLOW_DOT_STROKE_WIDTH = 1.5
const DEFAULT_DASH_PATTERN = '4 4'
const AREA_FILL_OPACITY = 0.15
const DEFAULT_REFERENCE_LABEL_FONT_SIZE = 11

export const VISUALLY_HIDDEN: CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

/** The chart library's animation switch: off, or on while honouring reduced motion. */
export function toAnimationSetting(isAnimated: boolean): boolean | 'auto' {
  return isAnimated ? 'auto' : false
}

/* ─── Frame ──────────────────────────────────────────────────────── */

/** The ARIA attributes that name and describe a chart's focusable SVG. */
export type ChartAccessibleNameProps = {
  'aria-labelledby': string
  'aria-describedby': string | undefined
}

type ChartFrameElementProps = {
  title: string
  description?: string
  height: number | string
  className?: string
  /** Renders the chart, spreading the naming props onto the chart library's root element. */
  children: (accessibleNameProps: ChartAccessibleNameProps) => ReactElement
}

/**
 * The sized box every chart draws in, with its visually hidden title and description.
 * The chart library's accessibility layer stays on: its SVG is focusable (`role="application"`,
 * `tabIndex=0`) and the arrow keys move the tooltip, so the SVG itself carries the name and
 * description by reference rather than a wrapping `role="img"`, which would make it presentational.
 */
export function ChartFrame({ title, description, height, className, children }: ChartFrameElementProps) {
  const titleId = useId()
  const descriptionId = useId()
  const accessibleNameProps: ChartAccessibleNameProps = {
    'aria-labelledby': titleId,
    'aria-describedby': description ? descriptionId : undefined,
  }
  return (
    <div className={className} style={{ position: 'relative', width: '100%', height }}>
      <span id={titleId} style={VISUALLY_HIDDEN}>
        {title}
      </span>
      {description && (
        <span id={descriptionId} style={VISUALLY_HIDDEN}>
          {description}
        </span>
      )}
      <ResponsiveContainer width="100%" height="100%">
        {children(accessibleNameProps)}
      </ResponsiveContainer>
    </div>
  )
}

/* ─── Series ─────────────────────────────────────────────────────── */

/** What the tooltip needs to know about each series: its name and swatch colour. */
export type SeriesIdentity = { name: string; color: string }

export function resolveBarFill<Row>(series: ChartBarSeries<Row>, seriesIndex: number): ChartFill {
  return series.fill ?? paletteColorAt(seriesIndex)
}

export function resolveLineColor<Row>(series: ChartLineSeries<Row>, seriesIndex: number): string {
  return series.color ?? paletteColorAt(seriesIndex)
}

/** Every fill the bars will paint, so each distinct pattern is defined once. */
function collectBarFills<Row>(
  data: readonly Row[],
  barSeries: readonly { series: ChartBarSeries<Row>; seriesIndex: number }[],
): ChartFill[] {
  return barSeries.flatMap(({ series, seriesIndex }) => {
    const pointFills = series.pointFill
      ? data.flatMap((row, rowIndex) => series.pointFill?.(row, rowIndex) ?? [])
      : []
    return [resolveBarFill(series, seriesIndex), ...pointFills]
  })
}

/** A stable, url()-safe id prefix and the pattern registry for a chart's bars. */
export function usePatternRegistry<Row>(
  data: readonly Row[],
  barSeries: readonly { series: ChartBarSeries<Row>; seriesIndex: number }[],
): ChartPatternRegistry {
  const idPrefix = `chart${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return useMemo(() => createPatternRegistry(idPrefix, collectBarFills(data, barSeries)), [idPrefix, data, barSeries])
}

function formatValueLabel(format: ((value: number) => string) | undefined, value: unknown): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return ''
  return format ? format(value) : String(value)
}

export function renderBarSeries<Row>(
  series: ChartBarSeries<Row>,
  seriesIndex: number,
  data: readonly Row[],
  registry: ChartPatternRegistry,
  isAnimated: boolean,
): ReactElement {
  const fill = resolveBarFill(series, seriesIndex)
  const radius = series.radius ?? DEFAULT_BAR_RADIUS
  const { pointFill, valueLabel } = series
  return (
    <Bar
      key={`bar-${series.dataKey}`}
      dataKey={series.dataKey}
      name={series.name}
      fill={registry.toPaint(fill)}
      stackId={series.stackId}
      radius={[radius, radius, 0, 0]}
      maxBarSize={series.maxBarSize === null ? undefined : (series.maxBarSize ?? DEFAULT_MAX_BAR_SIZE)}
      barSize={series.barSize}
      isAnimationActive={toAnimationSetting(isAnimated)}
    >
      {pointFill &&
        data.map((row, rowIndex) => (
          <Cell key={`cell-${rowIndex}`} fill={registry.toPaint(pointFill(row, rowIndex) ?? fill)} />
        ))}
      {valueLabel && (
        <LabelList
          dataKey={valueLabel.dataKey ?? series.dataKey}
          position="top"
          formatter={(value: unknown) => formatValueLabel(valueLabel.format, value)}
          style={{
            fontSize: valueLabel.fontSize ?? DEFAULT_VALUE_LABEL_FONT_SIZE,
            fontWeight: valueLabel.fontWeight ?? 400,
            fill: valueLabel.color ?? ChartColor.AxisText,
          }}
        />
      )}
    </Bar>
  )
}

function lineDot(dot: ChartLineDot, color: string, radius: number) {
  switch (dot) {
    case ChartLineDot.Filled:
      return { r: radius, fill: color }
    case ChartLineDot.Hollow:
      return { r: radius, stroke: color, strokeWidth: HOLLOW_DOT_STROKE_WIDTH, fill: ChartColor.Surface }
    case ChartLineDot.None:
      return false
  }
}

export function renderLineSeries<Row>(series: ChartLineSeries<Row>, seriesIndex: number, isAnimated: boolean): ReactElement {
  const color = resolveLineColor(series, seriesIndex)
  const lineProps = {
    type: series.curve ?? ChartLineCurve.Linear,
    dataKey: series.dataKey,
    name: series.name,
    stroke: color,
    strokeWidth: series.strokeWidth ?? DEFAULT_LINE_STROKE_WIDTH,
    strokeDasharray: series.dashPattern,
    dot: lineDot(series.dot ?? ChartLineDot.Filled, color, series.dotRadius ?? DEFAULT_DOT_RADIUS),
    activeDot: series.activeDotRadius == null ? true : { r: series.activeDotRadius },
    connectNulls: series.connectNulls ?? false,
    isAnimationActive: toAnimationSetting(isAnimated),
  }
  if (series.area) return <Area key={`line-${series.dataKey}`} {...lineProps} fill={color} fillOpacity={AREA_FILL_OPACITY} />
  return <Line key={`line-${series.dataKey}`} {...lineProps} />
}

/* ─── Tooltip ────────────────────────────────────────────────────── */

type CursorGeometry = {
  points?: { x: number; y: number }[]
  x?: number
  y?: number
  width?: number
  height?: number
}

/** A vertical cursor line; works with both the band geometry (bar charts) and the point geometry (others). */
function CursorLine({ points, x, y, width, height, stroke, dashPattern }: CursorGeometry & { stroke: string; dashPattern?: string }) {
  const top = points?.[0] ?? (x != null && y != null ? { x: x + (width ?? 0) / 2, y } : undefined)
  if (!top) return null
  const bottomY = points?.[1]?.y ?? (y != null && height != null ? y + height : top.y)
  return <line x1={top.x} x2={top.x} y1={top.y} y2={bottomY} strokeWidth={1} strokeDasharray={dashPattern} style={{ stroke }} pointerEvents="none" />
}

function cursorSetting(cursor: ChartCursor, cursorColor: string | undefined) {
  switch (cursor) {
    case ChartCursor.Band:
      return { fill: cursorColor ?? ChartColor.Cursor }
    case ChartCursor.Line:
      return <CursorLine stroke={cursorColor ?? ChartColor.CursorLine} />
    case ChartCursor.DashedLine:
      return <CursorLine stroke={cursorColor ?? ChartColor.AxisLine} dashPattern={DEFAULT_DASH_PATTERN} />
    case ChartCursor.None:
      return false
  }
}

function toTooltipContext<Row>(
  props: TooltipContentProps<number, string>,
  categoryKey: ChartDataKey<Row>,
  seriesByKey: ReadonlyMap<string, SeriesIdentity>,
): ChartTooltipContext<Row> | null {
  const { active, payload, label } = props
  if (!active || !payload?.length) return null
  const row = payload[0].payload as Row
  const entries = payload.flatMap((item) => {
    const dataKey = String(item.dataKey) as ChartDataKey<Row>
    const identity = seriesByKey.get(dataKey)
    if (!identity) return []
    const value = typeof item.value === 'number' ? item.value : null
    return [{ dataKey, name: identity.name, value, color: identity.color, row }]
  })
  const category: ChartCategory = label ?? (row[categoryKey] as ChartCategory)
  return { category, row, entries }
}

function renderTooltip<Row>(
  options: ChartTooltipOptions<Row>,
  defaultCursor: ChartCursor,
  categoryKey: ChartDataKey<Row>,
  seriesByKey: ReadonlyMap<string, SeriesIdentity>,
): ReactElement {
  return (
    <Tooltip
      key="tooltip"
      cursor={cursorSetting(options.cursor ?? defaultCursor, options.cursorColor)}
      wrapperStyle={{ outline: 'none' }}
      content={(props) => {
        const context = toTooltipContext<Row>(props as TooltipContentProps<number, string>, categoryKey, seriesByKey)
        if (!context) return null
        return options.renderContent ? options.renderContent(context) : <DefaultTooltipBody context={context} options={options} />
      }}
    />
  )
}

/* ─── Reference lines and areas ──────────────────────────────────── */

function isValueReferenceLine(line: ChartReferenceLine): line is ChartValueReferenceLine {
  return 'value' in line
}

type ReferenceLineLabel = ComponentProps<typeof ReferenceLine>['label']

function referenceLabel(line: ChartReferenceLine): ReferenceLineLabel {
  if (line.renderLabel) return <ReferenceLabelSlot render={line.renderLabel} />
  if (!line.label) return undefined
  return {
    value: line.label.text,
    position: line.label.position,
    fontSize: line.label.fontSize ?? DEFAULT_REFERENCE_LABEL_FONT_SIZE,
    fill: line.label.color ?? ChartColor.Reference,
  }
}

function renderReferenceLine(line: ChartReferenceLine, index: number): ReactElement {
  const stroke = line.color ?? ChartColor.Reference
  const position = isValueReferenceLine(line) ? { y: line.value } : { x: line.category }
  return (
    <ReferenceLine
      key={`reference-line-${index}`}
      {...position}
      stroke={stroke}
      strokeDasharray={line.dashPattern ?? DEFAULT_DASH_PATTERN}
      label={referenceLabel(line)}
    />
  )
}

/* ─── Axes ───────────────────────────────────────────────────────── */

function toTickProps(props: XAxisTickContentProps): ChartTickProps {
  return { x: Number(props.x), y: Number(props.y), value: props.payload.value as ChartCategory, index: props.index }
}

/* ─── Everything but the series ──────────────────────────────────── */

/**
 * The layers every chart shares, in paint order: shaded areas, grid, axes, tooltip,
 * reference lines and their gutter values, pattern definitions, then the series.
 */
export function renderCartesianLayers<Row>({
  frame,
  defaultCursor,
  seriesByKey,
  registry,
  seriesElements,
}: {
  frame: ChartFrameProps<Row>
  defaultCursor: ChartCursor
  seriesByKey: ReadonlyMap<string, SeriesIdentity>
  registry: ChartPatternRegistry
  seriesElements: ReactElement[]
}): ReactNode[] {
  const { categoryAxis = {}, valueAxis = {}, referenceLines = [], referenceAreas = [], tooltip = {} } = frame
  const { renderTick } = categoryAxis
  const gutterValues: GutterValue[] = referenceLines
    .filter(isValueReferenceLine)
    .filter((line) => line.showValueInAxisGutter)
    .map((line) => ({ value: line.value, color: line.color ?? ChartColor.Reference }))

  return [
    ...referenceAreas.map((area, index) => (
      <ReferenceArea
        key={`reference-area-${index}`}
        x1={area.fromCategory}
        x2={area.toCategory}
        y1={area.fromValue}
        y2={area.toValue}
        fill={area.fill ?? 'transparent'}
        fillOpacity={area.fillOpacity ?? 1}
        ifOverflow={area.extendsDomain ? 'extendDomain' : 'discard'}
        label={area.renderLabel ? <ReferenceLabelSlot render={area.renderLabel} /> : undefined}
      />
    )),
    frame.showGrid === false ? null : <CartesianGrid key="grid" vertical={false} stroke={ChartColor.Grid} />,
    <XAxis
      key="category-axis"
      dataKey={frame.categoryKey}
      interval={categoryAxis.interval}
      height={categoryAxis.height}
      tickMargin={categoryAxis.tickMargin}
      tickLine={false}
      axisLine={categoryAxis.showAxisLine === false ? false : { stroke: ChartColor.AxisLine }}
      tickFormatter={categoryAxis.tickFormatter}
      tick={
        renderTick
          ? (props: XAxisTickContentProps) => renderTick(toTickProps(props))
          : { fontSize: categoryAxis.tickFontSize ?? DEFAULT_TICK_FONT_SIZE, fill: categoryAxis.tickColor ?? ChartColor.AxisText }
      }
    />,
    <YAxis
      key="value-axis"
      domain={valueAxis.domain}
      ticks={valueAxis.ticks}
      width={valueAxis.width}
      allowDecimals={valueAxis.allowDecimals}
      tickFormatter={valueAxis.tickFormatter}
      tickLine={false}
      axisLine={valueAxis.showAxisLine ? { stroke: ChartColor.AxisLine } : false}
      tick={{ fontSize: valueAxis.tickFontSize ?? DEFAULT_TICK_FONT_SIZE, fill: valueAxis.tickColor ?? ChartColor.AxisText }}
    />,
    tooltip === false ? null : renderTooltip(tooltip, defaultCursor, frame.categoryKey, seriesByKey),
    ...referenceLines.map(renderReferenceLine),
    gutterValues.length > 0 ? <ReferenceValuesInAxisGutter key="gutter-values" values={gutterValues} /> : null,
    <ChartPatternDefinitions key="patterns" registry={registry} />,
    ...seriesElements,
  ]
}

export function seriesIdentityFromFill(name: string, fill: ChartFill): SeriesIdentity {
  return { name, color: fillBaseColor(fill) }
}
