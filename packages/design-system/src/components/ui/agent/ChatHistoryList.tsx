"use client";

import { formatRelativeTime } from "../../table-cell-utils";
import { ChatCircleText, ClockCounterClockwise } from "@phosphor-icons/react";

/**
 * An earlier conversation, by what it was about (Ashish, 28 Nov: "option to allow expand the existing chat or open any
 * previous chat history"). ChatPanel keeps the conversations themselves.
 */
export interface ChatThreadInfo {
  id: number;
  /** Its first line: the question that started it. */
  title: string;
  /** When it was put away (epoch ms). */
  at: number;
  /** The page it was had on: reopening it goes back there. */
  path: string;
  /** DS port: the page's name, shown as ", on {pageLabel}" (the portal looked it up from its navigation). */
  pageLabel?: string;
}

const ROW =
  "flex w-full items-start gap-2 rounded-[8px] px-2 py-1.5 text-left transition-colors hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-iris-400)]";

/**
 * The chat history, opened from the Chat history button in the chat header's options menu (Ashish, 28 Nov: "move
 * history in options", then "keep button for chat history"): the earlier conversations, newest first, each reopened
 * with a click, and what the agent has done on this seat under them. The menu gives it its heading and a way back.
 *
 * The chats live in the panel for as long as the page is loaded: their cards carry live actions, which storage cannot
 * hold, so a reload starts the list again. The list says so rather than letting itself empty unexplained.
 */
export function ChatHistoryList({
  threads,
  onPick,
  onRecentActivity,
}: {
  threads: ChatThreadInfo[];
  onPick: (id: number) => void;
  onRecentActivity?: () => void;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      {threads.length === 0 ? (
        <p className="px-2 pb-1.5 pt-1 text-[13px] text-[var(--text-secondary)]">
          None yet. A chat you close, or replace with New, is kept here.
        </p>
      ) : (
        <ul className="hide-scrollbar flex max-h-[220px] flex-col gap-0.5 overflow-y-auto">
          {threads.map((t) => {
            const where = t.pageLabel;
            return (
              <li key={t.id}>
                <button type="button" className={ROW} onClick={() => onPick(t.id)}>
                  <ChatCircleText size={16} className="mt-0.5 shrink-0 text-[var(--text-secondary)]" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-[var(--text-primary)]">{t.title}</span>
                    <span className="block truncate text-[12px] text-[var(--text-secondary)]">
                      {formatRelativeTime(t.at)}
                      {where ? `, on ${where}` : ""}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {onRecentActivity && (
        <button type="button" className={`${ROW} items-center`} onClick={onRecentActivity}>
          <ClockCounterClockwise size={16} className="shrink-0 text-[var(--text-secondary)]" />
          <span className="text-[13px] text-[var(--text-primary)]">Recent activity on this seat</span>
        </button>
      )}
      <p className="px-2 pb-1 pt-1 text-[11px] text-[var(--text-secondary)]">Kept until the page is reloaded.</p>
    </div>
  );
}
