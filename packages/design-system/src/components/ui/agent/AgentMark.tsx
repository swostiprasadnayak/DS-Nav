"use client";

/* The agent's mark and its name tag.

   AgentMark: the mark the chat panel drew in place of the portal's WebGL AgentMarble (supply-chain AgentMarble.tsx /
   AgentOrb.tsx): the agent's logo image, its mascot's face, or the AI star in an orb. It was private to AgentChatPanel
   (as AgentMarble); it is exported here, keyed by AgentKey, with sizes, and the orb's hex gradient now reads the
   --ai-* tokens so it follows dark mode. A logo that fails to load falls back to the orb.

   AgentNameTag: the agent's star (or logo) and name, as the totalenergies AgentTag and the transcript's name line write
   it. Given an `agent`, it reads that agent's `tint` from AGENT_PROFILES; with no agent, or one with no tint (Sawyer),
   it uses --ai-ink. The tint's body is mixed 55% toward --foreground for the text and 12% toward --card for the wash, so
   it reads on light and dark (all five tints are 5.7:1 or more on their wash, both themes). */

import { useEffect, useRef, useState } from "react";
import { AiStar } from "../AiStar";
import { GlobeMascot, type Mascot } from "./AgentMascot";
import { AGENT_PROFILES, type AgentKey } from "./agents";

export type AgentMarkSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Named sizes, in px. */
export const AGENT_MARK_SIZES: Record<AgentMarkSize, number> = { xs: 16, sm: 20, md: 24, lg: 32, xl: 48 };

export interface AgentMarkProps {
  /** Whose mark: draws that agent's logo (`brand/agents/<key>.png` under `logoBase`). */
  agent?: AgentKey;
  /** Where the app serves `brand/agents/*.png`. Default "/". */
  logoBase?: string;
  /** A logo URL. Wins over `agent` and `mascot`. */
  logoSrc?: string;
  /** Draws this mascot's face (when there is no `logoSrc`). */
  mascot?: Mascot | null;
  /** Where the mascot sprites are served. Default "/mascot". */
  mascotAssetBase?: string;
  /** A named size or px. Default "md" (24px). */
  size?: AgentMarkSize | number;
  /** Its accessible name. Default: none, hidden from screen readers (a name beside it says who it is). */
  label?: string;
  className?: string;
}

/** The orb: the AI star on the AI wash, for an agent with no logo or mascot (and when a logo fails to load). */
function AgentOrb({ size, label, className }: { size: number; label?: string; className?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-flex shrink-0 items-center justify-center${className ? ` ${className}` : ""}`}
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: "linear-gradient(105.93deg, var(--ai-surface-strong) 24.945%, var(--ai-surface) 67.273%, var(--card) 81.02%)",
        boxShadow: "0 0 2px color-mix(in oklab, var(--ai-ink) 23%, transparent), 0 .706px 1.413px color-mix(in oklab, var(--foreground) 5%, transparent)",
      }}
    >
      {/* 11.9px inside a 32px disc in the design file, kept as a ratio. */}
      <AiStar size={Math.round(size * 0.37)} variant="small" />
    </span>
  );
}

/** The agent's mark: its logo, its mascot's face, or the AI star in an orb. */
export function AgentMark({ agent, logoBase = "/", logoSrc, mascot = null, mascotAssetBase, size = "md", label, className }: AgentMarkProps) {
  const px = typeof size === "number" ? size : AGENT_MARK_SIZES[size];
  const fromAgent = agent && !mascot ? `${logoBase.replace(/\/+$/, "")}/${AGENT_PROFILES[agent].logo}` : undefined;
  const src = logoSrc ?? fromAgent;
  /* The src that failed to load; a new src tries again. */
  const [failed, setFailed] = useState<string | null>(null);
  /* Server-rendered, the image can fail before React hydrates and onError is never heard: check it once mounted. */
  const img = useRef<HTMLImageElement | null>(null);
  useEffect(() => {
    const el = img.current;
    if (src && el && el.complete && el.naturalWidth === 0) setFailed(src);
  }, [src]);
  if (src && failed !== src)
    return (
      // eslint-disable-next-line @next/next/no-img-element -- a small static mark
      <img
        ref={img}
        src={src}
        alt={label ?? ""}
        aria-hidden={label ? undefined : true}
        width={px}
        height={px}
        onError={() => setFailed(src)}
        className={className}
        style={{ width: px, height: px, objectFit: "contain", flexShrink: 0, display: "inline-block" }}
      />
    );
  if (mascot && !logoSrc) return <GlobeMascot mascot={mascot} size={px} assetBase={mascotAssetBase} alt={label} className={className} />;
  return <AgentOrb size={px} label={label} className={className} />;
}

export interface AgentNameTagProps {
  /** Whose tag: its name and its tint (from AGENT_PROFILES). Without it the tag uses the AI ink. */
  agent?: AgentKey;
  /** The name shown. Default: the agent's name. Needed when there is no `agent`. */
  name?: string;
  /** What sits before the name: the AI star (default), the agent's logo (`AgentMark`), or nothing. */
  mark?: "star" | "logo" | "none";
  /** With `mark="logo"`: where the app serves `brand/agents/*.png`. Default "/". */
  logoBase?: string;
  /** `pill` (default): a small inline tag on a wash. `plain`: the name line over an answer, a row with no wash. */
  appearance?: "pill" | "plain";
  className?: string;
}

/** The agent's colours for a tag: its tint mixed for text and wash, or the AI ink and surface. */
function tagColours(agent?: AgentKey) {
  const tint = agent ? AGENT_PROFILES[agent].tint : undefined;
  if (!tint) return { fg: "var(--ai-ink)", bg: "var(--ai-surface)" };
  return { fg: `color-mix(in oklab, ${tint.body} 55%, var(--foreground))`, bg: `color-mix(in oklab, ${tint.body} 12%, var(--card))` };
}

/** The agent's name with its star or logo: a small tag in the agent's colour. */
export function AgentNameTag({ agent, name, mark = "star", logoBase, appearance = "pill", className = "" }: AgentNameTagProps) {
  const shown = name ?? (agent ? AGENT_PROFILES[agent].name : "Agent");
  const { fg, bg } = tagColours(agent);
  const pill = appearance === "pill";
  return (
    <span
      className={`${pill ? "inline-flex rounded-full px-2" : "flex"} min-w-0 max-w-full items-center gap-1 whitespace-nowrap ${className}`.trim()}
      style={{ fontSize: 12, lineHeight: "18px", fontWeight: 500, color: fg, ...(pill ? { background: bg, height: 20 } : null) }}
    >
      {mark === "star" && <AiStar size={12} variant="small" className="shrink-0" />}
      {mark === "logo" && <AgentMark agent={agent} logoBase={logoBase} size={14} />}
      <span className="min-w-0 truncate">{shown}</span>
    </span>
  );
}

/** The agent's name over its answer (the transcript cards' name line): the plain tag, star and name in the AI ink. */
export function AgentNameLine({ agentName }: { agentName: string }) {
  return <AgentNameTag name={agentName} appearance="plain" />;
}
