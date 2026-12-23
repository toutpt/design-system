import type { ComponentPropsWithoutRef } from "react";
import styles from "./input.module.css";

export interface InputProps extends Omit<
  ComponentPropsWithoutRef<"input">,
  "className" | "style"
> {}

export function Input(props: InputProps) {
  return <input className={styles.Input} {...props} />;
}
