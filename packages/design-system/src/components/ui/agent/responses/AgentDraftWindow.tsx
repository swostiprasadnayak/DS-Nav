"use client";

/**
 * DS port of the supply-chain portal's SuggestionModal (demo @ ff3f33c, src/components/chat/SuggestionModal.tsx) and the
 * draft side of ContactModal: the window an agent's drafted message opens in. Titled by the prompt ("Chase a supplier"),
 * the party and reference as chips, the draft in an editable field, the AI line in the footer ("{agent} drafted this from
 * the record… Edit before sending."), Cancel and Send; once sent, a green confirmation. A read answer (`answer`) shows the
 * note and its rows instead, with Close only. The portal's store, record lookups and call mode stay in the portal.
 */
import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { Dialog } from "../../../Dialog";
import { Button } from "../../../Button";
import { AiStar } from "../../AiStar";
import { T, TYPE } from "./shared";

export interface AgentDraftWindowProps {
  open: boolean;
  onClose: () => void;
  /** The prompt that opened it, e.g. "Chase a supplier". */
  title: string;
  agentName: string;
  /** The party written to and the record, shown as the subtitle and as chips. */
  party?: string;
  reference?: string;
  /** The agent's draft (editable). */
  draft?: string;
  /** Called with the final text on Send. */
  onSend?: (text: string) => void;
  /** A read answer instead of a draft: the note and its rows. */
  answer?: { note: string; rows: { label: string; text: string }[] };
  /** The footer line while drafting. Default: "{agent} drafted this from the record and the last two chases. Edit before sending." */
  draftedLine?: string;
}

export function AgentDraftWindow({ open, onClose, title, agentName, party, reference, draft = "", onSend, answer, draftedLine }: AgentDraftWindowProps) {
  const [text, setText] = useState(draft);
  const [sent, setSent] = useState(false);
  const subtitle = party && reference ? `${party} · ${reference}` : agentName;
  const aiLine = (s: string) => (
    <span className="flex items-center" style={{ ...TYPE.label, gap: 6, color: T.textSecondary }}>
      <AiStar size={14} variant="small" />
      {s}
    </span>
  );
  if (answer)
    return (
      <Dialog open={open} onClose={onClose} title={title} subtitle={subtitle} size="md" showCloseButton footerAlign="between"
        footer={<>{aiLine(`${agentName} read this off the record — nothing here has been sent.`)}<Button variant="outline" size="md" onClick={onClose}>Close</Button></>}>
        <div className="flex flex-col gap-4">
          <p style={{ ...TYPE.body, color: T.text }}>{answer.note}</p>
          <div className="flex flex-col gap-3">
            {answer.rows.map((r) => (
              <div key={r.label + r.text} className="flex items-start gap-3">
                <span className="shrink-0" style={{ ...TYPE.label, width: 108, color: T.textSecondary }}>{r.label}</span>
                <span style={{ ...TYPE.body, color: T.text }}>{r.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Dialog>
    );
  return (
    <Dialog open={open} onClose={onClose} title={title} subtitle={subtitle} size="lg" showCloseButton footerAlign="between"
      footer={
        <>
          {aiLine(sent ? `Sent — ${agentName} will log the reply against the record.` : draftedLine ?? `${agentName} drafted this from the record and the last two chases. Edit before sending.`)}
          <span className="flex items-center" style={{ gap: 8 }}>
            <Button variant="outline" size="md" onClick={onClose}>{sent ? "Close" : "Cancel"}</Button>
            {!sent && <Button variant="primary" size="md" onClick={() => { setSent(true); onSend?.(text); }}>Send</Button>}
          </span>
        </>
      }>
      <div className="flex flex-col gap-4">
        {(party || reference) && (
          <div className="flex flex-wrap items-center gap-2">
            {[party, reference].filter(Boolean).map((c) => (
              <span key={c} className="inline-flex items-center rounded-full px-2" style={{ ...TYPE.label, height: 22, color: T.text, background: T.sunken, border: `1px solid ${T.border}` }}>{c}</span>
            ))}
          </div>
        )}
        {sent ? (
          <div className="flex items-start gap-2 rounded-[10px] px-4 py-3" style={{ background: "var(--ds-bg-success-subtle, color-mix(in oklab, var(--success, #16a34a) 14%, var(--card)))" }}>
            <CheckCircle size={16} weight="duotone" className="mt-[2px] shrink-0" style={{ color: "var(--ds-icon-success, var(--success, #16a34a))" }} />
            <span style={{ ...TYPE.body, color: T.text }}>Sent to {party ?? "the recipient"}.</span>
          </div>
        ) : (
          <textarea aria-label="Draft" value={text} onChange={(e) => setText(e.target.value)} rows={12}
            className="w-full resize-y rounded-[10px] px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-iris-400)]"
            style={{ ...TYPE.body, color: T.text, background: T.surface, border: `1px solid ${T.border}` }} />
        )}
      </div>
    </Dialog>
  );
}
