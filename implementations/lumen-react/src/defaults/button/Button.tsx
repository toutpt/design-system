import type { ComponentPropsWithoutRef } from "react";
import styles from "./button.module.css";

export interface ButtonProps extends Omit<
  ComponentPropsWithoutRef<"button">,
  "className" | "style"
> {}

export function Button(props: ButtonProps) {
  return <button type="button" className={styles.Button} {...props} />;
}
