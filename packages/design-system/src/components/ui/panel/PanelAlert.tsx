"use client";

import type { ReactNode } from "react";
import { CheckCircle, Info, Warning, Package } from "@phosphor-icons/react";

/* Fills and icon colours are DS tokens, so the alert follows the .dark class. The washes are the pill
   backgrounds (info, warning, neutral) and the color-mix surfaces (success, danger), all defined light and dark. */
const alertStyles = {
  danger:    { bg: "var(--surface-danger-alt)", iconColor: "var(--destructive)" },
  warning:   { bg: "var(--pill-warning-bg)", iconColor: "var(--warning)" },
  info:      { bg: "var(--pill-info-bg)", iconColor: "var(--info)" },
  success:   { bg: "var(--surface-success-alt)", iconColor: "var(--success)" },
  cancelled: { bg: "var(--surface-danger-alt)", iconColor: "var(--destructive)" },
  neutral:   { bg: "var(--pill-neutral-bg)", iconColor: "var(--text-secondary)" },
};

export type PanelAlertType = "danger" | "warning" | "info" | "success" | "cancelled" | "neutral";

export interface PanelAlertProps {
  /** Tone: drives the fill and the icon. `neutral` is a calm grey note. */
  type: PanelAlertType;
  title: string;
  /** Line under the title. Omit for a one-line bar ("Approved"). */
  description?: string;
  boldText?: string;
  /** A control at the end of the bar, e.g. an outline sm Button "Undo" or "Reopen". */
  action?: ReactNode;
}

/** Wraps the alert's body with the action at its end; without an action the body is returned as is. */
function withAction(body: ReactNode, action: ReactNode, className: string, bg: string) {
  if (action == null) return body;
  return (
    <div className={`flex items-center gap-3 rounded-[12px] ${className}`} style={{ background: bg }}>
      <div className="min-w-0 flex-1">{body}</div>
      <div className="flex shrink-0 items-center gap-2">{action}</div>
    </div>
  );
}

export function PanelAlert({ type, title, description, boldText, action }: PanelAlertProps) {
  const style = alertStyles[type] ?? alertStyles.info;
  const hasAction = action != null;

  if (type === "cancelled") {
    const body = (
      <div
        className={hasAction ? "flex flex-col gap-1" : "flex flex-col gap-1 rounded-[12px] px-4 py-2"}
        style={hasAction ? undefined : { background: style.bg }}
      >
        <div className="flex items-start gap-2">
          <div className="py-1 shrink-0">
            <Package size={14} weight="duotone" style={{ color: style.iconColor }} />
          </div>
          <span className="text-[14px] font-semibold leading-[1.5] text-[var(--text-primary)]">{title}</span>
        </div>
        {description && <p className="text-[14px] text-[var(--text-primary)] leading-[1.5]">{description}</p>}
      </div>
    );
    return withAction(body, action, "px-4 py-2", style.bg);
  }

  const Icon = type === "success" ? CheckCircle : type === "neutral" ? Info : Warning;
  const body = (
    <div
      className={hasAction ? "flex flex-col gap-1.5" : "flex flex-col gap-1.5 rounded-[12px] px-4 py-3"}
      style={hasAction ? undefined : { background: style.bg }}
    >
      {/* Title row */}
      <div className="flex items-center gap-2">
        <div className="flex items-center shrink-0">
          <Icon size={14} weight="duotone" style={{ color: style.iconColor }} />
        </div>
        <span className="text-[14px] font-semibold leading-[1.3] text-[var(--text-primary)]">{title}</span>
      </div>
      {/* Description */}
      {description && <p className="text-[13px] text-[var(--text-secondary)] leading-[1.4]">{description}</p>}
      {/* Legacy boldText */}
      {boldText && (
        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.4]">
          <span className="font-medium">{boldText}</span>
        </p>
      )}
    </div>
  );
  return withAction(body, action, "px-4 py-3", style.bg);
}
