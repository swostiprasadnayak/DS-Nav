// The adapter every generated UnifyApps component uses (scripts/unifyapps/build.mjs writes, per component,
// `export default createAdapter(Component, spec)`). UnifyApps passes every custom component the same four
// props; this turns them into the design-system component's own props, as its types describe them:
//
//   data            → the component's props. Dates arrive as 'YYYY-MM-DD', icons as a name from icons.js,
//                     React children as text. `theme: 'dark'` switches the tokens to dark.
//   emitOnClick     ← the component's onClick.
//   updateData +    ← any onChange / on<Prop>Change: the new value is written to data.<prop> (and
//   emitOnChange      data.value), then the change event fires.
//   (either event)  ← any other on* callback (onSelect, onClose…): data.event names it; called with a value
//                     it's a change (data.value = the value), with nothing a click.
import React, { useEffect, useMemo, useState } from 'react'
import { ICONS } from './icons.mjs'

const isoToDate = (value) => {
  if (!value) return null
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value)
  return Number.isNaN(date.getTime()) ? null : date
}
const dateToIso = (date) => {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}
/** Dates (also inside { start, end } ranges) as 'YYYY-MM-DD', everything else as is. */
const toJson = (value) => {
  if (value instanceof Date) return dateToIso(value)
  if (value && typeof value === 'object' && !Array.isArray(value) && (value.start instanceof Date || value.end instanceof Date)) {
    return Object.fromEntries(Object.entries(value).map(([key, part]) => [key, part instanceof Date ? dateToIso(part) : part]))
  }
  return value
}

function toProp(kind, raw) {
  switch (kind) {
    case 'date':
      return isoToDate(raw)
    case 'icon': {
      const Glyph = ICONS[raw]
      return Glyph ? <Glyph /> : undefined
    }
    case 'iconComponent':
      return ICONS[raw]
    case 'text':
      return raw == null ? undefined : String(raw)
    default:
      return raw
  }
}

export function createAdapter(Component, spec) {
  function UnifyAppsComponent({ data, updateData, emitOnClick, emitOnChange }) {
    const input = data && typeof data === 'object' ? data : {}
    // Values the user changes are held here too, so the component follows the user even before
    // UnifyApps passes the updated data back in.
    const external = useMemo(() => Object.fromEntries(spec.stateKeys.filter((key) => key in input).map((key) => [key, input[key]])), [input])
    const [values, setValues] = useState(external)
    useEffect(() => setValues(external), [JSON.stringify(external)])

    const props = {}
    for (const [name, kind] of Object.entries(spec.props)) {
      const raw = name in values ? values[name] : input[name]
      if (raw === undefined) continue
      const prop = toProp(kind, raw)
      if (prop !== undefined) props[name] = prop
    }

    if (spec.click) props.onClick = () => emitOnClick?.()
    for (const change of spec.changes) {
      props[change.prop] = (arg) => {
        let key = change.key
        let value = arg
        // A DOM change event (an <input>'s onChange): take the value or checked state from its target.
        if (arg && typeof arg === 'object' && 'target' in arg && arg.target && 'value' in arg.target) {
          const target = arg.target
          const isToggle = target.type === 'checkbox' || target.type === 'radio'
          key = isToggle ? 'checked' : 'value'
          value = isToggle ? target.checked : target.value
        }
        value = toJson(value)
        setValues((current) => ({ ...current, [key]: value }))
        updateData?.({ ...input, [key]: value, value })
        emitOnChange?.()
      }
    }

    for (const name of spec.events) {
      props[name] = (...callArgs) => {
        if (callArgs.length === 0 || callArgs[0] === undefined || (callArgs[0] && typeof callArgs[0] === 'object' && 'nativeEvent' in callArgs[0])) {
          updateData?.({ ...input, event: name })
          emitOnClick?.()
        } else {
          const value = toJson(callArgs[0])
          updateData?.({ ...input, event: name, value })
          emitOnChange?.()
        }
      }
    }

    return (
      <div className={input.theme === 'dark' ? 'navanta-ua-block dark' : 'navanta-ua-block'}>
        <Component {...props} />
      </div>
    )
  }
  UnifyAppsComponent.displayName = `UnifyApps(${spec.name})`
  return UnifyAppsComponent
}
