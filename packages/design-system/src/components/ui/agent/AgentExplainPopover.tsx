"use client";

import * as React from "react";
import { ChatText, X } from "@phosphor-icons/react";
import { Button } from "../../Button";
import { AiStar } from "../AiStar";
import { Popover, type PopoverTriggerProps } from "../Popover";

export interface AgentExplainPopoverProps {
  /** The agent's name: the callout's heading and "Ask {agentName} a follow-up". */
  agentName: string;
  /** The explanation. */
  text?: React.ReactNode;
  /** The agent is still working: "Looking at {subject}" with three dots in place of the text. Default false. */
  isThinking?: boolean;
  /** What is being explained, for the thinking line and the dialog's name. */
  subject?: string;
  /** Called by "Ask {agentName} a follow-up" (the callout then closes). Omit to hide the action. */
  onFollowUp?: () => void;
  /** Controlled open state. Omit to let the popover manage it. */
  open?: boolean;
  /** Called with the next open state (the trigger, the close button, Escape, a click outside). */
  onOpenChange?: (open: boolean) => void;
  /** A custom trigger. Spread `triggerProps` onto your button. Default: an outline "Explain" button with the AI star. */
  trigger?: (props: PopoverTriggerProps) => React.ReactNode;
  /** Label of the default trigger. Default `"Explain"`. */
  triggerLabel?: string;
  /** Callout alignment to the trigger. Default `'start'`. */
  align?: "start" | "end";
  /** Callout width in px. Default 272. */
  width?: number;
  className?: string;
}

/**
 * The agent's short answer to "what is this?", in a dark callout under an Explain button: its name, the
 * explanation (or a thinking line), a close button, and one way on, a follow-up in the chat. Built on Popover,
 * so Escape and a click outside close it and focus returns to the trigger.
 */
export function AgentExplainPopover({
  agentName,
  text,
  isThinking = false,
  subject,
  onFollowUp,
  open,
  onOpenChange,
  trigger,
  triggerLabel = "Explain",
  align = "start",
  width = 272,
  className,
}: AgentExplainPopoverProps) {
  return (
    <Popover
      open={open}
      onOpenChange={onOpenChange}
      align={align}
      width={width}
      minWidth={0}
      radius={16}
      padding={0}
      borderColor="transparent"
      shadow="dropdown"
      enterAnimation="fade-up"
      label={subject ? `${agentName} explains ${subject}` : `${agentName} explains`}
      className={className}
      panelClassName="ds-agent-explain bg-[var(--surface-inverse)] text-[var(--surface-inverse-foreground)]"
      trigger={
        trigger ??
        (({ triggerProps }) => (
          <Button variant="outline" size="sm" iconLeft={<AiStar size={14} />} {...triggerProps}>
            {triggerLabel}
          </Button>
        ))
      }
    >
      {({ close }) => (
        <div className="px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[12px] font-medium">
              <AiStar size={14} />
              {agentName}
            </span>
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="ds-agent-explain-btn -mr-1 grid size-6 place-items-center rounded-[8px] opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              <X size={14} weight="bold" />
            </button>
          </div>
          {isThinking ? (
            <p className="mt-1.5 flex items-center gap-2 text-[13.5px] font-medium leading-[1.45]" role="status">
              {subject ? `Looking at ${subject}` : "Looking"}
              <span className="flex items-center gap-1" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="ds-agent-typing-dot size-1.5 rounded-full bg-current opacity-60" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </span>
            </p>
          ) : (
            <>
              <div className="mt-1.5 break-words text-[13.5px] font-medium leading-[1.45]">{text}</div>
              {onFollowUp && (
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onFollowUp();
                  }}
                  className="ds-agent-explain-btn ds-agent-explain-followup mt-2.5 flex min-h-[36px] w-full items-center gap-2 rounded-[12px] px-3 py-1.5 text-left text-[12.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                >
                  <ChatText size={14} className="shrink-0" />
                  Ask {agentName} a follow-up
                </button>
              )}
            </>
          )}
        </div>
      )}
    </Popover>
  );
}
