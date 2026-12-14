"use client";

import * as React from "react";
import { cn } from "../../utils/cn";

/**
 * How a picked card is drawn.
 *   neutral — the dark primary ring and the grey accent fill, as `Radio card`.
 *   ai      — the AI ink and surface, only for options an agent put forward.
 */
export type RadioCardTone = "neutral" | "ai";

/** One option in a `RadioCardGroup`. */
export interface RadioCardOption {
  /** Stored key, passed to `onChange`. */
  value: string;
  /** The option in a few words. */
  label: string;
  /** What picking it does or costs, under the label. */
  detail?: React.ReactNode;
  /** Beside the label: a Pill, the AiStar for the agent's pick. */
  badge?: React.ReactNode;
  /** The option shows but can't be picked. */
  disabled?: boolean;
}

/** Picked-card colours per tone: ring, fill, the filled circle. */
const TONE_COLORS: Readonly<Record<RadioCardTone, { border: string; background: string; dot: string }>> = {
  neutral: { border: "var(--primary)", background: "var(--accent)", dot: "var(--primary)" },
  ai: { border: "var(--ai-ink)", background: "var(--ai-surface)", dot: "var(--ai-ink)" },
};

/** Radio circle size and the hole in a picked one (px), as `Radio`. */
const DOT_SIZE = 16;
const DOT_HOLE_SIZE = 6;
/** Gap between cards (px). */
const CARD_GAP = 8;
/** Most cards in a row: past three the details wrap and stop being comparable. */
const MAX_COLUMNS = 3;

/* ─────────────────────────────────────────────
 *  Radio indicator (SVG circle)
 * ───────────────────────────────────────────── */
function RadioDot({ checked, color }: { checked: boolean; color: string }) {
  const center = DOT_SIZE / 2;
  return (
    <svg width={DOT_SIZE} height={DOT_SIZE} viewBox={`0 0 ${DOT_SIZE} ${DOT_SIZE}`} className="shrink-0" aria-hidden="true">
      {checked ? (
        <>
          <circle cx={center} cy={center} r={center} fill={color} />
          <circle cx={center} cy={center} r={DOT_HOLE_SIZE / 2} fill="var(--background)" />
        </>
      ) : (
        <circle cx={center} cy={center} r={center - 0.75} fill="none" stroke="var(--border-strong)" strokeWidth={1.5} />
      )}
    </svg>
  );
}

/* ─────────────────────────────────────────────
 *  RadioCard — one card in the group
 * ───────────────────────────────────────────── */
interface RadioCardProps {
  option: RadioCardOption;
  checked: boolean;
  isTabStop: boolean;
  disabled: boolean;
  tone: RadioCardTone;
  hasError: boolean;
  onSelect: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
}

const RadioCard = React.forwardRef<HTMLButtonElement, RadioCardProps>(
  ({ option, checked, isTabStop, disabled, tone, hasError, onSelect, onKeyDown }, ref) => {
    const colors = TONE_COLORS[tone];
    const hasDetail = option.detail != null && option.detail !== "";
    return (
      <button
        ref={ref}
        type="button"
        role="radio"
        aria-checked={checked}
        disabled={disabled}
        tabIndex={isTabStop ? 0 : -1}
        onClick={onSelect}
        onKeyDown={onKeyDown}
        className={cn(
          "flex w-full min-w-0 gap-2 rounded-[12px] border px-3 py-2 text-left transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          hasDetail ? "items-start" : "items-center",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
          !checked && "bg-background",
          !checked && !disabled && "hover:bg-accent/40",
        )}
        style={{
          borderColor: hasError ? "var(--destructive)" : checked ? colors.border : "var(--border)",
          ...(checked ? { background: colors.background } : null),
        }}
      >
        <span className={cn("flex shrink-0 items-center", hasDetail && "py-0.5")}>
          <RadioDot checked={checked} color={colors.dot} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium leading-5 text-foreground">{option.label}</span>
            {option.badge}
          </span>
          {hasDetail && (
            <span className="mt-1 text-xs leading-normal text-muted-foreground">{option.detail}</span>
          )}
        </span>
      </button>
    );
  },
);
RadioCard.displayName = "RadioCard";

/* ─────────────────────────────────────────────
 *  RadioCardGroup — pick one of a few cards
 * ───────────────────────────────────────────── */
export interface RadioCardGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "role"> {
  /** The question the cards answer ("Ship by"). Names the group; shown over it unless `isLabelHidden`. */
  label: string;
  /** Keep the label for screen readers only, where a heading nearby already asks the question. Default false. */
  isLabelHidden?: boolean;
  /** Two to five options. None: nothing renders. */
  options: readonly RadioCardOption[];
  /** The picked option's `value`, or null for none yet. */
  value: string | null;
  /** Called with the option picked by a click, Space, or an arrow key. */
  onChange: (value: string) => void;
  /** Cards per row, 1 to 3. Default 1 (stacked). */
  columns?: 1 | 2 | 3;
  /** Picked-card colours. `ai` only for options an agent put forward. Default `'neutral'`. */
  tone?: RadioCardTone;
  /** Every card shows but none can be picked. Default false. */
  disabled?: boolean;
  /** A message (shown under the cards) or `true` for the red edge alone. */
  error?: string | boolean;
}

/**
 * Pick one of a few options shown as cards, each with a line on what it does.
 * A `radiogroup` of `radio` buttons with one tab stop: Tab lands on the picked
 * card (or the first), arrow keys move and pick, wrapping and skipping
 * disabled cards. Controlled: hold `value` and update it in `onChange`.
 */
export function RadioCardGroup({
  label,
  isLabelHidden = false,
  options,
  value,
  onChange,
  columns = 1,
  tone = "neutral",
  disabled = false,
  error,
  className,
  style,
  ...props
}: RadioCardGroupProps) {
  const id = React.useId();
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  const cardRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const hasError = Boolean(error);
  const errorMessage = typeof error === "string" && error !== "" ? error : undefined;
  const isEnabled = (index: number) => !disabled && !options[index]?.disabled;
  const checkedIndex = options.findIndex((option) => option.value === value);
  /* The one card Tab reaches: the picked one, else the first that can be picked. */
  const tabStopIndex =
    checkedIndex >= 0 && isEnabled(checkedIndex)
      ? checkedIndex
      : options.findIndex((_, index) => isEnabled(index));

  if (options.length === 0) return null;

  const moveTo = (from: number, step: 1 | -1) => {
    for (let offset = 1; offset <= options.length; offset++) {
      const next = (from + step * offset + options.length) % options.length;
      if (isEnabled(next)) return next;
    }
    return from;
  };
  const pick = (index: number) => {
    cardRefs.current[index]?.focus();
    if (options[index].value !== value) onChange(options[index].value);
  };
  const handleKeyDown = (index: number) => (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = moveTo(index, 1);
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = moveTo(index, -1);
    else if (event.key === "Home") next = moveTo(options.length - 1, 1);
    else if (event.key === "End") next = moveTo(0, -1);
    if (next == null) return;
    event.preventDefault();
    pick(next);
  };

  const columnCount = Math.max(1, Math.min(columns, MAX_COLUMNS, options.length));

  return (
    <div className={cn("flex flex-col", className)} style={{ gap: 4, ...style }} {...props}>
      <span id={labelId} className={cn("ds-form-field__label", isLabelHidden && "sr-only")}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-disabled={disabled || undefined}
        aria-invalid={hasError || undefined}
        aria-describedby={errorMessage ? errorId : undefined}
        className="grid"
        style={{ gap: CARD_GAP, gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
      >
        {options.map((option, index) => (
          <RadioCard
            key={option.value}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            option={option}
            checked={index === checkedIndex}
            isTabStop={index === tabStopIndex}
            disabled={!isEnabled(index)}
            tone={tone}
            hasError={hasError}
            onSelect={() => pick(index)}
            onKeyDown={handleKeyDown(index)}
          />
        ))}
      </div>
      {errorMessage && (
        <span id={errorId} className="text-xs text-destructive">
          {errorMessage}
        </span>
      )}
    </div>
  );
}
