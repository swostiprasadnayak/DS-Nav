"use client";

import type { ReactNode } from "react";
import { AiStar } from "./AiStar";

export interface PageHeadingProps {
  title: string;
  /** One line under the title. Leave it out unless people act on it. Default: none. */
  subtitle?: string;
  /**
   * The page's own buttons, at the end of the heading row. Below about 280px of room for the
   * title they wrap under it instead of squeezing it. Default: none.
   */
  actions?: ReactNode;
}

export function PageHeading({ title, subtitle, actions }: PageHeadingProps) {
  const heading = (
    // Figma: HMTX-Portal page heading (node 1726-5081) — 30px large star, 8px gap,
    // 14px/1.5 subtitle. Title is the "Heading 4" type token: 20px/600/22.8px (114%),
    // color --text-heading (#1e1e1e light). A lone title centres on the star.
    <div className={`flex ${subtitle ? "items-start" : "items-center"} gap-2 ml-[2px] shrink-0`}>
      <AiStar variant="large" size={30} className="shrink-0" />
      <div className="flex flex-col gap-[var(--text-stack-gap)]">
        <h2 className="text-[20px] font-semibold leading-[22.8px] text-[var(--text-heading,#1e1e1e)]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[14px] font-normal text-[var(--text-secondary)] leading-[1.5]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );

  if (actions == null) return heading;

  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      {/* A 280px basis: on a phone the actions drop under the heading rather than squeeze it. */}
      <div className="min-w-0 flex-[1_1_280px]">{heading}</div>
      <div className="flex flex-wrap items-center gap-2">{actions}</div>
    </div>
  );
}
