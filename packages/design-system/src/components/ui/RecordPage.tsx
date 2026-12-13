"use client";

import type { CSSProperties, ReactNode } from "react";
import { CaretLeft } from "@phosphor-icons/react";
import { cn } from "../../utils/cn";
import { buttonVariants } from "../Button";
import { Card } from "../Card";
import { RecordPagerControls, isRecordPagerShown, type RecordPager } from "../RecordPager";
import { DEFAULT_LOADING_LABEL, Skeleton, SkeletonGroup } from "../Skeleton";

/** The way back to the list the record was opened from. */
export interface RecordPageBack {
  /** What it says: the list's name ("Orders") or "Back". */
  label: string;
  /** Renders a link to this address. */
  href?: string;
  /** Renders a button that runs this (or runs it as the link is followed). */
  onClick?: () => void;
}

/** How much of the row the side column takes from 1024px up. */
export type RecordPageAsideWidth = "narrow" | "wide";

export interface RecordPageProps {
  /** The record's name. The page's heading (an h1). */
  title: ReactNode;
  /** The record's id, small, above the title. Default: none. */
  recordId?: ReactNode;
  /** Status pills, at the end of the header. Default: none. */
  pills?: ReactNode;
  /** One wrapping line of key facts under the title: amount, date. Default: none. */
  meta?: ReactNode;
  /**
   * A small progress bar (e.g. `StepDots`) inside the header card, under a hairline. A
   * `StatusStepper` is a card of its own: put it first in `children`. Default: none.
   */
  progress?: ReactNode;
  /** The link back to the list, top left. Default: none. */
  back?: RecordPageBack;
  /** Previous / next through the list, with "3 of 7", top right. Hidden below 2 records. Default: none. */
  pager?: RecordPager;
  /** The main column, under the header card: the record's cards and its document. */
  children?: ReactNode;
  /** Side panels, in a column beside the main one (under it below 1024px). Default: none. */
  aside?: ReactNode;
  /** Accessible name of the side column. Default `'Details'`. */
  asideLabel?: string;
  /** `'narrow'`: main 8 / side 4. `'wide'`: main 7 / side 5. Default `'narrow'`. */
  asideWidth?: RecordPageAsideWidth;
  /** Where the side column sticks (px from the top) as the page scrolls. Default 24. */
  stickyTop?: number;
  /**
   * From 1024px up, fill the window less this many px (the app's header and padding): each
   * column then scrolls on its own and nothing sticks. Default: none, the page scrolls.
   */
  fillHeightOffset?: number;
  /** Placeholders in the header while the record loads; screen readers hear `loadingLabel`. Default false. */
  isLoading?: boolean;
  /** What a screen reader hears while loading. Default `'Loading…'`. */
  loadingLabel?: string;
  className?: string;
}

const GRID_COLUMNS: Record<RecordPageAsideWidth, string> = {
  narrow: "lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]",
  wide: "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]",
};

const BACK_CLASSES = cn(buttonVariants({ variant: "ghost", size: "sm" }), "-ml-2 gap-1");

/** A column that scrolls on its own: 4px of room so card shadows and focus rings aren't clipped. */
const OWN_SCROLL_CLASSES = "lg:-m-1 lg:min-h-0 lg:overflow-y-auto lg:p-1";

function BackLink({ back }: { back: RecordPageBack }) {
  const glyph = <CaretLeft size={14} weight="bold" aria-hidden="true" className="shrink-0" />;
  return back.href ? (
    <a href={back.href} onClick={back.onClick} className={BACK_CLASSES}>
      {glyph}
      {back.label}
    </a>
  ) : (
    <button type="button" onClick={back.onClick} className={BACK_CLASSES}>
      {glyph}
      {back.label}
    </button>
  );
}

/**
 * A full page for one record, opened from a list: a back link and the pager on top; the header card
 * (id, title, facts, pills, a small progress bar) leading the main column; side panels beside it,
 * sticky as the page scrolls. Below 1024px it is one column, side panels last.
 */
export function RecordPage({
  title,
  recordId,
  pills,
  meta,
  progress,
  back,
  pager,
  children,
  aside,
  asideLabel = "Details",
  asideWidth = "narrow",
  stickyTop = 24,
  fillHeightOffset,
  isLoading = false,
  loadingLabel = DEFAULT_LOADING_LABEL,
  className,
}: RecordPageProps) {
  const isFillingHeight = fillHeightOffset != null;
  const hasPager = isRecordPagerShown(pager);
  const style = {
    "--record-page-sticky-top": `${stickyTop}px`,
    ...(isFillingHeight ? { "--record-page-height": `calc(100dvh - ${fillHeightOffset}px)` } : null),
  } as CSSProperties;

  return (
    <div
      className={cn("flex min-w-0 flex-col gap-3", isFillingHeight && "lg:h-[var(--record-page-height)]", className)}
      style={style}
      aria-busy={isLoading || undefined}
    >
      {(back || hasPager) && (
        <div className="flex shrink-0 items-center justify-between gap-2">
          {back ? <BackLink back={back} /> : <span />}
          {hasPager && <RecordPagerControls pager={pager} />}
        </div>
      )}

      <div
        className={cn(
          "grid min-h-0 flex-1 grid-cols-1 gap-4",
          aside != null && GRID_COLUMNS[asideWidth],
          isFillingHeight && "lg:grid-rows-[minmax(0,1fr)]"
        )}
      >
        <div className={cn("flex min-w-0 flex-col gap-3", isFillingHeight && OWN_SCROLL_CLASSES)}>
          <Card padding={16} shadow="none" className="gap-1.5">
            {isLoading ? (
              <SkeletonGroup label={loadingLabel} className="flex flex-col gap-2">
                <Skeleton width={96} height={12} className="mb-0" />
                <Skeleton width="60%" height={22} className="mb-0" />
                <Skeleton width={160} height={14} className="mb-0" />
              </SkeletonGroup>
            ) : (
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1.5">
                  {recordId != null && (
                    <span className="text-[12px] leading-[16px] text-[var(--text-secondary)]">{recordId}</span>
                  )}
                  <h1 className="m-0 min-w-0 break-words text-[18px] font-semibold leading-[26px] text-[var(--text-primary)]">
                    {title}
                  </h1>
                  {meta != null && (
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13px] leading-[20px] tabular-nums text-[var(--text-secondary)]">
                      {meta}
                    </div>
                  )}
                </div>
                {pills != null && <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">{pills}</div>}
              </div>
            )}
            {progress != null && !isLoading && <div className="mt-2.5 border-t border-border pt-3.5">{progress}</div>}
          </Card>
          {children}
        </div>

        {aside != null && (
          <aside
            aria-label={asideLabel}
            className={cn(
              "flex min-w-0 flex-col gap-3",
              isFillingHeight
                ? OWN_SCROLL_CLASSES
                : [
                    "lg:sticky lg:top-[var(--record-page-sticky-top)] lg:self-start",
                    "lg:max-h-[calc(100dvh_-_2_*_var(--record-page-sticky-top))]",
                    OWN_SCROLL_CLASSES,
                  ]
            )}
          >
            {aside}
          </aside>
        )}
      </div>
    </div>
  );
}
