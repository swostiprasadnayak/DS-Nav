"use client";

import * as React from "react";
import { cn } from "../../../utils/cn";
import { AiStar } from "../AiStar";

/** Named mascot sizes in px: xs 24 · sm 32 · md 48 · lg 72 · xl 112. */
export type AgentMascotSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_PX: Record<AgentMascotSize, number> = { xs: 24, sm: 32, md: 48, lg: 72, xl: 112 };

export interface AgentMascotProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** The mascot image (a square PNG / WebP with a transparent background). Omit for the AI star. */
  src?: string;
  /** Text alternative. Omit (or "") when the agent's name is already written beside it. */
  alt?: string;
  /** A named size or a px number. Default `'md'` (48px). */
  size?: AgentMascotSize | number;
}

/**
 * The agent's face: an image avatar at a fixed size. When there is no image, or it fails to
 * load, the AI star stands in so the agent still has a mark.
 */
export function AgentMascot({ src, alt = "", size = "md", className, style, ...props }: AgentMascotProps) {
  const px = typeof size === "number" ? size : SIZE_PX[size];
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const decorative = !alt;

  return (
    <span
      {...props}
      className={cn("ds-agent-mascot inline-flex shrink-0 items-center justify-center select-none", className)}
      style={{ width: px, height: px, ...style }}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : alt}
      aria-hidden={decorative ? true : undefined}
    >
      {src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- a library component, not a Next page
        <img
          src={src}
          alt=""
          width={px}
          height={px}
          draggable={false}
          onError={() => setFailed(true)}
          className="block h-full w-full object-contain"
        />
      ) : (
        <AiStar size={Math.round(px * 0.75)} variant={px >= 40 ? "large" : "small"} />
      )}
    </span>
  );
}
