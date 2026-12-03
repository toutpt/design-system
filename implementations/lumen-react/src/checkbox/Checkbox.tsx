import {
  useEffect,
  useId,
  useRef,
  type ChangeEvent,
  type ReactNode,
} from "react";
import styles from "./checkbox.module.css";

export interface CheckboxProps {
  /** Visible label text. Wrapped with the input in a <label> so clicking the text toggles the checkbox. Optional: when omitted, pass `aria-label` so the control keeps an accessible name. */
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
  /** Indeterminate (mixed) state: sets the native indeterminate property and shows a dash glyph. */
  indeterminate?: boolean;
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

function DashIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M5 10h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Checkbox({
  label,
  "aria-label": ariaLabel,
  checked,
  defaultChecked,
  onChange,
  disabled,
  indeterminate,
  required,
  id,
  name,
  value,
}: CheckboxProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const inputRef = useRef<HTMLInputElement | null>(null);

  // The indeterminate IDL attribute is the platform semantic for a mixed
  // state; it is not reflected as a content attribute, so set it via ref.
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate ?? false;
    }
  }, [indeterminate]);

  return (
    <label className={styles.Checkbox} htmlFor={inputId} data-disabled={disabled || undefined}>
      <span className={styles.Field}>
        <input
          ref={inputRef}
          id={inputId}
          type="checkbox"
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
        <span className={styles.Glyph} aria-hidden="true">
          {indeterminate ? <DashIcon /> : <CheckIcon />}
        </span>
      </span>
      {label !== undefined ? <span className={styles.Label}>{label}</span> : null}
    </label>
  );
}
