import React from 'react'
import { AiRecommendationBandV2Demo } from '@/app/components/versions/ai-recommendation-band-v2'
import { AiRecommendationBandV8Demo } from '@/app/components/versions/ai-recommendation-band-v8'
import { AiRecommendationBandV7Demo } from '@/app/components/versions/ai-recommendation-band-v7'
import { AiRecommendationBandV6Demo } from '@/app/components/versions/ai-recommendation-band-v6'
import { AiRecommendationBandV5Demo } from '@/app/components/versions/ai-recommendation-band-v5'
import { AiRecommendationBandV3Demo, AiRecommendationBandV4Demo } from '@/app/components/versions/ai-recommendation-band-v3'
import { ForecastWindowLine, TargetLine, VsLastPeriodLine, ScenarioLine, LINE_CHART_USAGE } from '@/app/components/versions/line-chart-kinds'
import { PairedBars, NegativeBars, PastVsRecentBars, WaterfallBars, BAR_CHART_USAGE } from '@/app/components/versions/bar-chart-kinds'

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
  props: VersionProp[]
}

/** Extra versions per component slug. Version 1 is the component's Overview. */
export const COMPONENT_VERSIONS: Record<string, ComponentVersion[]> = {
  'line-chart': [
    {
      id: 'v2',
      label: 'Version 2',
      source: 'Supply chain demo · Planner · Parts planning › Inventory trajectory (also W&B services)',
      whatsNew: 'Forecast window',
      Demo: ForecastWindowLine,
      usage: LINE_CHART_USAGE.forecastWindow,
      props: [
        { name: 'series', type: '{ dataKey, name, kind?, color?, dashed?, dot?, area? }[]', description: 'Lines and bars read from each row; kind "bar" sits under the lines' },
        { name: 'referenceLines', type: '{ value, label?, color?, showValueInAxisGutter?, labelInLegend? }[]', description: 'Dashed levels: order-up-to, ROP, safety stock' },
        { name: 'forecast', type: '{ from, label?, color? }', description: 'Shades from this label on and marks it' },
        { name: 'yTicks', type: 'number[]', description: 'Exact grid values' },
        { name: 'showLegend', type: 'boolean', description: 'Legend under the chart' },
      ],
    },
    {
      id: 'v3',
      label: 'Version 3',
      source: 'Supply chain demo · Executive · Performance (Accuracy by month)',
      whatsNew: 'Target + baseline',
      Demo: TargetLine,
      usage: LINE_CHART_USAGE.targetBaseline,
      props: [
        { name: 'referenceLines', type: '{ value, label?, color? }[]', description: 'Label shows at the right end' },
        { name: 'yTicks', type: 'number[]', description: 'Exact grid values; sets the range' },
        { name: 'formatValue', type: '(value) => string', description: 'Axis and value text' },
        { name: 'showArea', type: 'boolean', description: 'false for a bare line' },
      ],
    },
    {
      id: 'v4',
      label: 'Version 4',
      source: 'LPS pricing · Pricing owner · Overview',
      whatsNew: 'Vs last period',
      Demo: VsLastPeriodLine,
      usage: LINE_CHART_USAGE.vsLastPeriod,
      props: [
        { name: 'series', type: '{ dataKey, name, color?, dashed?, dot? }[]', description: 'One line per period' },
        { name: 'series[].dot', type: "'hollow' | 'filled' | 'none'", description: 'Point style' },
        { name: 'data[].sublabel', type: 'string', description: 'Second line under the label' },
        { name: 'yTicks', type: 'number[]', description: 'Exact grid values; sets the range' },
      ],
    },
    {
      id: 'v5',
      label: 'Version 5',
      source: 'Allison procurement · Pricing › Scenario Analysis',
      whatsNew: 'Actual → scenario',
      Demo: ScenarioLine,
      usage: LINE_CHART_USAGE.actualToScenario,
      props: [
        { name: 'series[].area', type: 'boolean', description: 'Fill under the line' },
        { name: 'data[key]', type: 'number | undefined', description: 'Leave out to end or start a line' },
        { name: 'forecast', type: '{ from, label: null, color? }', description: 'Shaded future, no "Now" pill' },
        { name: 'markers', type: '{ at, label?, color? }[]', description: 'Vertical event line, e.g. "Buy by"' },
      ],
    },
  ],
  'bar-chart': [
    {
      id: 'v2',
      label: 'Version 2',
      source: 'Executive dashboards · Supply chain demo, TotalEnergies, Shaw, W&B (A/B/C)',
      whatsNew: 'Paired + striped',
      Demo: PairedBars,
      usage: BAR_CHART_USAGE.paired,
      props: [
        { name: 'series', type: '{ dataKey, name, color?, pattern? }[]', description: 'Bars side by side per label' },
        { name: "series[].pattern", type: "'diagonal-hatch'", description: 'Striped bar' },
        { name: 'data[].sublabel', type: 'string', description: 'Second line under the label' },
        { name: 'maxBarSize', type: 'number', description: 'Widest a bar may get' },
        { name: 'showValueLabels', type: 'boolean', description: 'Value above each bar' },
        { name: 'showLegend', type: 'boolean', description: 'Legend under the chart' },
      ],
    },
    {
      id: 'v3',
      label: 'Version 3',
      source: 'LPS pricing · Pricing owner · Overview',
      whatsNew: 'Below zero',
      Demo: NegativeBars,
      usage: BAR_CHART_USAGE.belowZero,
      props: [
        { name: 'yTicks', type: 'number[]', description: 'Exact grid values; below 0 lets bars hang down' },
        { name: 'minValue', type: 'number', description: 'Or set the bottom directly' },
        { name: 'showValueLabels', type: 'boolean', description: 'Value under each bar end' },
      ],
    },
    {
      id: 'v4',
      label: 'Version 4',
      source: 'LPS pricing · Seller · Customers › open a customer',
      whatsNew: 'Past vs recent',
      Demo: PastVsRecentBars,
      usage: BAR_CHART_USAGE.pastVsRecent,
      props: [
        { name: 'data[].color', type: 'string', description: 'Fill for one bar; beats color' },
        { name: 'color', type: 'string', description: 'Fill for the rest' },
        { name: 'legend', type: '{ name, color, pattern? }[]', description: 'Legend entries with showLegend' },
      ],
    },
    {
      id: 'v5',
      label: 'Version 5',
      source: 'W&B services · Ryan (Finance) · Floor Plan › Cash flow',
      whatsNew: 'Waterfall',
      Demo: WaterfallBars,
      usage: BAR_CHART_USAGE.waterfall,
      props: [
        { name: 'waterfall', type: 'boolean', description: 'Each bar starts where the last ended' },
        { name: 'data[].total', type: 'boolean', description: 'Bar runs from zero to the running total' },
        { name: 'data[].color', type: 'string', description: 'Bar fill. Default: green up, red down, dark total' },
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
