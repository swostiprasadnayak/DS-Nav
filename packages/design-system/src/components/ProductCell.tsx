"use client"
import * as React from 'react'
import { Package } from '@phosphor-icons/react'
import { cn } from '../utils/cn'
import { TwoLineCell } from './TwoLineCell'
import { TextLinkButton } from './TextLinkButton'

/** Thumbnail box (px). */
const PRODUCT_CELL_THUMBNAIL_SIZE = 32
/** Space between the thumbnail and the text (px). */
const PRODUCT_CELL_GAP = 10

export interface ProductCellProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The item's code (SKU, part number). The top line, and the link when `href` or `onOpen` is set. */
  code: string
  /** The item's name, on a grey line under the code. */
  name?: React.ReactNode
  /** A 32px mark before the text: your own swatch, an icon tile. Wins over `imageSrc`. */
  thumbnail?: React.ReactNode
  /** A photo of the item, shown in a 32px rounded box. If it fails to load, a package icon shows. */
  imageSrc?: string
  /** Where the code links to. */
  href?: string
  /**
   * Opens the item in place (a panel or window). With `href` as well, a
   * cmd/ctrl/shift-click still follows the link.
   */
  onOpen?: () => void
  /** Placeholders for the thumbnail and both lines. Default false. */
  isLoading?: boolean
  /** What a screen reader hears while loading. Default "Loading item". */
  loadingLabel?: string
}

const CODE_STYLE: React.CSSProperties = { fontSize: 14, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }

function ProductThumbnail({ imageSrc }: { imageSrc?: string }) {
  const [hasFailed, setHasFailed] = React.useState(false)
  const imageRef = React.useRef<HTMLImageElement>(null)
  React.useEffect(() => {
    /* A photo that failed before hydration never fires onError: check it once mounted. */
    const image = imageRef.current
    setHasFailed(image != null && image.complete && image.naturalWidth === 0)
  }, [imageSrc])
  return (
    <span
      className="ds-product-cell__thumbnail inline-flex shrink-0 items-center justify-center overflow-hidden rounded-md bg-muted text-muted-foreground"
      style={{ width: PRODUCT_CELL_THUMBNAIL_SIZE, height: PRODUCT_CELL_THUMBNAIL_SIZE }}
    >
      {imageSrc && !hasFailed ? (
        <img ref={imageRef} src={imageSrc} alt="" className="size-full object-cover" onError={() => setHasFailed(true)} />
      ) : (
        <Package size={16} aria-hidden="true" />
      )}
    </span>
  )
}

/**
 * ProductCell — an item as a table draws it: a 32px thumbnail, the code as a
 * link, and the name under it. `href` alone navigates; `onOpen` opens the item
 * in place; with neither, the code is plain text. A click on the code does not
 * reach the row.
 */
const ProductCell = React.forwardRef<HTMLSpanElement, ProductCellProps>(
  (
    { code, name, thumbnail, imageSrc, href, onOpen, isLoading = false, loadingLabel = 'Loading item', className, style, ...props },
    ref,
  ) => {
    const hasThumbnail = thumbnail != null || imageSrc != null
    const rootStyle = { gap: PRODUCT_CELL_GAP, ...style }

    if (isLoading) {
      return (
        <span ref={ref} className={cn('ds-product-cell flex min-w-0 items-center', className)} style={rootStyle} aria-busy="true" {...props}>
          {hasThumbnail && (
            <span
              aria-hidden="true"
              className="shrink-0 rounded-md bg-muted motion-safe:animate-pulse"
              style={{ width: PRODUCT_CELL_THUMBNAIL_SIZE, height: PRODUCT_CELL_THUMBNAIL_SIZE }}
            />
          )}
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-3.5 w-[72px] rounded-sm bg-muted motion-safe:animate-pulse" />
            {name != null && <span className="block h-3 w-[120px] rounded-sm bg-muted motion-safe:animate-pulse" />}
          </span>
          <span className="sr-only">{loadingLabel}</span>
        </span>
      )
    }

    let codeElement: React.ReactNode
    if (onOpen && !href) {
      codeElement = (
        <TextLinkButton
          className="ds-product-cell__code max-w-full"
          style={CODE_STYLE}
          onClick={(event) => {
            event.stopPropagation()
            onOpen()
          }}
        >
          {code}
        </TextLinkButton>
      )
    } else if (href) {
      codeElement = (
        <a
          href={href}
          className="ds-product-cell__code ds-text-link-button ds-text-link-button--truncated no-underline hover:underline focus-visible:underline focus-visible:outline-none"
          style={CODE_STYLE}
          onClick={(event) => {
            event.stopPropagation()
            if (!onOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            onOpen()
          }}
        >
          {code}
        </a>
      )
    } else {
      codeElement = (
        <span className="ds-product-cell__code" style={CODE_STYLE}>
          {code}
        </span>
      )
    }

    return (
      <span ref={ref} className={cn('ds-product-cell flex min-w-0 items-center', className)} style={rootStyle} {...props}>
        {thumbnail != null ? (
          <span className="ds-product-cell__thumbnail inline-flex shrink-0">{thumbnail}</span>
        ) : imageSrc != null ? (
          <ProductThumbnail imageSrc={imageSrc} />
        ) : null}
        <TwoLineCell
          className="ds-product-cell__text"
          title={codeElement}
          subtitle={name != null ? <span title={typeof name === 'string' ? name : undefined}>{name}</span> : undefined}
          truncate
        />
      </span>
    )
  },
)
ProductCell.displayName = 'ProductCell'

export { ProductCell }
