"use client"
import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from '../utils/cn'

/**
 * How a menu row is laid out.
 *   default — a lead (avatar, 16px icon) centred beside a 14px title over a
 *             12/500 description, 10px apart, 6/8px padding, a `--sidebar-hover-bg`
 *             hover; a radio row's check sits at the end in iris.
 *   option  — a 16px check column, then a 14/20 title over a 12/16 description,
 *             top-aligned, 8px apart, 6/10px padding, a `--surface-hover` hover.
 */
export type MenuItemAppearance = 'default' | 'option'

/** Check glyph size (px). */
const MENU_CHECK_SIZE = 14

interface MenuItemContentProps {
  /** Before the title: an avatar or a 16px icon (`default` only; `option` rows lead with their check column). */
  leading?: React.ReactNode
  /** The row's name. */
  title: React.ReactNode
  /** A line under the title. */
  description?: React.ReactNode
  /** At the row's end. */
  trailing?: React.ReactNode
  /** Default 'default'. */
  appearance?: MenuItemAppearance
}

export interface MenuItemProps
  extends MenuItemContentProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'role'> {}

interface MenuRowProps extends MenuItemProps {
  role: 'menuitem' | 'menuitemradio'
  /** The check column's content (`option` rows only). */
  checkColumn?: React.ReactNode
}

const MenuRow = React.forwardRef<HTMLButtonElement, MenuRowProps>(
  (
    { leading, title, description, trailing, appearance = 'default', checkColumn, className, type = 'button', ...props },
    ref,
  ) => {
    if (appearance === 'option') {
      return (
        <button
          ref={ref}
          type={type}
          className={cn('ds-menu-item ds-menu-item--option', className)}
          {...props}
        >
          <span className="ds-menu-item__check-column">{checkColumn}</span>
          <span className="flex min-w-0 flex-col" style={{ gap: 1 }}>
            <span className="ds-menu-item__title">{title}</span>
            {description && <span className="ds-menu-item__description">{description}</span>}
          </span>
          {trailing}
        </button>
      )
    }
    return (
      <button ref={ref} type={type} className={cn('ds-menu-item ds-menu-item--default', className)} {...props}>
        {leading}
        <span className="flex min-w-0 flex-col" style={{ flex: 1 }}>
          <span className="ds-menu-item__title truncate">{title}</span>
          {description && <span className="ds-menu-item__description truncate">{description}</span>}
        </span>
        {trailing}
      </button>
    )
  },
)
MenuRow.displayName = 'MenuRow'

/**
 * A row in a menu (`role="menuitem"`): a full-width button with a 6px-radius
 * hover fill. Put it in a `role="menu"` container, e.g. a `Popover` panel.
 */
const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>((props, ref) => (
  <MenuRow ref={ref} role="menuitem" {...props} />
))
MenuItem.displayName = 'MenuItem'

export interface MenuItemRadioProps extends MenuItemProps {
  /** Whether this is the chosen option (`aria-checked`); it shows a check. */
  isSelected: boolean
}

/**
 * A choice among a menu's options (`role="menuitemradio"`): a `MenuItem` that
 * shows a check when `isSelected` — at the end in iris (`default`) or in the
 * check column in the primary text colour (`option`).
 */
const MenuItemRadio = React.forwardRef<HTMLButtonElement, MenuItemRadioProps>(
  ({ isSelected, appearance = 'default', trailing, ...props }, ref) => {
    if (appearance === 'option') {
      return (
        <MenuRow
          ref={ref}
          role="menuitemradio"
          aria-checked={isSelected}
          appearance="option"
          trailing={trailing}
          checkColumn={
            isSelected && <Check size={MENU_CHECK_SIZE} weight="bold" color="var(--text-primary)" />
          }
          {...props}
        />
      )
    }
    return (
      <MenuRow
        ref={ref}
        role="menuitemradio"
        aria-checked={isSelected}
        appearance="default"
        trailing={
          <>
            {trailing}
            {isSelected && (
              <Check size={MENU_CHECK_SIZE} weight="bold" color="var(--color-iris-700, #59349c)" aria-hidden="true" />
            )}
          </>
        }
        {...props}
      />
    )
  },
)
MenuItemRadio.displayName = 'MenuItemRadio'

export type MenuSeparatorProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>

/** A hairline between a menu's groups of rows, 6px above and below. */
const MenuSeparator = React.forwardRef<HTMLDivElement, MenuSeparatorProps>(({ className, ...props }, ref) => (
  <div ref={ref} role="separator" className={cn('ds-menu-separator', className)} {...props} />
))
MenuSeparator.displayName = 'MenuSeparator'

export { MenuItem, MenuItemRadio, MenuSeparator }
