import {
  createContext,
  useContext,
  useId,
  type ChangeEvent,
  type ReactNode,
} from "react";
import styles from "./radio.module.css";

interface RadioGroupContextValue {
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioProps {
  /** Visible label text. Wrapped with the input in a <label> so clicking the text selects the radio. Optional: when omitted, pass `aria-label` so the control keeps an accessible name. */
  label?: ReactNode;
  /** Accessible name used when no visible `label` is rendered. */
  "aria-label"?: string;
  /** Controlled checked state. When omitted, the RadioGroup value/defaultValue decides. */
  checked?: boolean;
  /** Uncontrolled initial checked state. When omitted, the RadioGroup defaultValue decides. */
  defaultChecked?: boolean;
  /** Called with the new checked state and the change event. */
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  /** Disabled state: cannot be selected, uses disabled tokens. */
  disabled?: boolean;
  /** Native required attribute. */
  required?: boolean;
  /** Id of the input. Generated with useId when omitted. */
  id?: string;
  /** Native name attribute (the radio group). Defaults to the RadioGroup name. */
  name?: string;
  /** Native value attribute; identifies this option within the group. */
  value?: string;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

export interface RadioGroupProps {
  /** Descriptive group label rendered as the <legend> of the fieldset. Optional: when omitted, pass `aria-label` so the group keeps an accessible name. */
  legend?: ReactNode;
  /** Accessible name for the group, applied to the <fieldset>, used when no visible `legend` is rendered. */
  "aria-label"?: string;
  /** Shared native name for all options in the group. Generated with useId when omitted so arrow keys move selection within the group. */
  name?: string;
  /** Controlled group value: the option whose value matches is checked. */
  value?: string;
  /** Uncontrolled initial group value. */
  defaultValue?: string;
  /** Called with the selected value and the change event from the selected option. */
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  /** Disables every option in the group. */
  disabled?: boolean;
  /** Radio options of the group. */
  children?: ReactNode;
  /** Components are not customizable: no className/style may be passed (see root AGENTS.md). */
  className?: never;
  style?: never;
}

function DotIcon() {
  return <span className={styles.Dot} />;
}

/**
 * Radio button: selects exactly one option from a group of {@link Radio}
 * options that share a `name`. Renders a native `<input type="radio">`
 * styled as a 20px round glyph (primary fill with an on-primary dot when
 * checked — a visible shape cue, not color alone) wrapped in a clickable
 * `body-md` label. Arrow keys move selection within the group and Tab
 * enters/leaves it, provided natively by the shared `name`.
 */
export function Radio({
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
}: RadioProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const group = useContext(RadioGroupContext);

  const groupName = name ?? group?.name;
  const isChecked =
    checked ??
    (group?.value !== undefined ? group.value === value : undefined);
  const initialChecked =
    defaultChecked ??
    (group?.defaultValue !== undefined ? group.defaultValue === value : undefined);
  const isDisabled = disabled ?? group?.disabled ?? false;

  return (
    <label
      className={styles.Radio}
      htmlFor={inputId}
      data-disabled={isDisabled || undefined}
    >
      <span className={styles.Field}>
        <input
          id={inputId}
          type="radio"
          className={styles.Input}
          {...(isChecked !== undefined
            ? { checked: isChecked }
            : initialChecked !== undefined
              ? { defaultChecked: initialChecked }
              : {})}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            onChange?.(event.target.checked, event);
            group?.onChange?.(event.target.value, event);
          }}
          disabled={isDisabled}
          required={required}
          name={groupName}
          value={value}
          aria-label={ariaLabel}
        />
        <span className={styles.Glyph} aria-hidden="true">
          <DotIcon />
        </span>
      </span>
      {label !== undefined ? <span className={styles.Label}>{label}</span> : null}
    </label>
  );
}

/**
 * Radio group: wraps {@link Radio} options in a `<fieldset>` with a
 * descriptive `<legend>`, and shares a single native `name` (plus optional
 * value/defaultValue/onChange/disabled) across all options so the browser
 * provides native arrow-key selection within the group.
 */
export function RadioGroup({
  legend,
  "aria-label": ariaLabel,
  name,
  value,
  defaultValue,
  onChange,
  disabled,
  children,
}: RadioGroupProps) {
  const autoName = useId();
  const groupName = name ?? autoName;

  return (
    <RadioGroupContext.Provider
      value={{ name: groupName, value, defaultValue, disabled, onChange }}
    >
      <fieldset className={styles.Group} aria-label={ariaLabel}>
        {legend !== undefined ? (
          <legend className={styles.Legend}>{legend}</legend>
        ) : null}
        {children}
      </fieldset>
    </RadioGroupContext.Provider>
  );
}
