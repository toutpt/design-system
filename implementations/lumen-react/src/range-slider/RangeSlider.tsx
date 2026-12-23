import { useId, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./range-slider.module.css";

export interface RangeOption {
  value: string;
  label: string;
  decoration?: ReactNode;
}

interface Common<T> {
  label: string;
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  disabled?: boolean;
  name?: string;
  className?: never;
  style?: never;
}

export type RangeSliderProps =
  | (Common<number> & {
      min: number;
      max: number;
      step?: number;
      formatValue?: (value: number) => string;
      options?: never;
    })
  | (Common<string> & {
      options: readonly RangeOption[];
      min?: never;
      max?: never;
      step?: never;
      formatValue?: never;
    });

export function RangeSlider(props: RangeSliderProps) {
  const id = useId();
  const { options, label, disabled, name } = props;
  const [local, setLocal] = useState(props.defaultValue);
  const min = props.min ?? 0;
  const max = options ? options.length - 1 : props.max;
  const step = props.step ?? 1;
  if (![min, max, step].every(Number.isFinite) || max <= min || step <= 0) {
    throw new RangeError("Provide an increasing range and positive step or at least two options");
  }
  if (options && new Set(options.map((option) => option.value)).size !== options.length) {
    throw new RangeError("Range options must have unique values");
  }

  const current = props.value ?? local ?? options?.[0]?.value ?? min;
  const position = options
    ? options.findIndex((option) => option.value === current)
    : Number(current);
  const steps = (position - min) / step;
  if (
    !Number.isFinite(position) ||
    position < min ||
    position > max ||
    Math.abs(steps - Math.round(steps)) > 1e-8
  ) {
    throw new RangeError("Slider value must match an available step or option");
  }
  const text = options?.[position].label ?? props.formatValue?.(position) ?? String(position);

  return (
    <div className={styles.RangeSlider}>
      <div className={styles.Header}>
        <label htmlFor={id}>{label}</label>
        <strong aria-hidden="true">{text}</strong>
      </div>
      <div className={styles.Scale}>
        <div className={options ? styles.Discrete : undefined}>
          <input
            id={id}
            className={styles.Input}
            type="range"
            min={min}
            max={max}
            step={step}
            value={position}
            aria-valuetext={text}
            disabled={disabled}
            name={options ? undefined : name}
            onChange={(event) => {
              const next = event.currentTarget.valueAsNumber;
              if (props.options) {
                const value = props.options[next].value;
                setLocal(value);
                props.onValueChange?.(value);
              } else {
                setLocal(next);
                props.onValueChange?.(next);
              }
            }}
          />
          {options && (
            <div
              className={styles.Ticks}
              style={{ "--intervals": options.length - 1 } as CSSProperties}
              aria-hidden="true"
            >
              {options.map((option, index) => (
                <span key={option.value} data-selected={index === position}>
                  <span>{option.decoration ?? option.label}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      {options && name && <input type="hidden" name={name} value={current} disabled={disabled} />}
    </div>
  );
}
