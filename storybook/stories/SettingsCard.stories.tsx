import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, SettingsCard, SettingsRow, Switch, ValueChip } from '@navanta-ai/design-system'
import { ChartBar, PencilSimple, Truck } from '@phosphor-icons/react'

const segmentationRows = (
  <>
    <SettingsRow name="ABC basis" description="Rank score that sorts SKUs into A, B and C">
      <ValueChip>Sales $ 70% · units the rest</ValueChip>
    </SettingsRow>
    <SettingsRow name="A / B / C cut" description="Share of sales $ in each class">
      <ValueChip>A 80% · B 15% · C the rest</ValueChip>
    </SettingsRow>
    <SettingsRow name="Reclassification" description="When SKUs move between segments">
      <ValueChip>Quarterly</ValueChip>
    </SettingsRow>
    <SettingsRow name="Seasonal uplift" description="Lift the forecast in the weeks a season names">
      <Switch aria-label="Seasonal uplift" defaultChecked />
    </SettingsRow>
  </>
)

const meta = {
  title: 'Components/SettingsCard',
  component: SettingsCard,
  args: {
    icon: <ChartBar size={16} weight="duotone" />,
    title: 'Segmentation',
    subtitle: 'How SKUs are classified and which policy each ABC × XYZ segment gets',
    children: segmentationRows,
  },
  argTypes: { icon: { control: false }, action: { control: false }, children: { control: false } },
  decorators: [(Story) => <div className="max-w-[760px]"><Story /></div>],
} satisfies Meta<typeof SettingsCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActionAndFooter: Story = {
  args: {
    action: (
      <Button variant="ghost" size="sm" iconLeft={<PencilSimple size={12} />} onClick={fn()}>
        Edit
      </Button>
    ),
    footer: 'Set by the store planner, approved by an executive',
  },
}

export const Toggles: Story = {
  args: {
    icon: <Truck size={16} weight="duotone" />,
    title: 'Replenishment',
    subtitle: 'How store orders are raised from the forecast',
    children: (
      <>
        <SettingsRow name="Auto-release orders" description="Send store orders to the DC without planner review">
          <Switch aria-label="Auto-release orders" />
        </SettingsRow>
        <SettingsRow name="Round to case pack" description="Order whole cases from the vendor">
          <Switch aria-label="Round to case pack" defaultChecked />
        </SettingsRow>
        <SettingsRow name="Review cycle" description="How often each store is reordered">
          <ValueChip>Weekly · Monday</ValueChip>
        </SettingsRow>
      </>
    ),
  },
}
