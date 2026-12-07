"use client";

/* DS port of the chat bubbles: the user's ask (supply-chain ChatPanel UserBubble; Allison AskMercerPanel's question
   bubble, rounded-br-sm) and the agent's answer under its name (ChatPanel AgentBubble; Baladna SterlingChat AgentBubble
   with its intro line). `streaming` shows the panel's typing dots before any text, then a caret while text arrives.
   Rich answers (markdown, chips, cards) go in as children, so a whole answer can travel as one `kind: "card"` message. */

import type { ReactNode } from "react";
import { AiStar } from "../../AiStar";
import { AgentNameLine, T, TYPE } from "./shared";

export interface AgentMessageBubbleProps {
  role: "user" | "agent";
  /** Plain text of the message. Children render under it (markdown, chips, cards). */
  text?: string;
  children?: ReactNode;
  /** The agent's name over its answer. */
  agentName?: string;
  /** Still arriving: dots while empty, a caret after the text. */
  streaming?: boolean;
  /** `chat` = the supply-chain panel (12px corners); `mercer` = Allison's tail corner. */
  variant?: "chat" | "mercer";
}

export function AgentTypingDots({ label = "Thinking" }: { label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <AiStar size={14} variant="small" className="shrink-0" />
      <span className="flex items-center gap-1" role="status" aria-label={label}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full"
            style={{ background: T.textMuted, animation: `chat-typing 1s ${i * 0.15}s infinite ease-in-out` }}
          />
        ))}
      </span>
    </div>
  );
}

export function AgentMessageBubble({ role, text, children, agentName = "Agent", streaming, variant = "chat" }: AgentMessageBubbleProps) {
  if (role === "user") {
    return (
      <div className="mb-3 flex justify-end">
        <div
          className={`max-w-[85%] px-3 py-2 ${variant === "mercer" ? "rounded-2xl rounded-br-sm" : "rounded-[12px]"}`}
          style={{ background: T.sunken, color: T.text, ...TYPE.body }}
        >
          {text}
          {children}
        </div>
      </div>
    );
  }
  const empty = !text && !children;
  return (
    <div className="flex flex-col gap-1">
      {streaming && empty ? (
        <AgentTypingDots />
      ) : (
        <>
          <AgentNameLine agentName={agentName} />
          {text && (
            <p className="m-0" style={{ ...TYPE.body, color: T.text }}>
              {text}
              {streaming && (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block align-[-2px]"
                  style={{ width: 2, height: 15, background: T.aiMark, animation: "chat-typing 1s infinite ease-in-out" }}
                />
              )}
            </p>
          )}
          {children && <div className="mt-1 flex flex-col gap-2">{children}</div>}
        </>
      )}
    </div>
  );
}
