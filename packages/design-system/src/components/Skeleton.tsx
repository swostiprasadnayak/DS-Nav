"use client"
import React, { forwardRef } from 'react';
import { cn } from '../utils/cn';

/**
 * Default accessible name for a loading region. Shared by every DS surface that
 * announces a loading state (SkeletonGroup, DataTable, TableShell, KPI cards) so
 * screen-reader users hear the same word everywhere.
 */
export const DEFAULT_LOADING_LABEL = 'Loading…';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
  width?: string | number;
  height?: string | number;
  count?: number;
  /**
   * Pulse the placeholder. The pulse only runs when the user has not asked for
   * reduced motion (`motion-safe:`); with `prefers-reduced-motion: reduce` the
   * block stays static.
   */
  animate?: boolean;
}

const variantClasses = {
  text: 'w-full h-4 rounded-sm mb-2 last:w-4/5 last:mb-0',
  circular: 'rounded-full w-10 h-10',
  rectangular: 'rounded-none w-full h-[120px]',
  rounded: 'rounded-lg w-full h-[120px]',
};

/**
 * Skeleton — a decorative placeholder block. Every block is `aria-hidden`: it
 * carries no information, so wrap a loading region in `SkeletonGroup` (or use a
 * component's own `isLoading`) to give assistive tech a "Loading…" status.
 */
const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      variant = 'text',
      width,
      height,
      count = 1,
      animate = true,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const elements = Array.from({ length: count });

    return (
      <>
        {elements.map((_, i) => (
          <div
            key={i}
            ref={i === 0 ? ref : undefined}
            className={cn(
              'bg-muted',
              variantClasses[variant],
              animate && 'motion-safe:animate-pulse',
              className
            )}
            style={{ width, height, ...style }}
            aria-hidden="true"
            {...props}
          />
        ))}
      </>
    );
  }
);

Skeleton.displayName = 'Skeleton';

export interface SkeletonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What is loading, read by screen readers (e.g. "Loading orders…"). */
  label?: string;
}

/**
 * SkeletonGroup — the accessible wrapper for a region of `Skeleton` blocks.
 * Renders `role="status"` + `aria-live="polite"` + `aria-busy="true"` with a
 * visually hidden `label`, so the region is announced once as loading while the
 * `aria-hidden` blocks inside stay silent. Mount it in place of the content and
 * unmount it when the data lands; lay it out with `className` exactly like the
 * loaded content so nothing shifts.
 */
const SkeletonGroup = forwardRef<HTMLDivElement, SkeletonGroupProps>(
  ({ label = DEFAULT_LOADING_LABEL, children, ...props }, ref) => (
    <div ref={ref} role="status" aria-live="polite" aria-busy="true" {...props}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
);

SkeletonGroup.displayName = 'SkeletonGroup';

export { Skeleton, SkeletonGroup };
export default Skeleton;
