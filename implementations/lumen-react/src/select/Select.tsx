import { useId } from "react";
import type { ChangeEvent, ReactNode } from "react";
import styles from "./select.module.css";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectProps {
  /** Persistent visible label, programmatically associated via htmlFor. Optional: when omitted, pass `aria-label` so the control keeps an accessible name. */
  label?: string;
  /** Accessible name used when no visible `label` is rendered. */
  "aria-label"?: string;
  /** Options rendered as native <option> elements. Alternative to children. */
  options?: SelectOption[];
  /** Raw <option> elements. Alternative to options. */
  children?: ReactNode;
  id?: string;
  /** Helper text associated through aria-describedby. */
  helperText?: ReactNode;
  /** Error text associated through aria-describedby; sets aria-invalid. */
  errorText?: ReactNode;
  /** Shows a "(required)" text cue next to the label. */
  required?: boolean;
  disabled?: boolean;
  /** Renders a disabled empty <option> shown when nothing is selected. */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLSelectElement>) => void;
  name?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M5 7.5l5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Select({
  label,
  "aria-label": ariaLabel,
  options,
  children,
  id,
  helperText,
  errorText,
  required,
  disabled,
  placeholder,
  value,
  defaultValue,
  onChange,
  name,
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;
  const describedBy = [helperText ? helperId : null, errorText ? errorId : null]
    .filter(Boolean)
    .join(" ");

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event.target.value, event);
  };

  return (
    <div className={styles.Select}>
      {label !== undefined ? (
        <label className={styles.Label} htmlFor={selectId}>
          {label}
          {required ? <span className={styles.Required}> (required)</span> : null}
        </label>
      ) : null}
      <div className={styles.Field}>
        <select
          id={selectId}
          className={styles.Control}
          name={name}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-invalid={errorText ? true : undefined}
          aria-describedby={describedBy || undefined}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
        >
          {placeholder !== undefined ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options
            ? options.map((option) => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                  {option.label}
                </option>
              ))
            : children}
        </select>
        <span className={styles.Icon}>
          <ChevronIcon />
        </span>
      </div>
      {helperText ? (
        <span className={styles.Helper} id={helperId}>
          {helperText}
        </span>
      ) : null}
      {errorText ? (
        <span className={styles.Error} id={errorId}>
          {errorText}
        </span>
      ) : null}
    </div>
  );
}
