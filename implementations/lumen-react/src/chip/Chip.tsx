import { useState, type MouseEvent, type ReactNode } from "react";
import styles from "./chip.module.css";

export interface ChipProps {
  /** Visible label text. Also the accessible name of the toggle button. */
  children: ReactNode;
  /** Controlled pressed (selected) state. */
  pressed?: boolean;
  /** Uncontrolled initial pressed state. Ignored when `pressed` is set. */
  defaultPressed?: boolean;
  /** Called with the new pressed state and the click event when the chip is toggled. */
  onPressedChange?: (
    pressed: boolean,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  /** Disabled state: cannot be toggled, uses disabled tokens. */
  disabled?: boolean;
  /** Native id attribute. */
  id?: string;
  /** Native name attribute, for form submission. */
  name?: string;
  /** Native value attribute, for form submission. */
  value?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M5 10.5l3.5 3.5L15 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A toggleable choice chip. Renders a native `<button type="button">` that
 * exposes its state with `aria-pressed`; Space and Enter toggle it like any
 * button. Selected chips use the primary/on-primary pair plus a visible
 * check mark, so selection is never conveyed by color alone. The visible
 * pill is 32px high and the hit target is at least `spacing.target` high.
 */
export function Chip({
  children,
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  id,
  name,
  value,
}: ChipProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultPressed ?? false);
  const isPressed = pressed ?? uncontrolled;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const next = !isPressed;
    if (pressed === undefined) {
      setUncontrolled(next);
    }
    onPressedChange?.(next, event);
  };

  return (
    <button
      type="button"
      id={id}
      name={name}
      value={value}
      className={styles.Chip}
      aria-pressed={isPressed}
      disabled={disabled}
      onClick={handleClick}
    >
      {isPressed ? (
        <span className={styles.Check} aria-hidden="true">
          <CheckIcon />
        </span>
      ) : null}
      <span className={styles.Label}>{children}</span>
    </button>
  );
}
