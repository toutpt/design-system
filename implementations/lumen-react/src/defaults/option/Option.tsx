import type { ComponentPropsWithoutRef } from "react";
import styles from "./option.module.css";

export interface OptionProps extends Omit<
  ComponentPropsWithoutRef<"option">,
  "className" | "style"
> {}

/**
 * Default-styled native <option>. Styling of <option> is browser-limited;
 * only font, colors, and padding are applied. Selected (:checked) and
 * disabled states use the lumen semantic tokens.
 */
export function Option(props: OptionProps) {
  return <option className={styles.Option} {...props} />;
}
