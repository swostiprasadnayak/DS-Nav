"use client"
import * as React from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowsClockwise,
  ArrowsLeftRight,
  BookmarkSimple,
  CaretDown,
  ChartBar,
  Check,
  DotsSixVertical,
  Funnel,
  Plus,
  Trash,
  X,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { Button } from './Button'
import { Input } from './Input'
import { Pill } from './Pill'
import { Select } from './Select'
import { AiStar } from './ui/AiStar'
import { Popover } from './ui/Popover'

/** How a condition compares: a field's picks as Is / Is not, a figure as More than / Less than. */
export const FILTER_COMPARISON = {
  Is: 'is',
  IsNot: 'is-not',
  MoreThan: 'more-than',
  LessThan: 'less-than',
} as const
export type FilterComparison = (typeof FILTER_COMPARISON)[keyof typeof FILTER_COMPARISON]

/**
 * A condition whose id is this is a placeholder row the caller shows before any
 * is set: it cannot be removed, and its first change keeps it as condition 1.
 */
export const PLACEHOLDER_FILTER_CONDITION_ID = 0

/** One row of the builder: a field, how it compares, a value. A row with no value yet filters nothing. */
export interface FilterCondition {
  id: number
  /** A field's or a figure's key; empty until one is chosen. */
  field: string
  comparison: FilterComparison
  /** A figure's number, as typed. */
  value: string
  /** A field's picks: any of them (Is), or none of them (Is not). */
  values: readonly string[]
}

export interface FilterFieldOption {
  value: string
  label: string
  /** Said after the label in the list: "Men's · 120 SKUs". */
  note?: string
  /** A second line under the label instead (a store's number and city); drawn 14/500 over 12px. */
  caption?: string
}

/** A field a row can filter by, with the values it can take. */
export interface FilterField {
  key: string
  label: string
  /** Drawn duotone in the field list and the quick-start chips. */
  icon: PhosphorIcon
  /** Its heading in the field list: "Product", "Location". */
  group: string
  options: readonly FilterFieldOption[]
  /** How a picked value reads on the value trigger. Default: its option's label. */
  formatValue?: (value: string) => string
  /** A value's icon in the list (at 16px). */
  renderValueIcon?: (value: string, size: number) => React.ReactNode
  /** A value's face in the list in place of its icon (a store's avatar). */
  renderOptionLeading?: (value: string) => React.ReactNode
}

/** A figure a row compares, More than or Less than a number. */
export interface FilterFigure {
  key: string
  label: string
}

export interface FilterPaneOption {
  value: string
  label: string
  icon?: React.ReactNode
}

/** A picker for what one pane shows, above the conditions. */
export interface FilterPanePicker {
  /** Its name over the field ("List", "Table") — also its accessible name. */
  label: string
  /** Said at the right of the name: "370 in it", "for the one picked". */
  note: string
  value: string
  options: readonly FilterPaneOption[]
  onChange: (value: string) => void
}

/** What the two panes show, side by side with the switch between them. */
export interface FilterBuilderPanes {
  list: FilterPanePicker
  table: FilterPanePicker
  /** The panes trade places; none where they can't. */
  onSwap?: () => void
  /** The switch's tooltip while it is off. */
  swapDisabledReason: string
}

export interface FilterSavedEntry {
  id: number
  name: string
  /** What it sets, in a line. */
  description: string
}

/** Filters kept to use again: the Saved menu in the heading and the save buttons in the footer. */
export interface FilterBuilderSaved {
  entries: readonly FilterSavedEntry[]
  /** The saved filter last used or saved here; named in the heading and checked in the menu. */
  loadedId: number | null
  /** What is set now differs from the loaded filter (the heading shows "Edited", the footer Update). */
  isLoadedEdited: boolean
  /** There is something to keep (a filled row, or a pane other than its first choice). */
  canSave: boolean
  /** The name offered when saving. */
  suggestName: () => string
  onSave: (name: string) => void
  onUpdate: () => void
  onUse: (id: number) => void
  onForget: (id: number) => void
}

export interface FilterBuilderWindowProps {
  /** Where it opens; a double-click on its heading sends it back here. */
  homePosition: { x: number; y: number }
  onClose: () => void
  /** Heading and accessible name. Default "Filters". */
  title?: string
  /** The fields a row can filter by; grouped by `group` in the field list. */
  fields: readonly FilterField[]
  /** The figures a row can compare. */
  figures: readonly FilterFigure[]
  /** The fields an empty window offers one click away. */
  quickFieldKeys: readonly string[]
  /** The rows (controlled). */
  conditions: readonly FilterCondition[]
  onConditionsChange: (conditions: FilterCondition[]) => void
  /** What the panes show; none on a page with nothing to switch. */
  panes?: FilterBuilderPanes
  /** Filters kept to use again; none, no Saved menu or save buttons. */
  saved?: FilterBuilderSaved
  /** A second way in: build the filter with an AI assistant ("Create your own with <agent>"). */
  createWithAi?: { label: string; onCreate: () => void }
  /**
   * A press on an element matching this selector does not close the window (the
   * buttons that open it, which toggle it themselves). Default
   * `'[data-filter-builder-trigger]'`.
   */
  triggerSelector?: string
  /** Its layer, raised over a window it opens from. Default 70. */
  zIndex?: number
}

const DEFAULT_TITLE = 'Filters'
const DEFAULT_TRIGGER_SELECTOR = '[data-filter-builder-trigger]'
/** The window's width before it is measured, and its margin from the window's edges (px). */
const WINDOW_FALLBACK_WIDTH = 560
const WINDOW_EDGE_MARGIN = 8
/** How much of the heading stays above the bottom edge (px). */
const WINDOW_HEADING_ROOM = 52
const COMPARISON_OPTIONS: Readonly<Record<'field' | 'figure', readonly { value: FilterComparison; label: string }[]>> = {
  field: [
    { value: FILTER_COMPARISON.Is, label: 'Is' },
    { value: FILTER_COMPARISON.IsNot, label: 'Is not' },
  ],
  figure: [
    { value: FILTER_COMPARISON.MoreThan, label: 'More than' },
    { value: FILTER_COMPARISON.LessThan, label: 'Less than' },
  ],
}

/** Whether a press started on one of the heading's own controls, or in a panel it opened, rather than on the heading itself. */
function isOnHeadingControl(target: HTMLElement, windowElement: HTMLElement | null): boolean {
  return Boolean(target.closest('button, a, input')) || target.closest('[role="dialog"]') !== windowElement
}

/**
 * A non-modal, draggable filter builder window (no backdrop, so the page beside
 * it answers as the rows change): a slim heading — drag handle, title, the
 * loaded saved filter, a Saved menu, Clear all, close — a body with what the
 * panes show (two pickers and a switch), then "Where" and the condition rows
 * (field · comparison · value · bin), joined by "And" on a line down their left
 * when there are several, or quick-start chips when there are none; and a
 * footer with Add filter, Update / Save, and an AI way in. The heading drags it
 * (pointer capture), a double-click sends it home, Escape or a press outside
 * closes it. The data stays the caller's.
 */
function FilterBuilderWindow({
  homePosition,
  onClose,
  title = DEFAULT_TITLE,
  fields,
  figures,
  quickFieldKeys,
  conditions,
  onConditionsChange,
  panes,
  saved,
  createWithAi,
  triggerSelector = DEFAULT_TRIGGER_SELECTOR,
  zIndex,
}: FilterBuilderWindowProps) {
  const fieldByKey = new Map(fields.map((field) => [field.key, field]))
  const figureByKey = new Map(figures.map((figure) => [figure.key, figure]))
  const isFigure = (key: string) => figureByKey.has(key)
  const labelOf = (key: string) => fieldByKey.get(key)?.label ?? figureByKey.get(key)?.label ?? key
  const groups = [...new Set(fields.map((field) => field.group))]
  const comparisonsFor = (key: string) => COMPARISON_OPTIONS[isFigure(key) ? 'figure' : 'field']
  const firstComparisonFor = (key: string) => comparisonsFor(key)[0].value
  const nextId = () => Math.max(0, ...conditions.map((condition) => condition.id)) + 1

  const changeCondition = (condition: FilterCondition, patch: Partial<FilterCondition>) =>
    onConditionsChange(
      condition.id === PLACEHOLDER_FILTER_CONDITION_ID
        ? [{ ...condition, id: 1, ...patch }]
        : conditions.map((current) => (current.id === condition.id ? { ...current, ...patch } : current)),
    )
  const startWith = (key: string) =>
    onConditionsChange([{ id: 1, field: key, comparison: firstComparisonFor(key), value: '', values: [] }])
  const addCondition = () =>
    onConditionsChange([...conditions, { id: nextId(), field: '', comparison: FILTER_COMPARISON.Is, value: '', values: [] }])
  const removeCondition = (id: number) => onConditionsChange(conditions.filter((condition) => condition.id !== id))

  /* Saving: the name asked for in place of the footer, offered from what is set. */
  const [pendingName, setPendingName] = React.useState<string | null>(null)
  const loaded = saved?.loadedId != null ? (saved.entries.find((entry) => entry.id === saved.loadedId) ?? null) : null
  const isLoadedEdited = loaded !== null && Boolean(saved?.isLoadedEdited)
  const save = (name: string) => {
    saved?.onSave(name)
    setPendingName(null)
  }

  /* Where it sits, and the drag that moves it. */
  const windowRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState(homePosition)
  const [dragStart, setDragStart] = React.useState<{ pointerX: number; pointerY: number; x: number; y: number } | null>(null)
  const heldInside = React.useCallback((x: number, y: number) => {
    const width = windowRef.current?.offsetWidth ?? WINDOW_FALLBACK_WIDTH
    return {
      x: Math.min(Math.max(WINDOW_EDGE_MARGIN, x), window.innerWidth - width - WINDOW_EDGE_MARGIN),
      y: Math.min(Math.max(WINDOW_EDGE_MARGIN, y), window.innerHeight - WINDOW_HEADING_ROOM),
    }
  }, [])
  /* `document.body` exists only after mount, so the window first renders then. */
  const [isMounted, setIsMounted] = React.useState(false)
  React.useEffect(() => setIsMounted(true), [])
  /* Opened near the screen's edge, it starts inside the screen: measured once rendered, before it paints. */
  React.useLayoutEffect(() => {
    if (!isMounted) return
    setPosition((current) => {
      const held = heldInside(current.x, current.y)
      return held.x === current.x && held.y === current.y ? current : held
    })
  }, [isMounted, heldInside])

  /* Escape closes it, unless a list inside it is open — that closes first. */
  React.useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      const focused = document.activeElement
      const isListOpen = focused?.getAttribute('role') === 'combobox' && focused.getAttribute('aria-expanded') === 'true'
      if (event.key !== 'Escape' || isListOpen) return
      onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])
  /* A press outside puts it away — not one in a list it opened (those sit on the page), nor on what opens it. */
  React.useEffect(() => {
    const closeOnOutsidePress = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element) || windowRef.current?.contains(target)) return
      if (target.closest(`[role="listbox"], ${triggerSelector}`)) return
      onClose()
    }
    document.addEventListener('mousedown', closeOnOutsidePress)
    return () => document.removeEventListener('mousedown', closeOnOutsidePress)
  }, [onClose, triggerSelector])

  if (!isMounted) return null

  const heading = (
    <div
      className="ds-filter-builder__heading"
      style={{ cursor: dragStart ? 'grabbing' : 'grab' }}
      title="Drag to move · double-click to send it back"
      onPointerDown={(event) => {
        if (isOnHeadingControl(event.target as HTMLElement, windowRef.current)) return
        setDragStart({ pointerX: event.clientX, pointerY: event.clientY, x: position.x, y: position.y })
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onPointerMove={(event) => {
        if (dragStart) {
          setPosition(heldInside(dragStart.x + event.clientX - dragStart.pointerX, dragStart.y + event.clientY - dragStart.pointerY))
        }
      }}
      onPointerUp={(event) => {
        setDragStart(null)
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
      }}
      onPointerCancel={() => setDragStart(null)}
      onDoubleClick={(event) => {
        if (!(event.target as HTMLElement).closest('button')) setPosition(heldInside(homePosition.x, homePosition.y))
      }}
    >
      <span className="ds-filter-builder__title-row">
        <DotsSixVertical size={14} weight="bold" className="ds-filter-builder__grip" aria-hidden="true" />
        <Funnel size={16} weight="duotone" className="ds-filter-builder__ink" aria-hidden="true" />
        <span className="ds-filter-builder__title">{title}</span>
        {loaded && (
          <span className="ds-filter-builder__loaded">
            <span aria-hidden="true">·</span>
            <span className="ds-filter-builder__loaded-name" title={loaded.name}>
              {loaded.name}
            </span>
            {isLoadedEdited && (
              <Pill variant="warning" size="sm">
                Edited
              </Pill>
            )}
          </span>
        )}
      </span>
      <span className="ds-filter-builder__heading-actions">
        {saved && <SavedFiltersMenu saved={saved} loadedId={loaded?.id ?? null} isLoadedEdited={isLoadedEdited} />}
        {conditions.length > 0 && (
          <Button variant="ghost" size="sm" iconLeft={<Trash size={14} />} onClick={() => onConditionsChange([])}>
            Clear all
          </Button>
        )}
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose} aria-label="Close" title="Close">
          <X size={14} weight="bold" />
        </Button>
      </span>
    </div>
  )

  const body = (
    <div className="ds-filter-builder__body">
      {panes && (
        <>
          <div className="ds-filter-builder__panes">
            <PanePicker picker={panes.list} />
            <Button
              variant="outline"
              size="icon"
              className="mb-px h-8 w-8 shrink-0 self-end"
              aria-label={`Switch ${panes.list.label.toLowerCase()} and ${panes.table.label.toLowerCase()}`}
              title={panes.onSwap ? `Switch ${panes.list.label.toLowerCase()} and ${panes.table.label.toLowerCase()}` : panes.swapDisabledReason}
              disabled={!panes.onSwap}
              onClick={panes.onSwap}
            >
              <ArrowsLeftRight size={16} />
            </Button>
            <PanePicker picker={panes.table} />
          </div>
          <span className="ds-filter-builder__rule" aria-hidden="true" />
        </>
      )}
      <span className="ds-filter-builder__where">
        <span className="ds-filter-builder__section-label">Where</span>
        {conditions.length > 1 && <span className="ds-filter-builder__muted">Every filter must hold</span>}
      </span>
      {/* Nothing set yet: the fields people reach for first, one click each, in place of an empty row. */}
      {conditions.length === 0 && (
        <div className="ds-filter-builder__start">
          <span className="ds-filter-builder__muted">Start from one of these, or Add filter for any other field.</span>
          <span className="ds-filter-builder__quick">
            {quickFieldKeys.map((key) => {
              const QuickIcon = fieldByKey.get(key)?.icon ?? ChartBar
              return (
                <button key={key} type="button" onClick={() => startWith(key)}>
                  <QuickIcon size={14} weight="duotone" className="ds-filter-builder__muted-icon" />
                  {labelOf(key)}
                </button>
              )
            })}
          </span>
        </div>
      )}
      <div className={cn('ds-filter-builder__conditions', conditions.length > 1 && 'ds-filter-builder__conditions--joined')}>
        {conditions.map((condition, index) => (
          <React.Fragment key={condition.id}>
            {index > 0 && (
              <span className="ds-filter-builder__and-at" aria-hidden="true">
                <span className="ds-filter-builder__and">And</span>
              </span>
            )}
            <ConditionRow
              condition={condition}
              fields={fields}
              groups={groups}
              figures={figures}
              field={fieldByKey.get(condition.field)}
              isFigure={isFigure(condition.field)}
              fieldLabel={condition.field ? labelOf(condition.field) : ''}
              comparisons={comparisonsFor(condition.field)}
              onChange={(patch) => changeCondition(condition, patch)}
              onFieldChange={(key) => changeCondition(condition, { field: key, comparison: firstComparisonFor(key), value: '', values: [] })}
              onRemove={() => removeCondition(condition.id)}
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  )

  const footer = (
    <div className="ds-filter-builder__footer">
      {saved && pendingName !== null ? (
        <span className="ds-filter-builder__footer-row">
          <Input
            size="sm"
            autoFocus
            className="min-w-0 flex-1"
            value={pendingName}
            placeholder="Name this filter"
            aria-label="Name this filter"
            onChange={(event) => setPendingName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && pendingName.trim()) save(pendingName.trim())
              if (event.key === 'Escape') {
                /* Escape leaves naming only; the window stays. */
                event.stopPropagation()
                event.nativeEvent.stopImmediatePropagation()
                setPendingName(null)
              }
            }}
          />
          <Button variant="outline" size="sm" onClick={() => setPendingName(null)}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" disabled={!pendingName.trim()} onClick={() => save(pendingName.trim())}>
            Save
          </Button>
        </span>
      ) : (
        <span className="ds-filter-builder__footer-row ds-filter-builder__footer-row--spread">
          <span className="ds-filter-builder__footer-group">
            <Button variant="primary" size="sm" iconLeft={<Plus size={14} weight="bold" />} onClick={addCondition}>
              Add filter
            </Button>
            {saved && isLoadedEdited && loaded && (
              <Button
                variant="outline"
                size="sm"
                iconLeft={<ArrowsClockwise size={14} />}
                disabled={!saved.canSave}
                onClick={saved.onUpdate}
                title={`Keep these filters as "${loaded.name}"`}
              >
                Update
              </Button>
            )}
            {saved && (
              <Button
                variant="ghost"
                size="sm"
                iconLeft={<BookmarkSimple size={14} />}
                disabled={!saved.canSave || (loaded !== null && !isLoadedEdited)}
                onClick={() => setPendingName(saved.suggestName())}
              >
                {loaded ? 'Save as new' : 'Save filter'}
              </Button>
            )}
          </span>
          {createWithAi && (
            <Button variant="secondary" size="sm" iconLeft={<AiStar size={14} />} onClick={createWithAi.onCreate}>
              {createWithAi.label}
            </Button>
          )}
        </span>
      )}
    </div>
  )

  return createPortal(
    <div
      ref={windowRef}
      role="dialog"
      aria-label={title}
      className="ds-filter-builder"
      style={{
        left: position.x,
        top: position.y,
        maxHeight: `calc(100vh - ${position.y}px - ${WINDOW_EDGE_MARGIN}px)`,
        zIndex,
      }}
    >
      {heading}
      {body}
      {footer}
    </div>,
    document.body,
  )
}

/** A pane's picker: its name and note over a full-width select. */
function PanePicker({ picker }: { picker: FilterPanePicker }) {
  return (
    <span className="ds-filter-builder__pane">
      <span className="ds-filter-builder__pane-heading">
        <span className="ds-filter-builder__section-label">{picker.label}</span>
        <span className="ds-filter-builder__muted ds-filter-builder__tabular">{picker.note}</span>
      </span>
      <Select value={picker.value} onValueChange={(value: string) => picker.onChange(value)}>
        <Select.Trigger size="md" aria-label={picker.label} className="w-full bg-[var(--surface-base)]">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          {picker.options.map((option) => (
            <Select.Item key={option.value} value={option.value} icon={option.icon}>
              {option.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
    </span>
  )
}

/** One condition: field · comparison · value · bin, on a pale band. */
function ConditionRow({
  condition,
  fields,
  groups,
  figures,
  field,
  isFigure,
  fieldLabel,
  comparisons,
  onChange,
  onFieldChange,
  onRemove,
}: {
  condition: FilterCondition
  fields: readonly FilterField[]
  groups: readonly string[]
  figures: readonly FilterFigure[]
  field: FilterField | undefined
  isFigure: boolean
  fieldLabel: string
  comparisons: readonly { value: FilterComparison; label: string }[]
  onChange: (patch: Partial<FilterCondition>) => void
  onFieldChange: (key: string) => void
  onRemove: () => void
}) {
  const hasField = condition.field !== ''
  const formatValue = (value: string) =>
    field?.formatValue?.(value) ?? field?.options.find((option) => option.value === value)?.label ?? value
  const valueSummary =
    condition.values.length === 0
      ? hasField
        ? fieldLabel
        : 'Value'
      : condition.values.length === 1
        ? formatValue(condition.values[0])
        : `${condition.values.length} selected`
  return (
    <div className="ds-filter-builder__condition">
      <Select value={condition.field} onValueChange={onFieldChange}>
        <Select.Trigger size="md" aria-label="Field" className="w-[150px] shrink-0 bg-[var(--surface-base)]">
          <Select.Value placeholder="Field" />
        </Select.Trigger>
        <Select.Content>
          {groups.map((group) => (
            <Select.Group key={group}>
              <Select.Label>{group}</Select.Label>
              {fields
                .filter((candidate) => candidate.group === group)
                .map((candidate) => (
                  <Select.Item key={candidate.key} value={candidate.key} icon={<candidate.icon weight="duotone" />}>
                    {candidate.label}
                  </Select.Item>
                ))}
            </Select.Group>
          ))}
          {figures.length > 0 && <Select.Separator />}
          {figures.length > 0 && (
            <Select.Group>
              <Select.Label>Figures</Select.Label>
              {figures.map((figure) => (
                <Select.Item key={figure.key} value={figure.key} icon={<ChartBar weight="duotone" />}>
                  {figure.label}
                </Select.Item>
              ))}
            </Select.Group>
          )}
        </Select.Content>
      </Select>
      <Select value={condition.comparison} onValueChange={(comparison: string) => onChange({ comparison: comparison as FilterComparison })}>
        <Select.Trigger size="md" aria-label="Comparison" className="w-[124px] shrink-0 bg-[var(--surface-base)]" disabled={!hasField}>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          {comparisons.map((comparison) => (
            <Select.Item key={comparison.value} value={comparison.value}>
              {comparison.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      {isFigure ? (
        <Input
          size="md"
          type="number"
          className="min-w-0 flex-1 bg-[var(--surface-base)]"
          value={condition.value}
          placeholder={fieldLabel}
          aria-label="Value"
          onChange={(event) => onChange({ value: event.target.value })}
        />
      ) : (
        <Select multiple value={[...condition.values]} onValueChange={(values: string[]) => onChange({ value: '', values })}>
          <Select.Trigger size="md" aria-label="Value" className="min-w-0 flex-1 bg-[var(--surface-base)]" disabled={!hasField}>
            <span className="truncate">{valueSummary}</span>
          </Select.Trigger>
          <Select.Content>
            {(field?.options ?? []).map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                icon={field?.renderOptionLeading?.(option.value) ?? field?.renderValueIcon?.(option.value, 16) ?? undefined}
              >
                {option.caption ? (
                  <span className="ds-filter-builder__option-lines">
                    <span className="ds-filter-builder__option-label">{option.label}</span>{' '}
                    <span className="ds-filter-builder__muted ds-filter-builder__tabular">{option.caption}</span>
                  </span>
                ) : option.note ? (
                  `${option.label} · ${option.note}`
                ) : (
                  option.label
                )}
              </Select.Item>
            ))}
          </Select.Content>
        </Select>
      )}
      <button
        type="button"
        className="ds-filter-builder__remove"
        aria-label={`Remove the ${hasField ? fieldLabel.toLowerCase() : 'empty'} filter`}
        title="Remove"
        onClick={onRemove}
        disabled={condition.id === PLACEHOLDER_FILTER_CONDITION_ID}
      >
        <Trash size={16} />
      </button>
    </div>
  )
}

/** The Saved menu: each kept filter's name over what it sets, one click to use it, its bin on hover. */
function SavedFiltersMenu({
  saved,
  loadedId,
  isLoadedEdited,
}: {
  saved: FilterBuilderSaved
  loadedId: number | null
  isLoadedEdited: boolean
}) {
  const count = saved.entries.length
  return (
    <Popover
      align="end"
      label="Saved filters"
      trigger={({ triggerProps, open }) => {
        const { ref, ...restTriggerProps } = triggerProps
        return (
          <button
            ref={ref}
            {...restTriggerProps}
            type="button"
            className={cn('ds-filter-builder__saved-trigger', open && 'ds-filter-builder__saved-trigger--open')}
          >
            <BookmarkSimple size={14} weight={count ? 'fill' : 'regular'} />
            Saved
            {count > 0 && <span className="ds-filter-builder__count">{count}</span>}
            <CaretDown size={12} weight="bold" className="ds-filter-builder__muted-icon" />
          </button>
        )
      }}
    >
      {({ close }) => (
        <div className="ds-filter-builder__saved-list">
          <span className="ds-filter-builder__saved-heading">Saved filters</span>
          {count ? (
            saved.entries.map((entry) => {
              const isLoaded = loadedId === entry.id
              return (
                <div key={entry.id} className={cn('ds-filter-builder__saved-row', isLoaded && 'ds-filter-builder__saved-row--loaded')}>
                  <button
                    type="button"
                    className="ds-filter-builder__saved-use"
                    onClick={() => {
                      saved.onUse(entry.id)
                      close()
                    }}
                  >
                    <BookmarkSimple
                      size={16}
                      weight="duotone"
                      className={isLoaded ? 'ds-filter-builder__ink' : 'ds-filter-builder__muted-icon'}
                      style={{ flex: 'none' }}
                    />
                    <span className="ds-filter-builder__saved-lines">
                      <span className="ds-filter-builder__saved-name">{entry.name}</span>
                      <span className="ds-filter-builder__saved-description">{entry.description}</span>
                    </span>
                    {isLoaded &&
                      (isLoadedEdited ? (
                        <span className="ds-filter-builder__saved-edited">Edited</span>
                      ) : (
                        <Check size={14} weight="bold" className="ds-filter-builder__saved-check" aria-label="In use" />
                      ))}
                  </button>
                  <button
                    type="button"
                    className="ds-filter-builder__saved-forget"
                    aria-label={`Delete "${entry.name}"`}
                    title="Delete"
                    onClick={() => saved.onForget(entry.id)}
                  >
                    <Trash size={14} />
                  </button>
                </div>
              )
            })
          ) : (
            <span className="ds-filter-builder__saved-empty">None yet. Set up a filter and press Save filter to keep it here.</span>
          )}
        </div>
      )}
    </Popover>
  )
}

export { FilterBuilderWindow }
