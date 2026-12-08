import React from 'react'
import { AiRecommendationBandV2Demo } from '@/app/components/versions/ai-recommendation-band-v2'
import { AiRecommendationBandV8Demo } from '@/app/components/versions/ai-recommendation-band-v8'
import { AiRecommendationBandV7Demo } from '@/app/components/versions/ai-recommendation-band-v7'
import { AiRecommendationBandV6Demo } from '@/app/components/versions/ai-recommendation-band-v6'
import { AiRecommendationBandV5Demo } from '@/app/components/versions/ai-recommendation-band-v5'
import { AiRecommendationBandV3Demo, AiRecommendationBandV4Demo } from '@/app/components/versions/ai-recommendation-band-v3'
import {
  ActualToScenarioChart,
  BarsAndLineChart,
  BelowZeroChart,
  CHART_KIND_USAGE,
  GoalLineChart,
  PairedHatchedChart,
  PickedWeeksChart,
  StackedChart,
  TargetLineChart,
  ValueLabelsChart,
  VsLastPeriodChart,
  WaterfallChart,
} from '@/app/components/versions/chart-kinds'

export interface VersionProp { name: string; type: string; description: string }
export interface ComponentVersion {
  id: string
  label: string
  /** Where the design comes from. */
  source: string
  /** What is new against version 1, in a few words. */
  whatsNew: string
  Demo: React.ComponentType
  usage: string
  /** Install command. Default: the CLI `add` for the page's component. */
  install?: string
  props: VersionProp[]
}

/** The Recharts set lives in its own entry, with recharts as a peer. */
const CHARTS_INSTALL = 'npm install @navanta-ai/design-system recharts'

/** Extra versions per component slug. Version 1 is the component's Overview. */
export const COMPONENT_VERSIONS: Record<string, ComponentVersion[]> = {
  'line-chart': [
    {
      id: 'v2',
      label: 'Version 2',
      source: 'Store planner · Pilot executive dashboard',
      whatsNew: 'Target line',
      Demo: TargetLineChart,
      usage: CHART_KIND_USAGE.targetLine,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series', type: 'ChartLineSeries[]', description: 'dataKey, name, color, curve, dot, dashPattern, area' },
        { name: 'referenceLines', type: '{ value, label }[]', description: 'Dashed target with its label' },
        { name: 'valueAxis', type: '{ domain, ticks, tickFormatter }', description: 'Range and tick text' },
        { name: 'tooltip', type: '{ formatEntry, isEntryShown }', description: 'Tooltip text per line' },
      ],
    },
    {
      id: 'v3',
      label: 'Version 3',
      source: 'LPS pricing · Pricing owner · Overview',
      whatsNew: 'Vs last period',
      Demo: VsLastPeriodChart,
      usage: CHART_KIND_USAGE.vsLastPeriod,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series[].dashPattern', type: 'string', description: "Dashed line, e.g. '6 4'" },
        { name: 'series[].dot', type: 'ChartLineDot', description: 'None hides the points' },
        { name: 'valueAxis', type: '{ domain, ticks, tickFormatter }', description: 'Tight range so small moves show' },
      ],
    },
    {
      id: 'v4',
      label: 'Version 4',
      source: 'Allison procurement · Pricing › Scenario Analysis',
      whatsNew: 'Actual → scenario',
      Demo: ActualToScenarioChart,
      usage: CHART_KIND_USAGE.actualToScenario,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series[].area', type: 'boolean', description: 'Fill under the line' },
        { name: 'data[key]', type: 'number | undefined', description: 'Leave out to end or start a line' },
        { name: 'referenceAreas', type: '{ fromCategory, toCategory, fill }[]', description: 'Grey future zone' },
        { name: 'referenceLines[].category', type: 'string', description: 'Vertical line, e.g. "Buy by"' },
      ],
    },
    {
      id: 'v5',
      label: 'Version 5',
      source: 'Store planner · Inventory trajectory',
      whatsNew: 'Bars + line',
      Demo: BarsAndLineChart,
      usage: CHART_KIND_USAGE.barsAndLine,
      install: CHARTS_INSTALL,
      props: [
        { name: 'ChartComposed series[].kind', type: 'ChartSeriesKind', description: 'Bar or Line; later series paint on top' },
        { name: 'series[].stackId', type: 'string', description: 'Stack bars in one column' },
        { name: 'referenceLines[].showValueInAxisGutter', type: 'boolean', description: 'Threshold value by the axis' },
        { name: 'renderLabel', type: '(viewBox) => node', description: 'ChartReferencePill or ChartReferenceCaption' },
        { name: 'tooltip.variant', type: 'ChartTooltipVariant', description: 'Dark card' },
      ],
    },
  ],
  'bar-chart': [
    {
      id: 'v2',
      label: 'Version 2',
      source: 'Store planner · Lost sales',
      whatsNew: 'Picked-out weeks',
      Demo: PickedWeeksChart,
      usage: CHART_KIND_USAGE.pickedWeeks,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series', type: 'ChartBarSeries[]', description: 'dataKey, name, fill, radius, maxBarSize, valueLabel, stackId' },
        { name: 'series[].pointFill', type: '(row) => fill', description: 'Colour per bar' },
        { name: 'tooltip.formatEntry', type: '(entry) => string', description: 'Tooltip text; entry.row is the row' },
        { name: 'categoryAxis.interval', type: 'number', description: '0 prints every label' },
      ],
    },
    {
      id: 'v3',
      label: 'Version 3',
      source: 'Store planner · Store system policy',
      whatsNew: 'Value labels',
      Demo: ValueLabelsChart,
      usage: CHART_KIND_USAGE.valueLabels,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series[].valueLabel', type: '{ format }', description: 'Figure above each bar' },
        { name: 'series[].maxBarSize', type: 'number | null', description: 'null fills the band' },
        { name: 'tooltip', type: 'false', description: 'No tooltip' },
      ],
    },
    {
      id: 'v4',
      label: 'Version 4',
      source: 'Store planner · Pilot ABC mix',
      whatsNew: 'Paired + hatched',
      Demo: PairedHatchedChart,
      usage: CHART_KIND_USAGE.pairedHatched,
      install: CHARTS_INSTALL,
      props: [
        { name: 'series[].fill', type: '{ pattern, color }', description: 'Hatched fill, also in the legend' },
        { name: 'barGap', type: 'number', description: 'Space between paired bars' },
        { name: 'categoryAxis.renderTick', type: '(tick) => element', description: 'Two-line label' },
        { name: 'tooltip.renderContent', type: '({ row }) => node', description: 'Own tooltip in ChartTooltipCard' },
      ],
    },
    {
      id: 'v5',
      label: 'Version 5',
      source: 'Store planner · Pilot planner effort',
      whatsNew: 'Goal line',
      Demo: GoalLineChart,
      usage: CHART_KIND_USAGE.goalLine,
      install: CHARTS_INSTALL,
      props: [
        { name: 'referenceLines', type: '{ value, label }[]', description: 'Dashed goal with its label' },
        { name: 'valueAxis', type: '{ domain, ticks, tickFormatter }', description: 'Range and tick text' },
      ],
    },
    {
      id: 'v6',
      label: 'Version 6',
      source: 'LPS pricing · Pricing owner · Overview',
      whatsNew: 'Below zero',
      Demo: BelowZeroChart,
      usage: CHART_KIND_USAGE.belowZero,
      install: CHARTS_INSTALL,
      props: [
        { name: 'valueAxis.domain', type: '[min, max]', description: 'Below 0 so bars hang down' },
        { name: 'series[].valueLabel', type: '{ format }', description: 'Value at each bar' },
        { name: 'referenceLines', type: '{ value: 0 }[]', description: 'Dashed zero line' },
      ],
    },
    {
      id: 'v7',
      label: 'Version 7',
      source: 'W&B services · Ryan (Finance) · Floor Plan › Cash flow',
      whatsNew: 'Waterfall',
      Demo: WaterfallChart,
      usage: CHART_KIND_USAGE.waterfall,
      install: CHARTS_INSTALL,
      props: [
        { name: 'data[].range', type: '[from, to]', description: 'Each bar floats between two values' },
        { name: 'series[].valueLabel.dataKey', type: 'string', description: 'Field to print, e.g. the step' },
        { name: 'series[].pointFill', type: '(row) => fill', description: 'Colour per bar' },
      ],
    },
    {
      id: 'v8',
      label: 'Version 8',
      source: 'Stacked Bar Chart page (SVG)',
      whatsNew: 'Stacked',
      Demo: StackedChart,
      usage: CHART_KIND_USAGE.stacked,
      install: 'npm install @navanta-ai/design-system',
      props: [
        { name: 'data', type: '{ label, segments: { label, value, color }[] }[]', description: 'One bar per row, split into parts' },
        { name: 'showLegend', type: 'boolean', description: 'Key below. Default true' },
        { name: 'showTotals', type: 'boolean', description: 'Total above each bar' },
        { name: 'accessibilityMode', type: "'default' | 'colorblind-safe'", description: 'Patterns and outlines' },
      ],
    },
  ],
  'ai-recommendation-band': [
    {
      id: 'v2',
      label: 'Version 2',
      source: 'LPS pricing · Pricing owner · Customers (Christy Summary)',
      whatsNew: 'Today vs Proposed',
      Demo: AiRecommendationBandV2Demo,
      usage: `import { AiRecommendationBandV2 } from '@navanta-ai/design-system'

<AiRecommendationBandV2
  title="Christy Summary"
  summary="$59K a year now plus $250K expected is $309K, past the Tier 2 floor plus 10% ($110K)."
  today={[{ value: 'Tier 1', label: 'standalone account' }, { value: '$59K', label: 'spend, last 12 months' }]}
  proposed={[{ value: 'Tier 2', label: "Christy's tier" }, { value: '26.8%', label: 'margin, −2.9 pts vs today' }]}
  action="Move Pinecrest Court Apartments to Tier 2 through Jan 6, 2028"
  options={['Tier 2', 'Tier 1', 'Tier 3']}
  onApprove={(tier) => approve(tier)}
  onDecline={() => decline()}
/>`,
      props: [
        { name: 'title', type: 'string', description: 'Agent name in the header' },
        { name: 'summary', type: 'string', description: 'One-line reason' },
        { name: 'today', type: '{ value, label }[]', description: 'Figures as they stand' },
        { name: 'proposed', type: '{ value, label }[]', description: 'Figures the agent proposes' },
        { name: 'action', type: 'string', description: 'Recommended action in words' },
        { name: 'options', type: 'string[]', description: 'Pick next to the buttons; first is the proposal' },
        { name: 'approveLabel', type: '(option) => string', description: 'Approve button text. Default "Approve at {option}"' },
        { name: 'onApprove', type: '(option) => void', description: 'Approve clicked' },
        { name: 'onDecline', type: '() => void', description: 'Decline clicked' },
      ],
    },
    {
      id: 'v3',
      label: 'Version 3',
      source: 'Supply chain demo · Buyer · supplier lead-time change (Mercer Summary)',
      whatsNew: 'Status steps',
      Demo: AiRecommendationBandV3Demo,
      usage: `import { AiRecommendationBandV3 } from '@navanta-ai/design-system'

<AiRecommendationBandV3
  title="Mercer Summary"
  summary="Mercer has told the affected customers that Luen Hing Housewares has moved the lead time out 10 days."
  steps={[{ label: 'Raised', date: '22 Jul', done: true }, { label: 'Acknowledged', date: '24 Jul', current: '19,200' }, { label: 'Shipped' }, { label: 'Received at DC' }]}
  figures={[{ label: 'Lead time', value: '32 days', next: '42 days' }, { label: 'Exposure', value: '$412K' }]}
  action="Accept 42 days for the next three months"
  confidence={82}
  overrideLabel="Override lead time"
  confirmLabel="Confirm · 42 days"
  onConfirm={() => confirm()}
/>`,
      props: [
        { name: 'title', type: 'string', description: 'Agent name in the header' },
        { name: 'summary', type: 'string', description: 'What happened, in a sentence or two' },
        { name: 'steps', type: '{ label, date?, done?, current? }[]', description: 'Status line; current shows its value in the dot' },
        { name: 'figures', type: '{ icon?, label, value, next? }[]', description: 'Figures; next shows "value → next"' },
        { name: 'action', type: 'string', description: 'Recommended action in words' },
        { name: 'confidence', type: 'number', description: 'Shown after "Recommended action"' },
        { name: 'overrideLabel', type: 'string', description: 'Default "Override"' },
        { name: 'confirmLabel', type: 'string', description: 'Default "Confirm"' },
        { name: 'onOverride', type: '() => void', description: 'Override clicked' },
        { name: 'onConfirm', type: '() => void', description: 'Confirm clicked' },
      ],
    },
    {
      id: 'v4',
      label: 'Version 4',
      source: 'Supply chain demo · Logistics · delivery window (Tova Summary)',
      whatsNew: 'Icon figures',
      Demo: AiRecommendationBandV4Demo,
      usage: `import { AiRecommendationBandV3 } from '@navanta-ai/design-system'

<AiRecommendationBandV3
  title="Tova Summary"
  summary="Out for delivery at 8–11am · confirm window. Tova has done the checks — the move below is ready to send."
  figures={[{ icon: <Truck />, label: 'ETA', value: '6 Sep 08:00' }, { label: 'Exposure', value: '$88K' }]}
  action="Confirm the delivery window on LD-70398 · SO-4463"
  confidence={86}
  overrideLabel={null}
  confirmLabel="Confirm window"
  onConfirm={() => confirm()}
/>`,
      props: [
        { name: 'figures', type: '{ icon?, label, value }[]', description: 'Figures with a small icon before the label' },
        { name: 'steps', type: 'omit', description: 'Leave out to hide the status line' },
        { name: 'overrideLabel', type: 'null', description: 'null hides the override button' },
        { name: 'confirmLabel', type: 'string', description: 'Text on the one action button' },
        { name: 'onConfirm', type: '() => void', description: 'Confirm clicked' },
      ],
    },
    {
      id: 'v5',
      label: 'Version 5',
      source: 'Supply chain demo · Planner · forecast (Iris Summary)',
      whatsNew: 'Editable tiles, no footer',
      Demo: AiRecommendationBandV5Demo,
      usage: `import { AiRecommendationBandV5 } from '@navanta-ai/design-system'

<AiRecommendationBandV5
  title="Iris Summary"
  summary="Sold 42 against a forecast of 18 (+133%); at ×1.00, the next 16 weeks come to 68, 0 on the initial."
  tiles={[
    { label: 'Sales · last 4 weeks', value: '42 units', caption: 'Forecast 18 · +133%' },
    { label: 'Trend', stepper: { value: 1, step: 0.05, format: (n) => \`×\${n.toFixed(2)}\`, onChange: setTrend }, caption: 'Sales vs forecast' },
    { label: 'Final forecast · next 16 weeks', stepper: { value: 68, step: 1, onChange: setFinal }, caption: '0 on the initial' },
  ]}
/>`,
      props: [
        { name: 'title', type: 'string', description: 'Agent name in the header' },
        { name: 'summary', type: 'string', description: 'One-line reading of the figures' },
        { name: 'tiles', type: '{ icon?, label, value?, stepper?, caption? }[]', description: 'Figure tiles; stepper makes a tile editable' },
        { name: 'tiles[].stepper', type: '{ value, step, format?, onChange? }', description: '− value + control' },
      ],
    },
    {
      id: 'v6',
      label: 'Version 6',
      source: 'Supply chain demo · Buyer · requisition window (Iris Summary, order minimum)',
      whatsNew: 'Issue + flag',
      Demo: AiRecommendationBandV6Demo,
      usage: `import { AiRecommendationBandV6 } from '@navanta-ai/design-system'

<AiRecommendationBandV6
  title="Iris Summary"
  issue={{ title: 'Order minimum', flag: '$7,580 short', text: 'Daikin Comfort ships free from $15,000; this order is $7,420.' }}
  tiles={[{ label: 'Order', value: '21 units', caption: '$15,582' }, { label: 'Lead time', value: '30 days', caption: 'longest line' }]}
  action="Pull forward 11 units of LPS-301230 · order $15,582"
  choices={['Pull forward need', 'Raise the order', 'Pay the freight']}
  confirmLabel="Pull forward 11"
  onConfirm={(choice) => act(choice)}
/>`,
      props: [
        { name: 'title', type: 'string', description: 'Agent name in the header' },
        { name: 'issue', type: '{ icon?, title, text, flag? }', description: 'The problem found; flag is the pill on the right' },
        { name: 'tiles', type: '{ icon?, label, value, caption? }[]', description: 'Figure tiles' },
        { name: 'action', type: 'string', description: 'Recommended action in words' },
        { name: 'choices', type: 'string[]', description: 'AI-picked options next to the button; first is the pick' },
        { name: 'confirmLabel', type: 'string', description: 'Default "Confirm"' },
        { name: 'onConfirm', type: '(choice) => void', description: 'Confirm clicked' },
      ],
    },
    {
      id: 'v7',
      label: 'Version 7',
      source: 'LPS pricing · Pricing owner · product-group window (Christy Summary)',
      whatsNew: 'Action strip apart',
      Demo: AiRecommendationBandV7Demo,
      usage: `import { AiRecommendationBandV7, RecommendedActionBar } from '@navanta-ai/design-system'

<AiRecommendationBandV7
  title="Christy Summary"
  context="Opened from GE Refrigerators; decisions here cover the whole Appliances family."
  summary="533 customers here have Appliances prices to decide."
  tiles={[{ label: 'Today', value: '23.0%', caption: 'median margin' }, { label: 'Opportunity', value: '$719K', caption: 'a year at the benchmark' }]}
/>

<RecommendedActionBar
  action="Re-price 1,231 prices to the floor for 356 customers"
  others={[{ label: 'Grant exception' }, { label: 'Leave until renewal' }]}
  confirmLabel="Re-price 356"
  onConfirm={() => reprice()}
/>`,
      props: [
        { name: 'title', type: 'string', description: 'Agent name in the header' },
        { name: 'context', type: 'string', description: 'Small grey line: where it was opened from, scope' },
        { name: 'summary', type: 'string', description: 'What needs deciding' },
        { name: 'tiles', type: '{ label, value, caption? }[]', description: 'Figure tiles' },
        { name: 'RecommendedActionBar.action', type: 'string', description: 'Action in words' },
        { name: 'RecommendedActionBar.info', type: 'string', description: 'Info icon text next to the label' },
        { name: 'RecommendedActionBar.others', type: '{ label, icon?, onClick? }[]', description: 'Outline buttons' },
        { name: 'RecommendedActionBar.confirmLabel', type: 'string', description: 'Main button text' },
      ],
    },
    {
      id: 'v8',
      label: 'Version 8',
      source: 'Baladna AP · AP Analyst · invoice case page (Sterling suggests)',
      whatsNew: 'White problem card',
      Demo: AiRecommendationBandV8Demo,
      usage: `import { AiRecommendationBandV8 } from '@navanta-ai/design-system'

<AiRecommendationBandV8
  problem="Price above the PO on line 2"
  figures={[{ label: 'Billed', value: '4.35', unit: 'QAR', suffix: '/ unit' }, { label: 'Impact', value: '1,860', unit: 'QAR', suffix: 'extra' }]}
  agent="Sterling"
  suggestion="Ask the buyer to confirm the price."
  reason="The vendor sent a price notice (3.5% surcharge) with the invoice, but the PO has not been amended."
  quiet={{ label: 'Park anyway', onClick: park }}
  secondary={{ label: 'Ask for a credit note', onClick: askCredit }}
  primary={{ label: 'Email the buyer', onClick: emailBuyer }}
/>`,
      props: [
        { name: 'problem', type: 'string', description: 'The issue, next to the alert icon' },
        { name: 'figures', type: '{ label, value, unit?, suffix? }[]', description: 'Grey tiles; unit shows as a small tag' },
        { name: 'agent', type: 'string', description: 'Agent name in "<agent> suggests"' },
        { name: 'suggestion', type: 'string', description: 'Bold part of the callout' },
        { name: 'reason', type: 'string', description: 'Why, after the bold part' },
        { name: 'quiet / secondary / primary', type: '{ label, icon?, onClick? }', description: 'Text action, outline button, dark main button' },
      ],
    },
  ],
}
