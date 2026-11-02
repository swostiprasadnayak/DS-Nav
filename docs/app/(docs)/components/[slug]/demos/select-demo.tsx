'use client'

import { useState } from 'react'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem, SelectSeparator } from '@navanta-ai/design-system'
import { ArrowsDownUp, Carrot, Cherries, Leaf, Orange, Package, Storefront, Warehouse } from '@phosphor-icons/react'
import { ComponentPreview } from '@/app/components/component-preview'
import type { ComponentMeta } from '@/lib/component-registry'

interface SelectDemoProps {
  meta: ComponentMeta
}

const LIST_CONTENTS = [
  { value: 'products', label: 'Products', icon: <Package weight="duotone" /> },
  { value: 'stores', label: 'Stores', icon: <Storefront weight="duotone" /> },
  { value: 'warehouses', label: 'Warehouses', icon: <Warehouse weight="duotone" /> },
]

const SORT_ORDERS = [
  { value: 'worst-first', label: 'Worst first' },
  { value: 'alphabetical', label: 'A to Z' },
  { value: 'largest-first', label: 'Largest first' },
]

const APPEARANCES_CODE = `import { Select } from '@navanta-ai/design-system'
import { ArrowsDownUp, Package, Warehouse } from '@phosphor-icons/react'

// Field (default) with a fixed leading icon — a toolbar scope picker.
<Select value={warehouse} onValueChange={setWarehouse}>
  <Select.Trigger size="sm" className="w-[168px]" leadingIcon={<Warehouse size={15} weight="duotone" />}>
    <Select.Value placeholder="All warehouses" />
  </Select.Trigger>
  <Select.Content>…</Select.Content>
</Select>

// Heading: the selected value is the pane's heading, its icon mirrored from the item.
<Select value={contents} onValueChange={setContents}>
  <Select.Trigger size="sm" appearance="heading" aria-label="What the list shows">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Item value="products" icon={<Package weight="duotone" />}>Products</Select.Item>
    …
  </Select.Content>
</Select>

// Quiet: a small sort menu above a list.
<Select value={sortOrder} onValueChange={setSortOrder}>
  <Select.Trigger size="sm" appearance="quiet" aria-label="Sort the list">
    <ArrowsDownUp size={13} aria-hidden="true" />
    <Select.Value />
  </Select.Trigger>
  <Select.Content>…</Select.Content>
</Select>`

function SelectAppearances() {
  const [warehouse, setWarehouse] = useState('')
  const [contents, setContents] = useState('products')
  const [sortOrder, setSortOrder] = useState('worst-first')
  return (
    <div className="grid w-full max-w-[720px] gap-6 sm:grid-cols-3">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">field · leadingIcon</span>
        <Select value={warehouse} onValueChange={setWarehouse}>
          <Select.Trigger size="sm" className="w-[168px]" aria-label="Warehouse" leadingIcon={<Warehouse size={15} weight="duotone" />}>
            <Select.Value placeholder="All warehouses" />
          </Select.Trigger>
          <Select.Content>
            <Select.Item value="dallas">Dallas</Select.Item>
            <Select.Item value="memphis">Memphis</Select.Item>
            <Select.Item value="reno">Reno</Select.Item>
          </Select.Content>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">heading</span>
        <span className="flex items-center gap-2">
          <Select value={contents} onValueChange={setContents}>
            <Select.Trigger size="sm" appearance="heading" aria-label="What the list shows" title="What the list shows">
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              {LIST_CONTENTS.map((option) => (
                <Select.Item key={option.value} value={option.value} icon={option.icon}>
                  {option.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs text-muted-foreground">quiet</span>
        <span className="flex">
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <Select.Trigger size="sm" appearance="quiet" aria-label="Sort the list">
              <ArrowsDownUp size={13} aria-hidden="true" />
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              {SORT_ORDERS.map((option) => (
                <Select.Item key={option.value} value={option.value}>
                  {option.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select>
        </span>
      </div>
    </div>
  )
}

export function SelectDemo({ meta }: SelectDemoProps) {
  const [fruits, setFruits] = useState<string[]>(['apple', 'grapes'])
  return (
    <div className="space-y-12">
    <ComponentPreview
      meta={meta}
      defaultChildren=""
      renderPreview={(props) => (
        <div className="flex w-full max-w-xs flex-col gap-6">
          {/* Single-select (default) */}
          <Select size={props.size as 'sm' | 'md' | 'lg' | undefined} disabled={props.disabled as boolean | undefined} hideCheck={props.hideCheck as boolean | undefined} searchable={props.searchable as boolean | undefined}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple" icon={<Orange weight="duotone" />}>Apple</SelectItem>
                <SelectItem value="banana" icon={<Orange weight="duotone" />}>Banana</SelectItem>
                <SelectItem value="blueberry" icon={<Cherries weight="duotone" />}>Blueberry</SelectItem>
                <SelectItem value="grapes" icon={<Cherries weight="duotone" />}>Grapes</SelectItem>
                <SelectItem value="pineapple" icon={<Orange weight="duotone" />}>Pineapple</SelectItem>
                <SelectItem value="honeycrisp" icon={<Cherries weight="duotone" />}>Honeycrisp apples from the orchard</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectGroup>
                <SelectLabel>Vegetables</SelectLabel>
                <SelectItem value="carrot" icon={<Carrot weight="duotone" />}>Carrot</SelectItem>
                <SelectItem value="celery" icon={<Leaf weight="duotone" />}>Celery</SelectItem>
                <SelectItem value="lettuce" icon={<Leaf weight="duotone" />}>Lettuce</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          {/* Multi-select — `multiple` + string[] value; toggles + stays open */}
          <Select
            multiple
            value={fruits}
            onValueChange={setFruits}
            size={props.size as 'sm' | 'md' | 'lg' | undefined}
            disabled={props.disabled as boolean | undefined}
            searchable={props.searchable as boolean | undefined}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Select fruits" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple" icon={<Orange weight="duotone" />}>Apple</SelectItem>
              <SelectItem value="banana" icon={<Orange weight="duotone" />}>Banana</SelectItem>
              <SelectItem value="blueberry" icon={<Cherries weight="duotone" />}>Blueberry</SelectItem>
              <SelectItem value="grapes" icon={<Cherries weight="duotone" />}>Grapes</SelectItem>
              <SelectItem value="pineapple" icon={<Orange weight="duotone" />}>Pineapple</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
      codeTemplate={() => `import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from '@navanta-ai/design-system'

<Select>
  <SelectTrigger className="w-full sm:w-[180px]">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
      <SelectItem value="blueberry">Blueberry</SelectItem>
      <SelectItem value="grapes">Grapes</SelectItem>
      <SelectItem value="pineapple">Pineapple</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>

// Multi-select: pass \`multiple\`; value/onValueChange become string[].
// Picking an option TOGGLES it and the menu stays open. The trigger
// summarizes as the single label or "N selected".
const [fruits, setFruits] = useState<string[]>([])

<Select multiple value={fruits} onValueChange={setFruits}>
  <SelectTrigger className="w-full sm:w-[180px]">
    <SelectValue placeholder="Select fruits" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="grapes">Grapes</SelectItem>
  </SelectContent>
</Select>

// Searchable: a search field filters options by label. Auto-enables for lists
// longer than 7 options; force it with \`searchable\` / disable with \`searchable={false}\`.
<Select searchable>
  <SelectTrigger className="w-full sm:w-[180px]">
    <SelectValue placeholder="Search a country" />
  </SelectTrigger>
  <SelectContent>{/* many <SelectItem /> */}</SelectContent>
</Select>`}
    />

      <div className="space-y-4">
        <h3 className="font-semibold text-lg border-b border-border pb-2">
          Appearances · field (default), heading, quiet · leadingIcon
        </h3>
        <ComponentPreview
          meta={meta}
          hideKnobs
          defaultChildren=""
          codeTemplate={() => APPEARANCES_CODE}
          renderPreview={() => <SelectAppearances />}
        />
      </div>
    </div>
  )
}
