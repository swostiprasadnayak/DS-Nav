"use client";

/* The agent's thread: the trail behind a decision — emails in and out, and the calls the agent placed — newest first,
   each with what it is cited as. A thin wrapper over MessageThread with `tone="agent"`, so the agent's own mail and
   calls carry the AI tint. Every MessageThread option passes through: `groupBySubject`, note entries, and `compose`
   for a reply or note box (or pass a drafted reply to AgentMessageCard variant="draft"). */

import { MessageThread, type MessageThreadEntry, type MessageThreadProps } from "../../MessageThread";

/** An email or a call in the agent's thread. Notes and the other optional fields come from MessageThreadEntry. */
export interface AgentThreadEntry extends MessageThreadEntry {
  kind: "email" | "call";
  outbound: boolean;
  to: string;
  subject: string;
}

export interface AgentEmailThreadProps extends Omit<MessageThreadProps, "tone"> {
  /** AgentThreadEntry items, plus notes (`kind: "note"`) if you add them. */
  entries: MessageThreadEntry[];
}

export function AgentEmailThread(props: AgentEmailThreadProps) {
  return <MessageThread {...props} tone="agent" />;
}
