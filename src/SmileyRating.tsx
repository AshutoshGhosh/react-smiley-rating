import * as React from "react";
import { FACES } from "./faces";
import { SmileyFace } from "./SmileyFace";

/** Narrows any input down to a valid face level (1-5 integer), or null. */
function toValidLevel(v: number | null | undefined): number | null {
  if (v == null || !Number.isInteger(v) || v < 1 || v > 5) return null;
  return v;
}

export interface SmileyRatingProps {
  /** Controlled value: 1-5, or null for no selection. */
  value?: number | null;
  /** Uncontrolled initial value. Ignored if `value` is passed. */
  defaultValue?: number | null;
  /** Fires with the new level (1-5) whenever the user picks a face. */
  onChange?: (value: number) => void;
  /** Disables interaction and dims the whole control. */
  disabled?: boolean;
  /** Renders the faces but blocks changing the value (e.g. showing past feedback). */
  readOnly?: boolean;
  /** Face diameter in pixels. Default 40. */
  size?: number;
  /** Gap between faces in pixels. Default size / 4. */
  gap?: number;
  /** Custom labels for the 5 levels, sad → happy. Defaults to CSAT wording. */
  labels?: [string, string, string, string, string];
  /** Shows the label of the hovered/selected face below the row. */
  showLabel?: boolean;
  /** `name` for the hidden radio inputs, useful inside a plain <form>. */
  name?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A 5-face smiley rating control (sad → happy). Every face is grey until
 * the user hovers or picks it — then that face (and only that face) turns
 * colorful, the way a CSAT/NPS feedback widget usually looks.
 *
 * Uncontrolled:
 *   <SmileyRating onChange={(v) => console.log(v)} />
 *
 * Controlled:
 *   <SmileyRating value={rating} onChange={setRating} />
 */
export function SmileyRating({
  value,
  defaultValue = null,
  onChange,
  disabled = false,
  readOnly = false,
  size = 40,
  gap,
  labels,
  showLabel = false,
  name,
  className,
  style,
}: SmileyRatingProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = React.useState<number | null>(
    toValidLevel(defaultValue)
  );
  const [hovered, setHovered] = React.useState<number | null>(null);
  const groupRef = React.useRef<HTMLDivElement>(null);

  // Any out-of-range or non-integer value (e.g. 0, 6, NaN, 2.5) is treated as
  // "nothing selected" rather than silently matching no face and leaving the
  // whole group unreachable by keyboard.
  const current = toValidLevel(isControlled ? value ?? null : internalValue);
  const locked = disabled || readOnly;
  const gapPx = gap ?? Math.round(size / 4);

  function commit(level: number) {
    if (locked) return;
    if (!isControlled) setInternalValue(level);
    onChange?.(level);
  }

  function focusFace(level: number) {
    const el = groupRef.current?.querySelector<HTMLButtonElement>(`[data-level="${level}"]`);
    el?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, level: number) {
    if (locked) return;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        if (level < 5) focusFace(level + 1);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        if (level > 1) focusFace(level - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        commit(level);
        break;
    }
  }

  const activeLevel = hovered ?? current;
  const activeLabel =
    activeLevel != null ? labels?.[activeLevel - 1] ?? FACES[activeLevel - 1].label : null;
  // One face must always be reachable by Tab, even with nothing selected yet.
  const tabbableLevel = current ?? 1;

  return (
    <div
      className={className}
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", ...style }}
    >
      <div
        ref={groupRef}
        role="radiogroup"
        aria-label="Rating"
        aria-disabled={disabled || undefined}
        style={{
          display: "inline-flex",
          gap: gapPx,
          opacity: disabled ? 0.45 : 1,
          cursor: locked ? "default" : "pointer",
        }}
        onMouseLeave={() => setHovered(null)}
      >
        {FACES.map((face) => {
          const isSelected = current === face.level;
          const isActive = (hovered ?? current) === face.level;
          return (
            <button
              key={face.level}
              type="button"
              data-level={face.level}
              role="radio"
              aria-checked={isSelected}
              aria-label={labels?.[face.level - 1] ?? face.label}
              disabled={disabled}
              tabIndex={tabbableLevel === face.level ? 0 : -1}
              onMouseEnter={() => !locked && setHovered(face.level)}
              onFocus={() => !locked && setHovered(face.level)}
              onBlur={() => setHovered(null)}
              onClick={() => commit(face.level)}
              onKeyDown={(e) => handleKeyDown(e, face.level)}
              style={{
                background: "none",
                border: "none",
                padding: 4,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                cursor: locked ? "default" : "pointer",
                outlineOffset: 2,
              }}
            >
              <SmileyFace face={face} active={isActive} size={size} />
            </button>
          );
        })}
      </div>

      {name && <input type="hidden" name={name} value={current ?? ""} />}

      {showLabel && (
        <span
          style={{
            marginTop: 8,
            fontSize: Math.max(12, Math.round(size / 3)),
            minHeight: "1.2em",
            color: "inherit",
          }}
        >
          {activeLabel ?? "\u00A0"}
        </span>
      )}
    </div>
  );
}
