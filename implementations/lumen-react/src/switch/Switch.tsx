import { useId, type ChangeEvent, type ReactNode } from "react";
import styles from "./switch.module.css";

export interface SwitchProps {
  /** Visible persistent label text. Wrapped with the input in a <label> so clicking the text toggles the switch. Optional: when omitted, pass `aria-label` so the control keeps an accessible name. */
  label?: ReactNode;
  /** Accessible name used when no visible `label` is rendered. */
  "aria-label"?: string;
  /** Controlled checked state. */
  checked?: boolean;
  /** Uncontrolled initial checked state. */
  defaultChecked?: boolean;
  /** Called with the new checked state and the change event. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Disabled state: cannot be toggled, uses disabled tokens. */
  disabled?: boolean;
  /** Native required attribute. */
  required?: boolean;
  /** Id of the input. Generated with useId when omitted. */
  id?: string;
  /** Native name attribute. */
  name?: string;
  /** Native value attribute. */
  value?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

/**
 * A switch immediately enables or disables a setting.
 *
 * Rendered as a native `<input type="checkbox" role="switch">` with a
 * persistent associated label, so the checked state, keyboard behavior
 * (Space toggles), and disabled semantics come from the platform. The visual
 * is a pill track with a 20px thumb: the checked state slides the thumb and
 * fills the track with `primary`, recognizable by shape and position, not
 * color alone. The interactive target is at least `spacing.target` in both
 * dimensions; focus shows the 2px `focus-ring` outline. No collapse/submit
 * action is added — the setting takes effect immediately.
 */
export function Switch({
  label,
  "aria-label": ariaLabel,
  checked,
  defaultChecked,
  onChange,
  disabled,
  required,
  id,
  name,
  value,
}: SwitchProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label className={styles.Switch} htmlFor={inputId} data-disabled={disabled || undefined}>
      <span className={styles.Field}>
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          className={styles.Input}
          {...(checked !== undefined ? { checked } : { defaultChecked })}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange?.(event.target.checked, event)
          }
          disabled={disabled}
          required={required}
          name={name}
          value={value}
          aria-label={ariaLabel}
        />
        <span className={styles.Thumb} aria-hidden="true" />
      </span>
      {label !== undefined ? <span className={styles.Label}>{label}</span> : null}
    </label>
  );
}
