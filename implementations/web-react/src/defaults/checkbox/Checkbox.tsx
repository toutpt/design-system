import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import styles from "./checkbox.module.css";

export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<"input">, "className" | "style"> {
  /** Indeterminate (mixed) state: sets the native indeterminate property and shows a dash glyph. */
  indeterminate?: boolean;
}

export function Checkbox({ indeterminate, ...rest }: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // The indeterminate IDL property is the platform semantic for a mixed
  // state; it is not reflected as a content attribute, so set it via ref.
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate ?? false;
    }
  }, [indeterminate]);

  return (
    <input
      {...rest}
      ref={inputRef}
      type="checkbox"
      className={styles.Checkbox}
    />
  );
}
