import type { ChangeEvent, ReactNode } from "react";
import { useId } from "react";
import styles from "./text-input.module.css";

export interface TextInputProps {
  /** Persistent visible label, programmatically associated with the control. Optional: when omitted, pass `aria-label` so the control keeps an accessible name. */
  label?: string;
  /** Accessible name used when no visible `label` is rendered. */
  "aria-label"?: string;
  /** Control id. Defaults to a generated id via useId. */
  id?: string;
  /** Helper text below the control, associated via aria-describedby. */
  helperText?: ReactNode;
  /** Error text below the control. Presence of error text marks the field invalid. */
  errorText?: ReactNode;
  /** Shows a "(required)" text cue next to the label. */
  required?: boolean;
  /** Native disabled state; the control is removed from interaction. */
  disabled?: boolean;
  /** Renders a <textarea> instead of an <input>. */
  multiline?: boolean;
  /** Native input type. Ignored when multiline is true. */
  type?: string;
  /** Placeholder text. Never the only label. */
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (
    value: string,
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  name?: string;
  autoComplete?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function ErrorIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M10 3l8 14H2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="15" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function TextInput({
  label,
  "aria-label": ariaLabel,
  id,
  helperText,
  errorText,
  required,
  disabled,
  multiline,
  type = "text",
  placeholder,
  value,
  defaultValue,
  onChange,
  name,
  autoComplete,
}: TextInputProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const helperId = useId();
  const errorId = useId();

  const describedBy: string[] = [];
  if (helperText) describedBy.push(helperId);
  if (errorText) describedBy.push(errorId);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange?.(event.currentTarget.value, event);
  };

  const controlProps = {
    id: controlId,
    name,
    disabled,
    required,
    placeholder,
    value,
    defaultValue,
    autoComplete,
    onChange: handleChange,
    "aria-label": ariaLabel,
    className: styles.Control,
    "aria-describedby": describedBy.length > 0 ? describedBy.join(" ") : undefined,
    "aria-invalid": errorText ? true : undefined,
  } as const;

  return (
    <div
      className={styles.Field}
      data-invalid={errorText ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
    >
      {label !== undefined ? (
        <label className={styles.Label} htmlFor={controlId}>
          {label}
          {required ? <span className={styles.RequiredCue}> (required)</span> : null}
        </label>
      ) : null}
      {multiline ? (
        <textarea {...controlProps} />
      ) : (
        <input {...controlProps} type={type} />
      )}
      {errorText ? (
        <span className={styles.ErrorText} id={errorId}>
          <span className={styles.Icon}>
            <ErrorIcon />
          </span>
          {errorText}
        </span>
      ) : helperText ? (
        <span className={styles.HelperText} id={helperId}>
          {helperText}
        </span>
      ) : null}
    </div>
  );
}
