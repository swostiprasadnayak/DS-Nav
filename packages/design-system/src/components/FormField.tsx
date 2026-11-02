"use client"
import * as React from 'react'
import { cn } from '../utils/cn'

/**
 * Where the label sits.
 *   vertical   — the label over the control, 4px apart.
 *   horizontal — the label before the control, centred on it, 8px apart.
 */
export type FormFieldOrientation = 'vertical' | 'horizontal'

/** Gap between label and control (px), per orientation. */
const FORM_FIELD_GAP: Readonly<Record<FormFieldOrientation, number>> = {
  vertical: 4,
  horizontal: 8,
}

export interface FormFieldProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  /** The field's name, shown as its label. */
  label: React.ReactNode
  /** The control: an `Input`, `Select`, `NumberStepper`, a picker. */
  children: React.ReactNode
  /** Label over the control or before it. Default 'vertical'. */
  orientation?: FormFieldOrientation
  /** Mark the field as required with a red "*" after the label. Default false. */
  isRequired?: boolean
  /**
   * The id of the control the label names. Given, the label is a
   * `<label htmlFor>` and the field a plain container; without it, a vertical
   * field is itself a `<label>` wrapping the control (so a click on the name
   * focuses a native input), and a horizontal one a `<span>`.
   */
  htmlFor?: string
  /**
   * Render the vertical field as a `<div>` instead of a wrapping `<label>` — for
   * controls that are not labelable elements (a custom picker) and name
   * themselves with `aria-label`. Ignored when `htmlFor` is given.
   */
  isLabelWrapper?: boolean
}

/**
 * A form control with its name: the label in the 12/18 caption type and the
 * secondary text colour, over the control (or before it), optionally marked
 * required.
 */
const FormField = React.forwardRef<HTMLElement, FormFieldProps>(
  (
    {
      label,
      children,
      orientation = 'vertical',
      isRequired = false,
      htmlFor,
      isLabelWrapper = true,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const isVertical = orientation === 'vertical'
    const labelContent = (
      <>
        {label}
        {isRequired && <span className="ds-form-field__required">*</span>}
      </>
    )
    const labelClassName = cn('ds-form-field__label', isRequired && 'ds-form-field__label--required')
    const fieldClassName = cn(isVertical ? 'flex flex-col' : 'flex items-center', className)
    const fieldStyle = { gap: FORM_FIELD_GAP[orientation], ...style }

    if (htmlFor) {
      return (
        <div ref={ref as React.Ref<HTMLDivElement>} className={fieldClassName} style={fieldStyle} {...props}>
          <label htmlFor={htmlFor} className={labelClassName}>
            {labelContent}
          </label>
          {children}
        </div>
      )
    }

    const FieldElement = isVertical && isLabelWrapper ? 'label' : isVertical ? 'div' : 'span'
    return (
      <FieldElement
        ref={ref as React.Ref<never>}
        className={fieldClassName}
        style={fieldStyle}
        {...props}
      >
        <span className={labelClassName}>{labelContent}</span>
        {children}
      </FieldElement>
    )
  },
)
FormField.displayName = 'FormField'

export { FormField }
