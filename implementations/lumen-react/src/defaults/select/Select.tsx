import type { ComponentPropsWithoutRef } from "react";
import styles from "./select.module.css";

export interface SelectProps extends Omit<
  ComponentPropsWithoutRef<"select">,
  "className" | "style"
> {}

export function Select(props: SelectProps) {
  return <select {...props} className={styles.Select} />;
}
