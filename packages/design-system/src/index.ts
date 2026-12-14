// Utilities
export { cn } from './utils/cn'
export { cva, type VariantProps } from 'class-variance-authority'

// Types (re-export for consumers)
export type { ClassValue } from 'clsx'

// Components
export { Button, buttonVariants, type ButtonProps } from './components/Button'
export { Pill, pillVariants, type PillProps } from './components/Pill'
export { Chip, type ChipProps } from './components/Chip'
export { Input, type InputProps } from './components/Input'
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
  type CardProps,
  type CardHeaderProps,
  type CardTitleProps,
  type CardDescriptionProps,
  type CardContentProps,
  type CardFooterProps,
  type CardPadding,
  type CardShadow,
  type CardBorderTone,
  type CardTextSize,
} from './components/Card'
export { Textarea, type TextareaProps } from './components/Textarea'
export { Checkbox, type CheckboxProps } from './components/Checkbox'
export { Radio, type RadioProps } from './components/Radio'
export { Switch, type SwitchProps } from './components/Switch'
export { SegmentedControl, type SegmentedControlProps, type SegmentedControlOption } from './components/SegmentedControl'
export { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem, SelectSeparator, type SelectProps, type SelectTriggerProps, type SelectContentProps, type SelectGroupProps, type SelectLabelProps, type SelectItemProps, type SelectSeparatorProps, type SelectValueProps } from './components/Select'
export { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogIcon, DialogBody, DialogFooter, type DialogProps, type DialogHeaderVariant, type DialogFooterVariant, type DialogFooterAlign, type DialogBackdrop, type DialogCloseButtonPlacement } from './components/Dialog'
export { Toast, KToastContainer, Toaster, type ToastProps, type ToastContainerProps, type ToastType } from './components/Toast'
export { Accordion, type AccordionProps, type AccordionItem } from './components/Accordion'
export { Tabs, TabPanel, type TabsProps, type TabPanelProps, type TabItem } from './components/Tabs'
// @deprecated — compound Table is retired in favor of DataTable (below); kept for TableShell + existing consumers, removed in v0.5.0.
export { Table, type TableProps, type TableHeaderProps, type TableBodyProps, type TableRowProps, type TableHeadCellProps, type TableCellProps, type TableCellVariant, type TableVariant } from './components/Table'
export { TwoLineCell, type TwoLineCellProps, type TwoLineCellTitleWeight, type TwoLineCellAlign, type TwoLineCellLineHeight } from './components/TwoLineCell'
export { TABLE_STATUSES, statusToneColor, formatTableDate, formatRelativeTime, type TableStatusKey, type TableStatusTone, type TableStatusDef } from './components/table-cell-utils'
export { useTableSort, type SortDirection, type TableSortState, type UseTableSortResult } from './components/use-table-sort'
export { Breadcrumbs, type BreadcrumbsProps, type BreadcrumbItem } from './components/Breadcrumbs'
export { Tooltip, type TooltipProps } from './components/Tooltip'
export { Avatar, type AvatarProps, type AvatarGroupProps } from './components/Avatar'
export { Skeleton, SkeletonGroup, type SkeletonProps, type SkeletonGroupProps } from './components/Skeleton'
export { Progress, CircularProgress, type ProgressProps, type CircularProgressProps } from './components/Progress'
export { Pagination, type PaginationProps } from './components/Pagination'
// Declarative DataTable (columns[] + data[], appearance props, grouping).
// Coexists with the compound `Table`; types are prefixed to avoid clashes
// (e.g. the existing `SortDirection` from use-table-sort).
export {
  DataTable,
  ColumnFilterMenu,
  CELL_LAYOUTS as DATA_TABLE_CELL_LAYOUTS,
  DEFAULT_CELL_LAYOUT as DATA_TABLE_DEFAULT_CELL_LAYOUT,
  DATA_TABLE_DEFAULTS,
} from './components/data-table'
export type {
  DataTableProps,
  ColumnFilterMenuProps,
  ColumnSortKind,
  Column as DataTableColumn,
  SlotColumn as DataTableSlotColumn,
  SelectionConfig as DataTableSelection,
  SortState as DataTableSortState,
  CellContext as DataTableCellContext,
  GroupConfig as DataTableGroup,
  DataTableAppearance,
  CellLayout as DataTableCellLayout,
} from './components/data-table'
export { KpiGrid, KpiTrendBadge, KpiStatCard, KpiProgressCard, KpiComparisonCard, KpiBreakdownCard, type KpiGridProps, type KpiGridGap, type KpiCardDensity, type KpiFigureOptions, type KpiTrendBadgeProps, type KpiStatCardProps, type KpiProgressCardProps, type KpiComparisonCardProps, type KpiBreakdownCardProps, type KpiTrendDirection, type KpiCardLayout, type KpiInfoPlacement } from './components/KPI'
export {
  BarChart,
  LineChart,
  StackedBarChart,
  type BarChartProps,
  type LineChartProps,
  type StackedBarChartProps,
  type ChartDatum,
  type StackedChartDatum,
  type StackedChartSegment,
} from './components/Charts'
export { Slider, type SliderProps } from './components/Slider'
export { DatePicker, type DatePickerProps } from './components/DatePicker'
export { DateRangePicker, type DateRangePickerProps } from './components/DateRangePicker'
export { Dropzone, dropzoneUid, type DropzoneProps, type DropzoneFile, type DropzoneVariant } from './components/Dropzone'

// UI Components (Navanta/Christy)
export * from './components/ui'
export * from './components/ui/panel'

// Contexts
export { ToastProvider, useToast } from './context/ToastContext'
export type { ToastItem, AddToastOptions, ToastPosition } from './context/ToastContext'

// DataTable column groups
export { DATA_TABLE_SELECTION_SLOT_ID } from './components/data-table'
export type {
  ColumnGroup as DataTableColumnGroup,
  ColumnGroupTone as DataTableColumnGroupTone,
} from './components/data-table'

// Steppers, progress dots and the master/detail list
export { StepDots, type StepDotsProps, type StepDotsCurrentTone } from './components/StepDots'
export {
  StatusStepper,
  type StatusStepperProps,
  type StatusStepperStep,
  type StatusStepperStepStatus,
  type StatusStepperIcon,
} from './components/StatusStepper'
export { NumberStepper, type NumberStepperProps } from './components/NumberStepper'
export {
  SelectableList,
  SelectableListItem,
  type SelectableListProps,
  type SelectableListItemProps,
  type SelectableListAppearance,
} from './components/SelectableList'

// Store planner kit: new components
export { ToneIcon, ToneIconTile, type ToneIconProps, type ToneIconTileProps, type ToneIconTone } from './components/ToneIcon'
export { TextLinkButton, type TextLinkButtonProps, type TextLinkButtonFocusIndicator } from './components/TextLinkButton'
export { FormField, type FormFieldProps, type FormFieldOrientation } from './components/FormField'
export { BulkActionBar, type BulkActionBarProps } from './components/BulkActionBar'
export { PickSelect, type PickSelectProps, type PickSelectOption } from './components/PickSelect'
export {
  AppliedFilterBar,
  type AppliedFilterBarProps,
  type AppliedFilterBarAppearance,
  type AppliedFilterChip,
  type AppliedFilterChipOpenButtonProps,
} from './components/AppliedFilterBar'
export { SwapButton, type SwapButtonProps, type SwapButtonPlacement } from './components/SwapButton'
export {
  TwoPaneLayout,
  TwoPaneListBody,
  TwoPaneCard,
  type TwoPaneLayoutProps,
  type TwoPaneListBodyProps,
  type TwoPaneCardProps,
} from './components/TwoPaneLayout'
export { SpecList, SpecCard, type SpecListProps, type SpecListRow, type SpecCardProps } from './components/SpecCard'
export { KpiFigureTile, type KpiFigureTileProps, type KpiFigureTileTone } from './components/KpiFigureTile'
export {
  SettingsCard,
  SettingsRow,
  ValueChip,
  type SettingsCardProps,
  type SettingsRowProps,
  type ValueChipProps,
} from './components/SettingsCard'
export {
  MenuItem,
  MenuItemRadio,
  MenuSeparator,
  type MenuItemProps,
  type MenuItemRadioProps,
  type MenuItemAppearance,
  type MenuSeparatorProps,
} from './components/MenuItem'

// Store planner kit: DataTable layout features and Dialog parameters
export { DATA_TABLE_PINNED_ACTIONS_SLOT_ID } from './components/data-table'
export type {
  ColumnHeaderTooltip as DataTableColumnHeaderTooltip,
  GroupBandAppearance as DataTableGroupBandAppearance,
  DataTablePinnedActions,
  DataTableRowHoverTransition,
} from './components/data-table'
export type { DialogShadow, DialogAnimation, DialogViewportMargin } from './components/Dialog'
export type { RecordPager } from './components/RecordPager'

// Store planner kit: extensions to existing components
export type { SelectTriggerAppearance } from './components/Select'
export type { CardRadius } from './components/Card'
export type { KpiGridBreakpointColumns } from './components/KPI'
export type { AvatarAppearance, AvatarTone } from './components/Avatar'

// Store planner kit: pickers, editors, windows and bands
export { PickPopover, type PickPopoverProps, type PickPopoverOption } from './components/PickPopover'
export { EditableFigure, type EditableFigureProps, type EditableFigureSpec } from './components/EditableFigure'
export {
  FilterBuilderWindow,
  FILTER_COMPARISON,
  PLACEHOLDER_FILTER_CONDITION_ID,
  type FilterBuilderWindowProps,
  type FilterComparison,
  type FilterCondition,
  type FilterField,
  type FilterFieldOption,
  type FilterFigure,
  type FilterPaneOption,
  type FilterPanePicker,
  type FilterBuilderPanes,
  type FilterSavedEntry,
  type FilterBuilderSaved,
} from './components/FilterBuilderWindow'
export {
  AiRecommendationBand,
  type AiRecommendationBandProps,
  type AiRecommendationBandOverride,
  type AiRecommendationBandTone,
} from './components/AiRecommendationBand'
export { ReasonPicker, getPickedReason, type ReasonPickerProps } from './components/ReasonPicker'

// AI chat experience: the agent's rail, chat panel (docked / floating), ask bar, explain callout and mascot.
export * from './components/ui/agent'

// Record kit: copy button, page range, avatar tone, money, product cell
export { CopyButton, type CopyButtonProps, type CopyButtonSize } from './components/CopyButton'
export { formatPageRange, getPageRange, type PageRange } from './components/Pagination'
export { avatarToneFromName, avatarTones, AVATAR_TONE_NAMES, type AvatarToneName } from './components/Avatar'
export { Money, type MoneyProps, type MoneySize, type MoneyWeight } from './components/Money'
export { ProductCell, type ProductCellProps } from './components/ProductCell'
