import type { ComponentPropsWithoutRef } from "react";
import styles from "./dialog.module.css";

export interface DialogProps extends Omit<
  ComponentPropsWithoutRef<"dialog">,
  "className" | "style"
> {}

export function Dialog(props: DialogProps) {
  return <dialog className={styles.Dialog} {...props} />;
}
