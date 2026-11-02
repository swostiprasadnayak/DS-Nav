/**
 * The chart family's colours, as references to the `--chart-*` tokens in `tokens.css`.
 * Values are `var(...)` strings so a theme (light/dark) re-colours every chart at once.
 */
export const ChartColor = {
  /** Primary series blue. */
  Blue: 'var(--chart-series-blue)',
  /** The blue's soft tint — the "rest" next to highlighted blue bars. */
  BlueLight: 'var(--chart-series-blue-light)',
  /** Second series, paired with `Blue`. */
  Sky: 'var(--chart-series-sky)',
  IrisDark: 'var(--chart-series-iris-dark)',
  Iris: 'var(--chart-series-iris)',
  IrisMedium: 'var(--chart-series-iris-medium)',
  IrisLight: 'var(--chart-series-iris-light)',
  /** A barely-there iris wash, for shading a region (e.g. forecast weeks). */
  IrisWash: 'var(--chart-series-iris-wash)',
  Orange: 'var(--chart-series-orange)',
  Red: 'var(--chart-series-red)',
  Amber: 'var(--chart-series-amber)',
  /** Neutral ink for targets, goals and their labels. */
  Reference: 'var(--chart-reference)',
  /** Tick text and value labels. */
  AxisText: 'var(--chart-axis-text)',
  /** Strong text: tooltip titles, emphasised value labels and ticks. */
  TextStrong: 'var(--chart-text-strong)',
  /** The baseline and the dashed cursor. */
  AxisLine: 'var(--chart-axis-line)',
  Grid: 'var(--chart-grid)',
  /** The faint band behind the hovered category. */
  Cursor: 'var(--chart-cursor)',
  /** The thin solid line over the hovered category. */
  CursorLine: 'var(--chart-cursor-line)',
  /** The plot's surface: hollow dot centres, pills, hatch stripes. */
  Surface: 'var(--chart-surface)',
} as const
export type ChartColor = (typeof ChartColor)[keyof typeof ChartColor]

/** The colours series take, in order, when they do not name their own. */
export const CHART_SERIES_PALETTE: readonly string[] = [
  ChartColor.Blue,
  ChartColor.Sky,
  ChartColor.Iris,
  ChartColor.IrisLight,
  ChartColor.Orange,
  ChartColor.Amber,
]

export function paletteColorAt(seriesIndex: number): string {
  return CHART_SERIES_PALETTE[seriesIndex % CHART_SERIES_PALETTE.length]
}
