"use client";

import * as React from "react";
import { ChatsCircle } from "@phosphor-icons/react";
import { cn } from "../../../utils/cn";
import { AgentMascot } from "./AgentMascot";

export interface AgentRailProps {
  /** The agent's name, written vertically under its mark. */
  agentName: string;
  /** Opens the agent's chat. The whole strip opens it; the chat button is the keyboard's way in. */
  onOpen: () => void;
  /** The agent's mark: a mascot image. Omit for the AI star. */
  mascotSrc?: string;
  /** A custom mark in place of the mascot (e.g. a logo). Wins over `mascotSrc`. */
  logo?: React.ReactNode;
  /** Marks the chat button pressed while the panel is open. Default false. */
  isOpen?: boolean;
  /** Accessible name of the chat button. Default `"Open {agentName}"`. */
  openLabel?: string;
  /** Disables the strip and its button. Default false. */
  isDisabled?: boolean;
  className?: string;
}

/**
 * The slim right rail an agent's chat folds into: its mark and vertical name, then a chat button.
 * 48px wide, the full height of its container, a hairline on its left edge.
 */
export function AgentRail({
  agentName,
  onOpen,
  mascotSrc,
  logo,
  isOpen = false,
  openLabel,
  isDisabled = false,
  className,
}: AgentRailProps) {
  const label = openLabel ?? `Open ${agentName}`;
  return (
    <div
      onClick={isDisabled ? undefined : onOpen}
      className={cn(
        "ds-agent-rail group/rail flex h-full w-12 shrink-0 flex-col items-center gap-1 border-l border-[var(--border-default)] bg-[var(--surface-base)] py-3 transition-colors",
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-[var(--surface-hover)]",
        className,
      )}
    >
      <span className="flex flex-col items-center gap-1.5 px-1 py-2" aria-hidden="true">
        {logo ?? <AgentMascot src={mascotSrc} size={26} />}
        <span
          className="max-h-[160px] overflow-hidden text-ellipsis whitespace-nowrap text-[12px] font-medium tracking-[0.02em] text-[var(--text-primary)]"
          style={{ writingMode: "vertical-rl" }}
        >
          {agentName}
        </span>
      </span>
      <button
        type="button"
        disabled={isDisabled}
        aria-label={label}
        aria-pressed={isOpen}
        title={label}
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="mt-2 flex size-9 cursor-pointer items-center justify-center rounded-[8px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] disabled:cursor-not-allowed"
      >
        <ChatsCircle size={20} weight="bold" />
      </button>
    </div>
  );
}
