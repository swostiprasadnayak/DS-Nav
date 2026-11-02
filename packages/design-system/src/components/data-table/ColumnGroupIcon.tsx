"use client";

import type { CSSProperties } from "react";
import type { Icon } from "@phosphor-icons/react";
import type { ColumnGroupTone } from "./types";

/** Icon size (px) in a column group's band. */
const COLUMN_GROUP_ICON_SIZE = 14;

type TintedColumnGroupTone = Exclude<ColumnGroupTone, "neutral">;

/**
 * Each tinted tone's icon: the duotone body in a light-to-deep gloss of three
 * hues, the outline in a deep shade of the last — blue mint into sky, green
 * lime into green, iris pink into violet.
 */
const COLUMN_GROUP_ICON_GRADIENTS: Record<
  TintedColumnGroupTone,
  { bodyStops: readonly [string, string, string]; outline: string }
> = {
  blue: { bodyStops: ["#A7F3D0", "#2DD4BF", "#0EA5E9"], outline: "#0F5E73" },
  green: { bodyStops: ["#BBF7D0", "#4ADE80", "#16A34A"], outline: "#14532D" },
  iris: { bodyStops: ["#FBCFE8", "#C4B5FD", "#8B5CF6"], outline: "#4C1D95" },
};

/**
 * A column group's icon. Tinted tones draw the glyph's two duotone layers in
 * colour (body gradient + deep outline) with a faint drop shadow; `neutral`
 * draws it plain in the secondary ink. Decorative — the label names the group.
 */
export function ColumnGroupIcon({ icon: IconGlyph, tone }: { icon: Icon; tone: ColumnGroupTone }) {
  if (tone === "neutral") {
    return (
      <IconGlyph
        size={COLUMN_GROUP_ICON_SIZE}
        weight="duotone"
        aria-hidden="true"
        style={{ flex: "none", color: "var(--text-secondary)" }}
      />
    );
  }
  const gradient = COLUMN_GROUP_ICON_GRADIENTS[tone];
  /* One id per tone: every instance defines the same gradient, so whichever the
     browser resolves draws identically. */
  const gradientId = `dt-column-group-icon-${tone}`;
  const layerColors = {
    "--dt-column-group-icon-body": `url(#${gradientId})`,
    "--dt-column-group-icon-outline": gradient.outline,
  } as CSSProperties;
  return (
    <span className="dt-column-group-icon" aria-hidden="true">
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={gradient.bodyStops[0]} />
            <stop offset="0.5" stopColor={gradient.bodyStops[1]} />
            <stop offset="1" stopColor={gradient.bodyStops[2]} />
          </linearGradient>
        </defs>
      </svg>
      <IconGlyph size={COLUMN_GROUP_ICON_SIZE} weight="duotone" style={layerColors} />
    </span>
  );
}
