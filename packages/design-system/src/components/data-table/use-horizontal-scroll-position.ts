"use client";

import { useEffect, useState, type RefObject } from "react";

/** Scroll offsets within this many px of an edge count as at that edge (sub-pixel layouts never land exactly). */
const SCROLL_EDGE_TOLERANCE_PX = 2;

export interface HorizontalScrollPosition {
  /** The box has scrolled away from its start (its left edge). */
  isScrolledFromStart: boolean;
  /** The box is scrolled all the way to its end — or is not wide enough to scroll at all. */
  isScrolledToEnd: boolean;
}

const UNMEASURED_POSITION: HorizontalScrollPosition = { isScrolledFromStart: false, isScrolledToEnd: false };

/** Reads where a horizontally scrolling box stands, from its scroll offset and sizes. */
export function measureHorizontalScrollPosition(box: {
  scrollLeft: number;
  clientWidth: number;
  scrollWidth: number;
}): HorizontalScrollPosition {
  return {
    isScrolledFromStart: box.scrollLeft > SCROLL_EDGE_TOLERANCE_PX,
    isScrolledToEnd: box.scrollLeft + box.clientWidth >= box.scrollWidth - SCROLL_EDGE_TOLERANCE_PX,
  };
}

/**
 * Tracks whether a sideways-scrolling box has left its start and whether it has
 * reached its end. Re-measures on scroll, when the box or its content resizes
 * (a panel opening beside it, columns or rows changing) and on window resize.
 * Measures nothing while `isEnabled` is false.
 */
export function useHorizontalScrollPosition(
  scrollBoxRef: RefObject<HTMLElement | null>,
  isEnabled: boolean,
): HorizontalScrollPosition {
  const [position, setPosition] = useState<HorizontalScrollPosition>(UNMEASURED_POSITION);

  useEffect(() => {
    const scrollBox = scrollBoxRef.current;
    if (!isEnabled || !scrollBox) return;

    let pendingFrame = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(pendingFrame);
      pendingFrame = requestAnimationFrame(() => {
        const next = measureHorizontalScrollPosition(scrollBox);
        setPosition((current) =>
          current.isScrolledFromStart === next.isScrolledFromStart && current.isScrolledToEnd === next.isScrolledToEnd
            ? current
            : next,
        );
      });
    };

    scheduleMeasure();
    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(scrollBox);
    if (scrollBox.firstElementChild) resizeObserver.observe(scrollBox.firstElementChild);
    scrollBox.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    return () => {
      cancelAnimationFrame(pendingFrame);
      resizeObserver.disconnect();
      scrollBox.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [scrollBoxRef, isEnabled]);

  return position;
}
