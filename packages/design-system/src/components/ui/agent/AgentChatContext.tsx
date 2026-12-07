"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * DS port of the portal's ChatPanelContext: whether the agent's chat is open, where it sits (docked right / left or
 * floating), and the title of a conversation waiting in it. The portal's provider also carried the claim, task, watch,
 * override, build, change-log and review flows and read the route and company; those are portal data and are left out.
 * The ported ChatPanel, rail and FloatingAtlas read this exactly as they read the portal's context.
 */

/** What the chat was opened about (a record and who it is with). */
export interface ChatSubject {
  ref: string;
  party: string;
  partyOwn: boolean;
}

/** Docked on the right, docked on the left (beside the navigation), or floating where it is dragged. */
export type ChatLayout = "right" | "left" | "float";

export interface AgentChatContextValue {
  open: boolean;
  /** Whether the panel should play its slide when it next appears (only after someone moved it). */
  animate: boolean;
  subject: ChatSubject | null;
  openChat: (subject?: ChatSubject) => void;
  closeChat: () => void;
  layout: ChatLayout;
  setLayout: (next: ChatLayout) => void;
  /** The first line of the conversation waiting in the chat, or null. */
  threadTitle: string | null;
  reportThread: (title: string | null) => void;
}

const ChatPanelContext = createContext<AgentChatContextValue | null>(null);

export interface AgentChatProviderProps {
  children: ReactNode;
  /** Open on mount. Default false (collapsed to the rail, as the portal arrives). */
  defaultOpen?: boolean;
  /** Where it opens. Default `'right'`. */
  defaultLayout?: ChatLayout;
  /** Called whenever it opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Called whenever the layout changes. */
  onLayoutChange?: (layout: ChatLayout) => void;
}

/** Holds the chat's open state and layout for AgentChatPanel, AgentRail and FloatingAtlas. */
export function AgentChatProvider({ children, defaultOpen = false, defaultLayout = "right", onOpenChange, onLayoutChange }: AgentChatProviderProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [animate, setAnimate] = useState(false);
  const [subject, setSubject] = useState<ChatSubject | null>(null);
  const [layout, setLayoutState] = useState<ChatLayout>(defaultLayout);
  const [threadTitle, setThreadTitle] = useState<string | null>(null);

  const openChat = useCallback(
    (s?: ChatSubject) => {
      setSubject(s ?? null);
      setAnimate(true);
      setOpen(true);
      onOpenChange?.(true);
    },
    [onOpenChange],
  );
  const closeChat = useCallback(() => {
    setAnimate(true);
    setOpen(false);
    onOpenChange?.(false);
  }, [onOpenChange]);
  const setLayout = useCallback(
    (next: ChatLayout) => {
      setLayoutState(next);
      onLayoutChange?.(next);
    },
    [onLayoutChange],
  );
  const reportThread = useCallback((t: string | null) => setThreadTitle(t), []);

  const value = useMemo(
    () => ({ open, animate, subject, openChat, closeChat, layout, setLayout, threadTitle, reportThread }),
    [open, animate, subject, openChat, closeChat, layout, setLayout, threadTitle, reportThread],
  );
  return <ChatPanelContext.Provider value={value}>{children}</ChatPanelContext.Provider>;
}

export function useChatPanel(): AgentChatContextValue {
  const ctx = useContext(ChatPanelContext);
  if (!ctx) throw new Error("useChatPanel must be used inside an AgentChatProvider");
  return ctx;
}

/** The chat state, for app code (open it from a button, read the layout). */
export const useAgentChat = useChatPanel;
